import {renderPaged} from '../pagination.mjs';
import {Router} from 'express';
import {all,one} from '../../data/database.mjs';
import {listNorms,normDetail} from '../../repositories/catalog.mjs';
import {visibleScopes} from '../../repositories/identity.mjs';
import {requireScopeAccess,hasScopePermission,fail} from '../../services/auth.mjs';
import {markActivity} from '../middleware.mjs';
import {id,text} from '../validation.mjs';
import {getNormReview} from '../../services/norm-reviews.mjs';
export function catalogRoutes(db,config){const r=Router();
  r.get('/library',(req,res)=>{const filters={q:text(req.query.q||'',160),family:req.query.family?id(req.query.family):'',type:text(req.query.type||'',80),profile:req.query.profile?id(req.query.profile):''};markActivity(req,config);renderPaged(req,res,'library',{title:'Biblioteca de normas',norms:listNorms(db,filters),families:all(db,'SELECT * FROM families WHERE active=1 ORDER BY sort_order'),profiles:all(db,'SELECT * FROM profiles WHERE active=1'),filters});});
  r.get('/map',(req,res)=>{markActivity(req,config);renderPaged(req,res,'map',{title:'Mapa de la familia',norms:listNorms(db),families:all(db,'SELECT * FROM families WHERE active=1')});});
  r.get('/norms/:normId',(req,res)=>{const norm=normDetail(db,id(req.params.normId));if(!norm?.active)throw fail(404,'NOT_FOUND','Norma no encontrada.');const scopes=visibleScopes(db,req.actor);let scope=null,evaluation=null,reviewInfo=null;if(req.session.scopeId){try{scope=requireScopeAccess(db,req.actor,req.session.scopeId);}catch{req.session.scopeId=null;}}if(scope){if(norm.assessment_mode==='evaluative')evaluation=one(db,'SELECT id,lifecycle FROM evaluations WHERE scope_id=? AND norm_id=? ORDER BY created_at DESC,id DESC LIMIT 1',scope.id,norm.id);else reviewInfo=getNormReview(db,scope.id,norm.id);}markActivity(req,config);renderPaged(req,res,'norm',{title:norm.title,norm,scopes,scope,evaluation,reviewInfo,canEvaluate:!!scope&&hasScopePermission(db,req.actor,scope.id,'evaluate')});});return r;}
