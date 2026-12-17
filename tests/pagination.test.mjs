import test from 'node:test';
import assert from 'node:assert/strict';
import {paginate,contextReturn} from '../src/http/pagination.mjs';
import {fixture} from './helpers.mjs';
import {getEvaluation} from '../src/repositories/evaluations.mjs';

test('pagination bounds pages, preserves filters and targets off-page items',()=>{
  const items=Array.from({length:67},(_,i)=>({id:i+1}));
  const req={query:{page:'2'},originalUrl:'/evaluations/1?page=2&family=7'};
  const page=paginate(req,items,{size:8});
  assert.equal(page.items.length,8);assert.equal(page.items[0].id,9);
  assert.match(page.next,/family=7/);assert.match(page.next,/page=3/);
  assert.equal(paginate({...req,query:{page:'999'}},items,{size:8}).page,9);
  assert.equal(paginate({...req,query:{page:'bad'}},items,{size:8}).page,1);
  assert.equal(paginate({...req,query:{}},items,{size:8,focusId:65}).page,9);
  assert.equal(paginate({...req,query:{}},[],{size:8}).start,0);
});

test('context return preserves internal filters and rejects external destinations',()=>{
  const req=value=>({body:{return_to:value},get:()=>undefined});
  assert.equal(contextReturn(req('/norms/4?page=2'),'http://localhost:3000'),'/norms/4?page=2');
  for(const target of ['https://evil.example/library','//evil.example/library','/\\evil.example','/logout','javascript:alert(1)'])assert.equal(contextReturn(req(target),'http://localhost:3000'),'/scopes');
});

test('paginated HTML keeps all evaluation totals, deep links and scoped navigation',async t=>{
  const f=await fixture(t);const client=await f.client().login('docente@iso-guia.local');
  const e=f.db.prepare('SELECT e.id FROM evaluations e JOIN norms n ON n.id=e.norm_id WHERE n.code=? ORDER BY e.id LIMIT 1').get('5-1-2');
  const evaluation=getEvaluation(f.db,e.id);
  const first=await (await client.request(`/evaluations/${e.id}`,{json:false})).text();
  assert.equal((first.match(/class="card response-card compact-response step-card/g)||[]).length,evaluation.items.length);
  assert.ok(first.includes('/'+evaluation.items.length+'</strong>'));
  const last=evaluation.items.at(-1);
  const target=await (await client.request(`/evaluations/${e.id}?item=${last.id}`,{json:false})).text();
  assert.ok(target.includes(`id="item-${last.id}"`));
  const location=`/norms/${evaluation.norm_id}?page=2`;
  const switched=await client.post('/context',{scope_id:evaluation.scope_id,return_to:location});
  assert.equal(switched.status,200);assert.equal(switched.json.data.redirect,location);
  const htmlSwitch=await client.request('/context',{method:'POST',body:{scope_id:evaluation.scope_id,return_to:location},json:false});
  assert.equal(htmlSwitch.status,303);assert.equal(htmlSwitch.headers.get('location'),location);
  const admin=await (await client.request('/admin/catalog/items',{json:false})).text();
  assert.equal((admin.match(/<tr>/g)||[]).length,16);
  assert.ok(admin.includes('rel="next"'));
});
