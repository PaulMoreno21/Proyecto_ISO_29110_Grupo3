import {Router} from 'express';
import {randomBytes} from 'node:crypto';
import {login,fail} from '../../services/auth.mjs';
import {csrf,initializeAnonymous,respond} from '../middleware.mjs';
import {fields,text} from '../validation.mjs';
export function authRoutes(db,config){const r=Router(),failures=new Map();
  const remaining=key=>(failures.get(key)||[]).filter(t=>t>config.clock()-900000);
  r.get('/login',(req,res)=>{initializeAnonymous(req,config.clock);res.locals.csrf=req.session.csrf;res.render('login',{title:'Iniciar sesión'});});
  r.post('/login',csrf,async(req,res)=>{fields(req.body,['email','password']);const email=text(req.body.email,254,true).toLowerCase(),keys=[`ip:${req.ip}`,`${req.ip}:${email}`];if(remaining(keys[0]).length>=20||remaining(keys[1]).length>=5)throw fail(429,'RATE_LIMITED','Demasiados intentos. Espera quince minutos.');let user;try{user=await login(db,email,req.body.password);}catch(e){if(e.code==='INVALID_CREDENTIALS')for(const key of keys)failures.set(key,[...remaining(key),config.clock()]);if(failures.size>5000)for(const key of failures.keys())if(!remaining(key).length)failures.delete(key);throw e;}await new Promise((resolve,reject)=>req.session.regenerate(e=>e?reject(e):resolve()));const now=config.clock();Object.assign(req.session,{userId:user.id,authenticatedAt:now,lastActivityAt:now,csrf:randomBytes(32).toString('hex')});req.session.cookie.maxAge=1800000;await new Promise((resolve,reject)=>req.session.save(e=>e?reject(e):resolve()));respond(req,res,{user:{id:user.id,name:user.name,role:user.role},redirect:'/library'});});
  r.post('/logout',csrf,(req,res,next)=>{req.session.destroy(e=>{if(e)return next(e);res.clearCookie('iso.sid');respond(req,res,{redirect:'/login'});});});return r;}
