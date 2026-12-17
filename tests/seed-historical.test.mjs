import test from 'node:test';
import assert from 'node:assert/strict';
import {fixture} from './helpers.mjs';
import {one} from '../src/data/database.mjs';
import {seedSelfEvaluation} from '../scripts/seed.mjs';
import {getEvaluation} from '../src/repositories/evaluations.mjs';
import {evaluationResult,sequenceState} from '../src/services/evaluation-sequence.mjs';

test('self-assessment seed preserves imported historical results while new evaluations stay sequenced',async t=>{
  const f=await fixture(t),seeded=seedSelfEvaluation(f.db,f.config);
  assert.ok(seeded);
  const before=getEvaluation(f.db,seeded.before),after=getEvaluation(f.db,seeded.after);
  assert.equal(before.norm_snapshot.workflowMode,'historical');
  assert.equal(after.norm_snapshot.workflowMode,'historical');
  assert.equal(before.items.filter(item=>item.response).length,67);
  assert.equal(after.items.filter(item=>item.response).length,67);
  assert.equal(Math.round(evaluationResult(after.items,after.norm_snapshot.code,after.norm_snapshot.workflowMode).percent*100)/100,67.16);
  assert.ok(Object.values(sequenceState(after.items,after.norm_snapshot.code,after.norm_snapshot.workflowMode)).every(state=>state.unlocked));
  const scope=one(f.db,'SELECT id FROM scopes WHERE demo_key=?','G3-PROYECTO');
  const basic=one(f.db,"SELECT id,code FROM norms WHERE code='5-1-2'");
  const {createEvaluation}=await import('../src/services/evaluations.mjs');
  const fresh=createEvaluation(f.db,f.user('evaluador@iso-guia.local'),scope.id,basic.id);
  assert.equal(fresh.norm_snapshot.workflowMode,'ordered');
  assert.equal(sequenceState(fresh.items,basic.code,fresh.norm_snapshot.workflowMode)[fresh.items[0].code].unlocked,true);
  assert.equal(sequenceState(fresh.items,basic.code,fresh.norm_snapshot.workflowMode)['GP.1.2'].unlocked,false);
});
