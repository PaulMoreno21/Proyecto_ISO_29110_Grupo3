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

// Ruta reservada junto al destino de una restauración: impide dos restauraciones simultáneas.
export function restoreReservation(target){const resolved=path.resolve(target);return path.join(path.dirname(resolved),`.${path.basename(resolved)}.restore-reservation`);}

export function acquireInstallationLock(dataDir,purpose){
  const root=path.resolve(dataDir);
  fs.mkdirSync(root,{recursive:true});
  if(fs.existsSync(restoreReservation(root)))throw busy(root,' (restauración en curso)');
  const dir=path.join(root,'.installation.lock');
  try{fs.mkdirSync(dir);}catch(e){
    if(e.code!=='EEXIST')throw e;
    let owner='';
    try{const o=JSON.parse(fs.readFileSync(path.join(dir,'owner.json'),'utf8'));owner=` (${o.purpose}, PID ${o.pid})`;}catch{}
    if(fs.existsSync(path.join(dir,'restore-marker')))owner=' (restauración incompleta)';
    throw busy(root,owner);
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
