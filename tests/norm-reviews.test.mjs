import test from 'node:test';
import assert from 'node:assert/strict';
import {fixture} from './helpers.mjs';
import {one} from '../src/data/database.mjs';
import {getNormReview,saveNormReviewItem} from '../src/services/norm-reviews.mjs';

test('informational norm review records reviewed state and progress without compliance scores',async t=>{
  const f=await fixture(t),actor=f.user('evaluador@iso-guia.local');
  const scope=one(f.db,"SELECT id FROM scopes WHERE demo_key='DEMO-ANDINA'");
  const norm=one(f.db,"SELECT id FROM norms WHERE code='1-1'");
  const initial=getNormReview(f.db,scope.id,norm.id),first=initial.items[0];
  assert.equal(initial.norm.assessment_mode,'reviewable');
  assert.deepEqual(initial.progress,{reviewed:0,total:5,percent:0});
  const saved=saveNormReviewItem(f.db,actor,scope.id,norm.id,first.id,{reviewed:'true'});
  assert.deepEqual(saved.progress,{reviewed:1,total:5,percent:20});
  const current=getNormReview(f.db,scope.id,norm.id);
  assert.equal(current.items[0].review.reviewed,1);
  assert.equal(current.items[0].review.reviewed_by_name,actor.name);
  assert.equal(one(f.db,'SELECT count(*) n FROM evaluations WHERE scope_id=? AND norm_id=?',scope.id,norm.id).n,0);
  saveNormReviewItem(f.db,actor,scope.id,norm.id,first.id,{reviewed:'false'});
  assert.deepEqual(getNormReview(f.db,scope.id,norm.id).progress,{reviewed:0,total:5,percent:0});
});

test('review endpoints reject evaluative norms and items from another norm',async t=>{
  const f=await fixture(t),actor=f.user('evaluador@iso-guia.local');
  const scope=one(f.db,"SELECT id FROM scopes WHERE demo_key='DEMO-ANDINA'");
  const reviewable=one(f.db,"SELECT id FROM norms WHERE code='1-1'"),evaluative=one(f.db,"SELECT id FROM norms WHERE code='5-1-2'");
  const alien=one(f.db,"SELECT id FROM items WHERE norm_id=? LIMIT 1",evaluative.id);
  assert.throws(()=>getNormReview(f.db,scope.id,evaluative.id),/evaluación de cumplimiento/);
  assert.throws(()=>saveNormReviewItem(f.db,actor,scope.id,evaluative.id,alien.id,{reviewed:'true'}),/evaluación de cumplimiento/);
  assert.throws(()=>saveNormReviewItem(f.db,actor,scope.id,reviewable.id,alien.id,{reviewed:'true'}),/Ítem ajeno/);
});
