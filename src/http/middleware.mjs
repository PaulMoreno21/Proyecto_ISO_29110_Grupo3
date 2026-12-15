import {randomUUID,randomBytes,timingSafeEqual} from 'node:crypto';
import {userById} from '../repositories/identity.mjs';
import {deadline,IDLE_MS} from './session-store.mjs';
import {fail} from '../services/auth.mjs';
export const wantsJSON=req=>req.get('Accept')?.includes('application/json');
export function respond(req,res,data,status=200){if(wantsJSON(req))return res.status(status).json({ok:true,data,requestId:req.requestId});return res.redirect(303,data.redirect||req.get('Referer')?.replace(/^https?:\/\/[^/]+/,'')||'/library');}
export function context(db,config){return (req,res,next)=>{req.requestId=randomUUID();res.locals.requestId=req.requestId;res.locals.user=null;res.locals.csrf='';res.locals.currentScope=null;res.locals.error=null;res.locals.title='ISO-Guía 29110';res.locals.values={};res.locals.returnTo=req.originalUrl;
  const s=req.session;if(s?.userId){if(deadline(s,config.clock())<=config.clock()){s.destroy(()=>{});return next(fail(401,'AUTH_REQUIRED','La sesión venció.'));}const user=userById(db,s.userId);if(!user?.active){s.destroy(()=>{});return next(fail(401,'AUTH_REQUIRED','Cuenta desactivada.'));}req.actor=user;res.locals.user=user;}
  if(s){res.locals.csrf=s.csrf||'';res.locals.currentScope=s.scopeId||null;}next();};}
export function requireLogin(req,res,next){if(!req.actor){if(req.method==='GET'&&!wantsJSON(req))return res.redirect('/login');return next(fail(401,'AUTH_REQUIRED','Inicia sesión.'));}next();}
export function origin(config){return (req,res,next)=>{if(['GET','HEAD','OPTIONS'].includes(req.method))return next();let actual=req.get('Origin');if(!actual&&req.get('Referer')){try{actual=new URL(req.get('Referer')).origin;}catch{}}if(actual!==new URL(config.baseUrl).origin)return next(fail(403,'ORIGIN_INVALID','Origen de solicitud inválido.'));next();};}
export function csrf(req,res,next){const token=req.get('X-CSRF-Token')||req.body?._csrf||'';const expected=req.session?.csrf||'';if(typeof token!=='string'||!expected||token.length!==expected.length||!timingSafeEqual(Buffer.from(token),Buffer.from(expected)))return next(fail(403,'CSRF_INVALID','Formulario vencido. Recarga la página.'));next();}
export function initializeAnonymous(req,clock){if(!req.session.anonymousAt){req.session.anonymousAt=clock();req.session.csrf=randomBytes(32).toString('hex');}}
export function markActivity(req,config){if(!req.actor||!req.session)return;req.session.lastActivityAt=config.clock();req.session.cookie.maxAge=Math.max(1,Math.min(IDLE_MS,req.session.authenticatedAt+28800000-config.clock()));}
