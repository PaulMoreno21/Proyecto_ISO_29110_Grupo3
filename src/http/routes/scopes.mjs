import {renderPaged,contextReturn} from '../pagination.mjs';
import {Router} from 'express';
import {all} from '../../data/database.mjs';
import {visibleScopes} from '../../repositories/identity.mjs';
import {evaluationHistory} from '../../repositories/evaluations.mjs';
import {summarize} from '../../services/dashboard.mjs';
import {authorizedEvaluation} from '../../services/evaluations.mjs';
import {requireScopeAccess,fail} from '../../services/auth.mjs';
import {fromItems} from '../../services/compliance.mjs';
import {csrf,respond,markActivity} from '../middleware.mjs';
import {id,fields} from '../validation.mjs';
export function scopeRoutes(db,config){const r=Router();r.get('/scopes',(req,res)=>{markActivity(req,config);renderPaged(req,res,'scopes',{title:'Organizaciones y proyectos',scopes:visibleScopes(db,req.actor)});});
  r.post('/context',csrf,(req,res)=>{fields(req.body,['scope_id','return_to']);const scopeId=id(req.body.scope_id);requireScopeAccess(db,req.actor,scopeId);req.session.scopeId=scopeId;markActivity(req,config);respond(req,res,{scopeId,redirect:contextReturn(req,config.baseUrl)});});
  r.get('/scopes/:scopeId/dashboard',(req,res)=>{const scopeId=id(req.params.scopeId),familyId=req.query.family?id(req.query.family):all(db,'SELECT id FROM families WHERE active=1 ORDER BY sort_order,id')[0]?.id;if(!familyId)throw fail(400,'VALIDATION_ERROR','No hay familias activas.');const summary=summarize(db,req.actor,scopeId,familyId);req.session.scopeId=scopeId;markActivity(req,config);renderPaged(req,res,'dashboard',{title:'Tablero de aplicación',...summary,families:all(db,'SELECT * FROM families WHERE active=1'),familyId});});
  r.get('/scopes/:scopeId/history',(req,res)=>{const scopeId=id(req.params.scopeId),scope=requireScopeAccess(db,req.actor,scopeId);const history=evaluationHistory(db,scopeId,req.query.norm?id(req.query.norm):null).map(e=>{const v=authorizedEvaluation(db,req.actor,e.id);return {...e,norm:v.norm_snapshot,result:v.closed_result?.result||fromItems(v.items)};});markActivity(req,config);renderPaged(req,res,'history',{title:'Historial de evaluaciones',scope,history});});
  r.get('/scopes/:scopeId/compare',(req,res)=>{const scopeId=id(req.params.scopeId);requireScopeAccess(db,req.actor,scopeId);const left=authorizedEvaluation(db,req.actor,id(req.query.left)),right=authorizedEvaluation(db,req.actor,id(req.query.right));if(left.scope_id!==scopeId||right.scope_id!==scopeId||left.norm_id!==right.norm_id)throw fail(400,'VALIDATION_ERROR','Compara evaluaciones de la misma norma y ámbito.');const difference=left.items.length!==right.items.length||left.items.some(i=>!right.items.some(j=>j.source_item_id===i.source_item_id&&j.statement===i.statement));markActivity(req,config);renderPaged(req,res,'compare',{title:'Comparación de evaluaciones',left,right,difference,leftResult:fromItems(left.items),rightResult:fromItems(right.items)});});return r;}
