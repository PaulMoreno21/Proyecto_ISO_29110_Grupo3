import express from 'express';
import session from 'express-session';
import helmet from 'helmet';
import path from 'node:path';
import {SqliteSessionStore} from './http/session-store.mjs';
import {context,origin,requireLogin,wantsJSON} from './http/middleware.mjs';
import {authRoutes} from './http/routes/auth.mjs';
import {catalogRoutes} from './http/routes/catalog.mjs';
import {scopeRoutes} from './http/routes/scopes.mjs';
import {adminRoutes} from './http/routes/admin.mjs';
import {evaluationRoutes} from './http/routes/evaluations.mjs';
import {reportRoutes} from './http/routes/reports.mjs';
import {recordEvent} from './repositories/operations.mjs';
import {fmt} from './services/format.mjs';
export function createApp(db,config,{additionalRoutes=[]}={}){const app=express();app.locals.fmt=fmt;app.disable('x-powered-by');app.set('trust proxy',config.trustProxy);app.set('view engine','ejs');app.set('views',path.join(config.root,'src/views'));app.use(helmet({referrerPolicy:{policy:'strict-origin-when-cross-origin'},contentSecurityPolicy:{directives:{'upgrade-insecure-requests':config.secure?[]:null}}}));app.use('/assets',express.static(path.join(config.root,'src/public'),{dotfiles:'deny'}));app.get('/health',(req,res)=>{try{db.prepare('SELECT 1').get();res.json({status:'ok'});}catch{res.status(503).json({status:'unavailable'});}});
  app.use(express.urlencoded({extended:false,limit:'128kb'}));app.use(express.json({limit:'128kb'}));
  app.use(session({name:'iso.sid',secret:config.secret,store:new SqliteSessionStore(db,config.clock),resave:false,saveUninitialized:false,rolling:true,cookie:{httpOnly:true,sameSite:'lax',secure:config.secure,maxAge:900000}}));
  app.use(context(db,config));app.use(origin(config));app.use(authRoutes(db,config));app.get('/',(req,res)=>res.redirect(req.actor?'/library':'/login'));app.use(requireLogin);app.use(catalogRoutes(db,config));app.use(scopeRoutes(db,config));app.use(adminRoutes(db,config));app.use(evaluationRoutes(db,config));app.use(reportRoutes(db,config));for(const router of additionalRoutes)app.use(router);
  app.use((req,res,next)=>next(Object.assign(Error('Página no encontrada.'),{status:404,code:'NOT_FOUND'})));
  app.use((err,req,res,next)=>{if(res.headersSent)return next(err);let status=err.status||500,code=err.code||'INTERNAL_ERROR',message=status<500||status===507||status===503?err.message:'No fue posible completar la operación.';if(err.code?.startsWith('SQLITE')||err.message?.includes('constraint')||['LAST_ADMIN','PROFILE_FAMILY','SECTION_CYCLE','SECTION_PARENT'].some(x=>err.message?.includes(x))){status=409;code='DATA_CONFLICT';message=err.message.includes('LAST_ADMIN')?'Debe quedar al menos un administrador activo.':'Conflicto de datos o relaciones. Revisa los campos.';}if(err.code==='LIMIT_FILE_SIZE'){status=413;code='FILE_TOO_LARGE';message='Archivo mayor a 10 MiB.';}
    try{recordEvent(db,{requestId:req.requestId||'startup',actorId:req.actor?.id,action:req.method,resourceId:req.path,outcome:'error',errorCode:code});}catch{}
    if(wantsJSON(req))return res.status(status).json({ok:false,error:{code,message,...(err.currentVersion?{currentVersion:err.currentVersion}:{})},requestId:req.requestId});res.status(status).render('error',{title:'Revisa la solicitud',error:{message,code},values:req.body||{}});
  });return app;}
