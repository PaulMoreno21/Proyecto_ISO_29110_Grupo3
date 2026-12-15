import {loadConfig} from './config.mjs';
import {openDatabase,one} from './data/database.mjs';
import {acquireInstallationLock} from './data/installation-lock.mjs';
import {createApp} from './app.mjs';
import {recoverUploads} from './services/evidence.mjs';
export async function startServer(config=loadConfig(),options={}){const lock=acquireInstallationLock(config.dataDir,'server');let db,server;try{db=openDatabase(config);if(!one(db,'SELECT version FROM schema_migrations WHERE version=1'))throw Error('Ejecutar npm run db:migrate primero.');recoverUploads(db,config);const app=createApp(db,config,options);server=await new Promise((resolve,reject)=>{const s=app.listen(config.port,options.host||'0.0.0.0',()=>resolve(s));s.once('error',reject);});const close=async()=>{await new Promise((resolve,reject)=>server.close(e=>e?reject(e):resolve()));db.close();lock.release();};return {app,db,server,close,url:`http://127.0.0.1:${server.address().port}`};}catch(e){server?.close();db?.close();lock.release();throw e;}}
if(process.argv[1]?.replaceAll('\\','/').endsWith('/server.mjs')){const config=loadConfig();const instance=await startServer(config);console.log(`ISO-Guía 29110 disponible en ${new URL('/login',config.baseUrl).href}`);let closing=false;for(const signal of ['SIGINT','SIGTERM'])process.on(signal,async()=>{if(closing)return;closing=true;await instance.close();process.exit(0);});}
