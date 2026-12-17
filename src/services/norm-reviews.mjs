import {all,one,insert,run,transaction} from '../data/database.mjs';
import {normDetail} from '../repositories/catalog.mjs';
import {requireScopeAccess,fail} from './auth.mjs';
import {fields,bool} from '../http/validation.mjs';

export function getNormReview(db,scopeId,normId){
  const norm=normDetail(db,normId);if(!norm?.active)throw fail(404,'NOT_FOUND','Norma no encontrada.');
  if(norm.assessment_mode!=='reviewable')throw fail(400,'VALIDATION_ERROR','Esta norma tiene evaluación de cumplimiento.');
  const review=one(db,'SELECT * FROM norm_reviews WHERE scope_id=? AND norm_id=?',scopeId,normId);
  const marks=review?all(db,'SELECT m.source_item_id,m.reviewed,m.reviewed_by,m.reviewed_at,u.name reviewed_by_name FROM norm_review_items m LEFT JOIN users u ON u.id=m.reviewed_by WHERE m.review_id=?',review.id):[];
  const byId=new Map(marks.map(mark=>[mark.source_item_id,mark]));
  const items=norm.items.map(item=>({...item,review:byId.get(item.id)||{reviewed:0,reviewed_by:null,reviewed_at:null}}));
  const reviewed=items.filter(item=>item.review.reviewed).length,total=items.length;
  return {norm,review,items,progress:{reviewed,total,percent:total?Math.round(reviewed*100/total):0}};
}

export function saveNormReviewItem(db,actor,scopeId,normId,itemId,body){
  fields(body,['reviewed']);const reviewed=bool(body.reviewed),scope=requireScopeAccess(db,actor,scopeId,true),norm=normDetail(db,normId);
  if(!norm?.active)throw fail(404,'NOT_FOUND','Norma no encontrada.');
  if(norm.assessment_mode!=='reviewable')throw fail(400,'VALIDATION_ERROR','Esta norma se gestiona con evaluación de cumplimiento.');
  const item=norm.items.find(candidate=>candidate.id===itemId);if(!item)throw fail(404,'NOT_FOUND','Ítem ajeno a la norma.');
  const now=new Date().toISOString();
  transaction(db,()=>{
    let review=one(db,'SELECT * FROM norm_reviews WHERE scope_id=? AND norm_id=?',scopeId,normId);
    if(!review){const reviewId=insert(db,'norm_reviews',{scope_id:scopeId,norm_id:normId,reviewer_id:actor.id,created_at:now,updated_at:now});review={id:reviewId};}
    const current=one(db,'SELECT id FROM norm_review_items WHERE review_id=? AND source_item_id=?',review.id,itemId);
    if(current)run(db,'UPDATE norm_review_items SET reviewed=?,reviewed_by=?,reviewed_at=? WHERE id=?',reviewed,reviewed?actor.id:null,reviewed?now:null,current.id);
    else insert(db,'norm_review_items',{review_id:review.id,source_item_id:itemId,reviewed,reviewed_by:reviewed?actor.id:null,reviewed_at:reviewed?now:null});
    run(db,'UPDATE norm_reviews SET updated_at=?,write_version=write_version+1 WHERE id=?',now,review.id);
  });
  return {scope,norm,progress:getNormReview(db,scopeId,normId).progress};
}
