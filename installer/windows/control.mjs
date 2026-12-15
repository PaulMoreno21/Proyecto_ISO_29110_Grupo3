import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import {spawn} from 'node:child_process';
import {createHash, randomBytes} from 'node:crypto';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root=path.dirname(fileURLToPath(import.meta.url));
const stateFile=path.join(root,'control.json');
const pipe=process.platform==='win32'?'\\\\.\\pipe\\iso-guia-'+createHash('sha256').update(root).digest('hex').slice(0,24):path.join(root,'control.sock');
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const state=()=>{try{return JSON.parse(fs.readFileSync(stateFile,'utf8'));}catch{return null;}};
function request(command,info=state()) {
  if(!info)return Promise.reject(Error('La aplicación está detenida.'));
  return new Promise((resolve,reject)=>{
    const socket=net.connect(pipe);let received='';
    socket.setTimeout(3000,()=>socket.destroy(Error('Sin respuesta del servicio local.')));
    socket.on('error',reject);
    socket.on('connect',()=>socket.write(JSON.stringify({command,token:info.token})+'\n'));
    socket.on('data',chunk=>received+=chunk);
    socket.on('end',()=>{try{const result=JSON.parse(received);if(!result.ok)throw Error('Control local rechazado.');resolve(result);}catch(e){reject(e);}});
  });
}
function browser(url){
  if(process.argv.includes('--no-browser'))return;
  // The URL is passed as data to PowerShell, never interpolated into shell code.
  const child=spawn('powershell.exe',['-NoProfile','-NonInteractive','-Command','Start-Process -FilePath $env:ISO_GUIA_OPEN_URL'],{env:{...process.env,ISO_GUIA_OPEN_URL:url},windowsHide:true,stdio:'ignore'});
  child.on('error',()=>console.log('Abrir en el navegador: '+url));child.unref();
}
async function serve(){
  const token=randomBytes(32).toString('hex');
  const {loadConfig}=await import(pathToFileURL(path.join(root,'app/src/config.mjs')));
  const {startServer}=await import(pathToFileURL(path.join(root,'app/src/server.mjs')));
  let config=loadConfig();
  if(!['localhost','127.0.0.1'].includes(new URL(config.baseUrl).hostname))throw Error('El instalador admite únicamente una dirección local.');
  const {configureLocalEndpoint}=await import(pathToFileURL(path.join(root,'app/src/services/local-endpoint.mjs')));
  config=await configureLocalEndpoint(config);
  const instance=await startServer(config,{host:'127.0.0.1'});
  let shuttingDown=false;
  const cleanup=async()=>{
    if(shuttingDown)return;shuttingDown=true;
    await instance.close();
    if(state()?.token===token)fs.unlinkSync(stateFile);
    controller.close();
  };
  const controller=net.createServer({allowHalfOpen:true},socket=>{
    let input='';socket.setTimeout(3000,()=>socket.destroy());
    socket.on('error',()=>{});
    let handled=false;
    socket.on('data',chunk=>{
      input+=chunk;if(input.length>4096){socket.destroy();return;}
      if(handled||!input.includes('\n'))return;handled=true;
      try{
        const message=JSON.parse(input);
        if(message.token!==token||!['status','stop'].includes(message.command))return socket.end(JSON.stringify({ok:false}));
        socket.end(JSON.stringify({ok:true,url:config.baseUrl,pid:process.pid}));
        if(message.command==='stop')cleanup().catch(e=>{console.error(e);process.exitCode=1;});
      }catch{socket.end(JSON.stringify({ok:false}));}
    });
  });
  try{await new Promise((resolve,reject)=>{controller.once('error',reject);controller.listen(pipe,resolve);});}
  catch(e){await instance.close();throw e;}
  fs.writeFileSync(stateFile,JSON.stringify({token,pid:process.pid,url:config.baseUrl}),{mode:0o600});
  for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>cleanup().catch(console.error));
  console.log('Aplicación iniciada: '+config.baseUrl);
}
async function main(){
  const mode=process.argv[2];
  if(mode==='serve')return serve();
  if(mode==='stop'){
    let info;try{info=await request('status');}catch{
      if(fs.existsSync(path.join(root,'datos/.installation.lock')))throw Error('No responde el control local y los datos siguen bloqueados. Consultar LEEME.md; no se forzó ningún proceso.');
      console.log('La aplicación está detenida.');return;
    }
    await request('stop');
    for(let i=0;i<150;i++){if(!fs.existsSync(path.join(root,'datos/.installation.lock'))){console.log('Aplicación detenida; datos conservados.');return;}await wait(200);}
    throw Error(`El proceso ${info.pid} todavía está cerrando. Consultar registros.`);
  }
  if(mode!=='start')throw Error('Usar start o stop.');
  try{const info=await request('status');browser(info.url+'/login');console.log('La aplicación ya estaba iniciada: '+info.url);return;}catch{}
  if(fs.existsSync(path.join(root,'.setup.lock')))throw Error('Instalación en curso; esperar a que termine.');
  if(fs.existsSync(path.join(root,'datos/.installation.lock')))throw Error('Datos ocupados o cierre inesperado. Consultar LEEME.md; no se retiró el bloqueo.');
  const logFile=path.join(root,'servicio.log');
  const logStart=fs.existsSync(logFile)?fs.statSync(logFile).size:0;
  const log=fs.openSync(logFile,'a');
  const child=spawn(process.execPath,[fileURLToPath(import.meta.url),'serve'],{cwd:root,detached:true,windowsHide:true,stdio:['ignore',log,log]});
  let spawnError,childExited=false;child.on('error',e=>spawnError=e);child.once('exit',()=>{childExited=true;});child.unref();fs.closeSync(log);
  const deadline=Date.now()+30000;
  while(Date.now()<deadline){
    if(spawnError)throw spawnError;
    if(childExited){
      const detail=fs.readFileSync(logFile).subarray(logStart).toString('utf8').trim().split(/\r?\n/).slice(-2).join(' ');
      throw Error('No se pudo iniciar. '+(detail||'El servidor terminó antes de estar disponible. Revisar servicio.log.'));
    }
    try{const info=await request('status');browser(info.url+'/login');console.log('Aplicación disponible en '+info.url+'/login');return;}catch{}
    await wait(200);
  }
  throw Error('No se pudo iniciar. Revisar servicio.log (puerto ocupado o error de configuración).');
}
main().catch(e=>{
  const detail=e.code==='EADDRINUSE'?' El puerto está ocupado; detener la otra instancia o cambiar PORT y APP_BASE_URL en app/.env.':e.code==='EACCES'?' Windows bloquea o reserva este puerto. Elegir uno fuera de los rangos reservados y cambiar PORT y APP_BASE_URL en app/.env.':'';
  console.error(`Error${e.code?' ['+e.code+']':''}: ${e.message}${detail}`);process.exitCode=1;
});
