import './cli-errors.mjs';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {parseArgs} from 'node:util';
import {loadConfig} from '../src/config.mjs';
const {values}=parseArgs({options:{'confirm-service-stopped':{type:'boolean'},token:{type:'string'}}});
if(!values['confirm-service-stopped']||!values.token)throw Error('Detener procesos y usar --confirm-service-stopped --token TOKEN.');
const config=loadConfig({purpose:'maintenance'}),dir=path.join(config.dataDir,'.installation.lock'),file=path.join(dir,'owner.json');
const first=JSON.parse(fs.readFileSync(file,'utf8'));
if(first.token!==values.token||first.hostname!==os.hostname())throw Error('No se puede verificar token/host. Usar recuperación manual offline documentada.');
try{process.kill(first.pid,0);throw Error('Proceso sigue activo; no retirar bloqueo.');}catch(e){if(e.code!=='ESRCH')throw e;}
if(Date.now()-Date.parse(first.heartbeatAt)<15000)throw Error('Marca reciente; esperar 15 segundos y verificar servicio detenido.');
if(fs.readdirSync(dir).some(n=>!['owner.json','owner.tmp'].includes(n)))throw Error('Contenido desconocido en bloqueo.');
const last=JSON.parse(fs.readFileSync(file,'utf8'));if(last.token!==first.token||last.heartbeatAt!==first.heartbeatAt)throw Error('Bloqueo cambió.');
fs.unlinkSync(file);if(fs.existsSync(path.join(dir,'owner.tmp')))fs.unlinkSync(path.join(dir,'owner.tmp'));fs.rmdirSync(dir);console.log('Marca abandonada retirada.');
