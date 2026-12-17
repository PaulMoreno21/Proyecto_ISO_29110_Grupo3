import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {DatabaseSync} from 'node:sqlite';
import JSZip from 'jszip';

if(process.platform!=='win32')throw Error('Esta prueba requiere Windows.');
const parent=path.resolve('artifacts/installers');
fs.mkdirSync(parent,{recursive:true});
const work=fs.mkdtempSync(path.join(parent,'test-'));
const bundle=path.join(work,'extraido/ISO-Guia-29110');
const target=path.join(work,'Instalación docente con espacios');
const zip=await JSZip.loadAsync(fs.readFileSync('entregables/ISO-Guia-29110-Windows-x64.zip'));
for(const entry of Object.values(zip.files))if(!entry.dir){
  const output=path.resolve(work,'extraido',entry.name);
  assert.ok(output.startsWith(path.join(work,'extraido')+path.sep));
  fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,await entry.async('nodebuffer'));
}
const results=[];
const env={...process.env,PATH:'',Path:''};
const run=(exe,args,ok=true)=>{
  const result=spawnSync(exe,args,{cwd:work,env,encoding:'utf8',timeout:180000,maxBuffer:10*1024*1024,windowsHide:true});
  if(result.error)throw Error(`No se pudo completar ${path.basename(exe)}: ${result.error.message}\n${result.stdout}\n${result.stderr}`);
  if(ok)assert.equal(result.status,0,result.stdout+'\n'+result.stderr);
  else assert.notEqual(result.status,0,'La operación debía rechazarse.');
  return result;
};
const installer=()=>run(path.join(bundle,'runtime/node.exe'),[path.join(bundle,'install.mjs'),'--target',target,'--no-shortcuts']);
const control=(mode)=>run(path.join(target,'runtime/node.exe'),[path.join(target,'control.mjs'),mode,'--no-browser']);
const record=(name)=>{results.push({name,result:'PASS'});console.log('PASS '+name);};
let started=false;
try{
  installer();record('Instalación desde ZIP, sin Node/npm en PATH y en ruta con espacios y tilde');
  assert.ok(!fs.existsSync(path.join(target,'app/node_modules/@playwright')));
  assert.ok(!fs.existsSync(path.join(target,'app/node_modules/jszip')));
  record('Solo dependencias de producción; licencia de Node.js incluida');
  assert.ok(fs.readFileSync(path.join(target,'runtime/LICENSE.txt'),'utf8').includes('Node.js'));
  const server=net.createServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const port=server.address().port;await new Promise(resolve=>server.close(resolve));
  const envFile=path.join(target,'app/.env');
  const original=fs.readFileSync(envFile,'utf8').replace(/^PORT=.*$/m,`PORT=${port}`).replace(/^APP_BASE_URL=.*$/m,`APP_BASE_URL=http://127.0.0.1:${port}`);
  fs.writeFileSync(envFile,original);
  control('start');started=true;
  const base=`http://127.0.0.1:${port}`;
  assert.equal((await fetch(base+'/health',{headers:{Connection:'close'}})).status,200);
  const firstState=JSON.parse(fs.readFileSync(path.join(target,'control.json')));
  control('start');assert.equal(JSON.parse(fs.readFileSync(path.join(target,'control.json'))).pid,firstState.pid);
  record('Inicio local, health y segundo inicio sin duplicar servidor');
  run(path.join(bundle,'runtime/node.exe'),[path.join(bundle,'install.mjs'),'--target',target,'--no-shortcuts'],false);
  record('Actualización rechazada mientras la aplicación está en ejecución');
  const page=await fetch(base+'/login',{headers:{Connection:'close'}});const cookie=page.headers.get('set-cookie').split(';')[0];
  const csrf=(await page.text()).match(/name="_csrf" value="([^"]+)"/)[1];
  const login=await fetch(base+'/login',{method:'POST',headers:{Connection:'close',Cookie:cookie,Origin:base,Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({_csrf:csrf,email:'docente@iso-guia.local',password:'Demo-segura-29110!'})});
  assert.equal(login.status,200,await login.text());record('Inicio de sesión real del docente con validación de origen y CSRF');
  control('stop');started=false;
  assert.ok(!fs.existsSync(path.join(target,'datos/.installation.lock')));record('Detención controlada libera SQLite');
  const dbPath=path.join(target,'datos/iso-guia.sqlite');
  let db=new DatabaseSync(dbPath);
  const before=db.prepare('SELECT count(*) n FROM evaluations').get().n;
  db.prepare('UPDATE users SET name=? WHERE email=?').run('Docente persistente','docente@iso-guia.local');db.close();
  installer();
  assert.equal(fs.readFileSync(envFile,'utf8'),original);
  db=new DatabaseSync(dbPath);
  assert.equal(db.prepare('SELECT name FROM users WHERE email=?').get('docente@iso-guia.local').name,'Docente persistente');
  assert.equal(db.prepare('SELECT count(*) n FROM evaluations').get().n,before);
  assert.equal(db.prepare('PRAGMA integrity_check').get().integrity_check,'ok');db.close();
  assert.ok(fs.readdirSync(path.join(target,'respaldos')).length>0);
  record('Reinstalación conserva configuración, cambios y evaluaciones; genera respaldo íntegro');
  control('start');started=true;assert.equal((await fetch(base+'/health',{headers:{Connection:'close'}})).status,200);control('stop');started=false;
  record('Reinicio posterior a actualización');
  const blocked=net.createServer();await new Promise(resolve=>blocked.listen(port,'127.0.0.1',resolve));
  try{
    control('start');started=true;
    const current=JSON.parse(fs.readFileSync(path.join(target,'control.json')));
    assert.notEqual(current.url,base);
    assert.equal((await fetch(current.url+'/health',{headers:{Connection:'close'}})).status,200);
    assert.ok(fs.readFileSync(envFile,'utf8').includes('APP_BASE_URL='+current.url));
    control('stop');started=false;
  }finally{await new Promise(resolve=>blocked.close(resolve));}
  record('Puerto ocupado: selección automática y URL persistida sin editar archivos manualmente');

  const source=path.join(bundle,'app/src/server.mjs');const bytes=fs.readFileSync(source);fs.appendFileSync(source,'\n// cambio de prueba\n');
  const rejected=run(path.join(bundle,'runtime/node.exe'),[path.join(bundle,'install.mjs'),'--target',path.join(work,'no-instalar'),'--no-shortcuts'],false);
  assert.match(rejected.stderr,/alterado/);fs.writeFileSync(source,bytes);
  assert.ok(!fs.existsSync(path.join(work,'no-instalar')));record('Paquete alterado rechazado antes de escribir el destino');
  const report={at:new Date().toISOString(),platform:process.platform,node:process.version,work,results,pending:['Instalación por el docente en otro equipo Windows','Creación y apertura visual de accesos de escritorio y menú Inicio en otra sesión de Windows']};
  fs.writeFileSync(path.join(parent,'verificacion.json'),JSON.stringify(report,null,2));
  console.log('Verificación guardada en artifacts/installers/verificacion.json');
}finally{if(started)control('stop');}
