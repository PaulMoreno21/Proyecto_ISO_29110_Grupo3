import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fixture} from './helpers.mjs';
import {one} from '../src/data/database.mjs';
import {seedSelfEvaluation} from '../scripts/seed.mjs';
import {evaluationResult,sequenceState} from '../src/services/evaluation-sequence.mjs';

// Las evaluaciones nuevas bloquean tareas fuera de secuencia; los registros históricos conservan su resultado.
test('ordered tasks unlock sequentially and historical scores keep the course formula',()=>{
  const self=JSON.parse(fs.readFileSync(new URL('../seed/autoevaluacion.json',import.meta.url),'utf8'));
  const items=self.items.map((item,index)=>({id:index+1,code:item.code,sort_order:index,statement:'',response:{value:item.before.value}}));
  const states=sequenceState(items,'5-1-2','ordered');
  assert.equal(states['GP.1.1'].unlocked,true);
  assert.equal(states['GP.1.2'].unlocked,false);
  assert.equal(evaluationResult(items,'5-1-2','historical').percent.toFixed(2),'41.04');
});

// DEF-21: la carga de demostración da permiso de evaluador a los evaluadores y deja al consultor en solo lectura.
test('demo seed grants evaluator permission per scope',async t=>{
  const f=await fixture(t);
  const rows=f.db.prepare('SELECT u.role,m.can_evaluate FROM scope_memberships m JOIN users u ON u.id=m.user_id').all();
  assert.ok(rows.length>0);
  for(const row of rows)assert.equal(row.can_evaluate,row.role==='evaluator'?1:0);
  const before=one(f.db,'SELECT count(*) n FROM evaluations').n;await seedSelfEvaluation(f.db,f.config);assert.equal(one(f.db,'SELECT count(*) n FROM evaluations').n,before+2,'la autoevaluación del Grupo 3 se carga completa');
});

// DEF-22: editar un ámbito desde Administración guarda también los datos del cliente.
test('admin can edit a scope including client data',async t=>{
  const f=await fixture(t),admin=one(f.db,"SELECT email FROM users WHERE role='admin' ORDER BY id LIMIT 1");
  const c=await f.client().login(admin.email),scope=one(f.db,'SELECT * FROM scopes ORDER BY id LIMIT 1');
  const saved=await c.post(`/admin/scopes/${scope.id}`,{type:scope.type,name:scope.name,team_size:scope.team_size,target_profile_id:scope.target_profile_id,active:true,client_name:'Ing. Cliente',client_contact:'cliente@example.test'});
  assert.ok(saved.status<400,`estado ${saved.status}`);
  const after=one(f.db,'SELECT client_name,client_contact FROM scopes WHERE id=?',scope.id);
  assert.deepEqual({...after},{client_name:'Ing. Cliente',client_contact:'cliente@example.test'});
});
