// Exclusión de instalación: garantiza un solo proceso escritor (servidor, migración,
// carga, respaldo o creación de administrador) sobre el mismo directorio de datos.
// La marca es el directorio DATA_DIR/.installation.lock, creado de forma atómica con mkdir.
// owner.json registra token, proceso, equipo y latido; scripts/unlock.mjs lo usa para retirar
// una marca abandonada solo cuando el proceso dueño ya no existe.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {randomBytes} from 'node:crypto';

const HEARTBEAT_MS=5000;

function busy(dir,detail=''){return Object.assign(Error(`Instalación ocupada por otro proceso${detail}. Detener el servicio o esperar a que termine el mantenimiento.`),{code:'INSTALLATION_BUSY',status:503,lockDir:dir});}

function reclaimAbandonedLock(dir){
  const ownerFile=path.join(dir,'owner.json');
  let owner;
  try{owner=JSON.parse(fs.readFileSync(ownerFile,'utf8'));}catch{return false;}
  if(owner.hostname!==os.hostname()||!Number.isSafeInteger(owner.pid)||owner.pid<1)return false;
  try{process.kill(owner.pid,0);return false;}catch(e){if(e.code!=='ESRCH')return false;}
  let entries;
  try{entries=fs.readdirSync(dir);}catch(e){return e.code==='ENOENT';}
  if(entries.some(name=>!['owner.json','owner.tmp'].includes(name)))return false;
  const quarantine=`${dir}.abandoned-${owner.token||'unknown'}-${randomBytes(4).toString('hex')}`;
  try{fs.renameSync(dir,quarantine);}catch(e){return e.code==='ENOENT';}
  try{
    const moved=JSON.parse(fs.readFileSync(path.join(quarantine,'owner.json'),'utf8'));
    if(moved.token!==owner.token||moved.pid!==owner.pid||moved.hostname!==owner.hostname){
      try{fs.renameSync(quarantine,dir);}catch{}
      return false;
    }
    if(fs.readdirSync(quarantine).some(name=>!['owner.json','owner.tmp'].includes(name))){
      try{fs.renameSync(quarantine,dir);}catch{}
      return false;
    }
    fs.rmSync(quarantine,{recursive:true});
    return true;
  }catch(e){
    try{fs.renameSync(quarantine,dir);}catch{}
    if(e.code==='ENOENT')return true;
    return false;
  }
}

// Ruta reservada junto al destino de una restauración: impide dos restauraciones simultáneas.
export function restoreReservation(target){const resolved=path.resolve(target);return path.join(path.dirname(resolved),`.${path.basename(resolved)}.restore-reservation`);}

export function acquireInstallationLock(dataDir,purpose){
  const root=path.resolve(dataDir);
  fs.mkdirSync(root,{recursive:true});
  if(fs.existsSync(restoreReservation(root)))throw busy(root,' (restauración en curso)');
  const dir=path.join(root,'.installation.lock');
  try{fs.mkdirSync(dir);}catch(e){
    if(e.code!=='EEXIST')throw e;
    if(reclaimAbandonedLock(dir)){
      try{fs.mkdirSync(dir);}catch(retryError){if(retryError.code!=='EEXIST')throw retryError;throw busy(root);}
    }else{
      let owner='';
      try{const o=JSON.parse(fs.readFileSync(path.join(dir,'owner.json'),'utf8'));owner=` (${o.purpose}, PID ${o.pid})`;}catch{}
      if(fs.existsSync(path.join(dir,'restore-marker')))owner=' (restauración incompleta)';
      throw busy(root,owner);
    }
  }
  const owner={token:randomBytes(16).toString('hex'),purpose,pid:process.pid,hostname:os.hostname(),acquiredAt:new Date().toISOString(),heartbeatAt:new Date().toISOString()};
  const file=path.join(dir,'owner.json'),tmp=path.join(dir,'owner.tmp');
  const write=()=>{owner.heartbeatAt=new Date().toISOString();fs.writeFileSync(tmp,JSON.stringify(owner,null,2));fs.renameSync(tmp,file);};
  try{write();}catch(e){try{fs.rmSync(dir,{recursive:true,force:true});}catch{}throw e;}
  const timer=setInterval(()=>{try{write();}catch{}},HEARTBEAT_MS);
  timer.unref();
  let released=false;
  return {
    token:owner.token,
    dir,
    release(){
      if(released)return;released=true;clearInterval(timer);
      for(const name of ['owner.json','owner.tmp'])try{fs.unlinkSync(path.join(dir,name));}catch(e){if(e.code!=='ENOENT')throw e;}
      fs.rmdirSync(dir);
    }
  };
}
