import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {randomBytes,createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';

const bundle=path.dirname(fileURLToPath(import.meta.url));
const {values}=parseArgs({options:{target:{type:'string'},'no-shortcuts':{type:'boolean'}}});
const target=path.resolve(values.target||path.join(process.env.LOCALAPPDATA||'', 'ISO-Guia-29110'));
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
function run(file,args=[],cwd=target){
  const result=spawnSync(path.join(target,'runtime/node.exe'),[file,...args],{cwd,stdio:'inherit',windowsHide:true});
  if(result.error||result.status!==0)throw Error(`Falló ${path.basename(file)}. Revisar el mensaje anterior.`);
}
function noLinks(destination){
  for(let current=destination;;current=path.dirname(current)){
    if(fs.existsSync(current)&&fs.lstatSync(current).isSymbolicLink())throw Error('No se admiten enlaces o uniones en el destino.');
    if(current===path.dirname(current))break;
  }
}
async function main(){
  if(process.platform!=='win32'||process.arch!=='x64')throw Error('Este paquete requiere Windows x64.');
  if(!values.target&&!process.env.LOCALAPPDATA)throw Error('No se encontró LOCALAPPDATA.');
  if(target===bundle||target.startsWith(bundle+path.sep)||bundle.startsWith(target+path.sep))throw Error('Extraer el paquete fuera del destino de instalación.');
  noLinks(target);
  const manifest=JSON.parse(fs.readFileSync(path.join(bundle,'manifest.json'),'utf8'));
  for(const entry of manifest.files){
    if(!/^(app\/|runtime\/|control\.mjs$|LEEME\.(md|pdf)$)/.test(entry.path)||entry.path.split('/').some(x=>x==='..'||x==='.')||entry.path.includes('\\'))throw Error('Ruta inválida en el paquete.');
    const source=path.join(bundle,entry.path);noLinks(source);
    if(digest(fs.readFileSync(source))!==entry.sha256)throw Error('Paquete incompleto o alterado: '+entry.path);
    noLinks(path.join(target,entry.path));
  }
  if(fs.existsSync(path.join(target,'datos/.installation.lock')))throw Error('Detener la aplicación antes de instalar o actualizar. Si hubo un cierre inesperado, consultar LEEME.md.');
  fs.mkdirSync(target,{recursive:true});
  const lock=path.join(target,'.setup.lock');fs.mkdirSync(lock);
  try{
    const oldApp=path.join(target,'app');
    if(fs.existsSync(path.join(target,'datos/iso-guia.sqlite'))){
      if(!fs.existsSync(path.join(target,'instalacion.json')))throw Error('Destino con datos ajenos: seleccionar otra carpeta.');
      const backup=path.join(target,'respaldos',new Date().toISOString().replaceAll(':','-'));
      run(path.join(oldApp,'scripts/backup.mjs'),['--output',backup],oldApp);
      console.log('Respaldo previo guardado en '+backup);
    }
    for(const entry of manifest.files){const destination=path.join(target,entry.path);fs.mkdirSync(path.dirname(destination),{recursive:true});fs.copyFileSync(path.join(bundle,entry.path),destination);}
    const envFile=path.join(oldApp,'.env');
    if(!fs.existsSync(envFile)){
      const {availableLocalPort}=await import(pathToFileURL(path.join(oldApp,'src/services/local-endpoint.mjs')));
      const port=await availableLocalPort(3000);
      const data=path.join(target,'datos').replaceAll('\\','/');
      if(/[\r\n"#]/.test(data))throw Error('La ruta de instalación contiene caracteres no admitidos.');
      fs.writeFileSync(envFile,[
        'NODE_ENV=production',`PORT=${port}`,`APP_BASE_URL=http://127.0.0.1:${port}`,
        `DATA_DIR="${data}"`,`SESSION_SECRET=${randomBytes(32).toString('hex')}`,
        'COOKIE_SECURE=false','TRUST_PROXY=0',
        'DEMO_ADMIN_PASSWORD=Demo-segura-29110!',
        'DEMO_EVALUATOR_PASSWORD=Demo-segura-29110!',
        'DEMO_CONSULTANT_PASSWORD=Demo-segura-29110!',''
      ].join('\n'),{mode:0o600});
    }
    const existing=fs.existsSync(path.join(target,'datos/iso-guia.sqlite'));
    run(path.join(oldApp,'scripts/migrate.mjs'),[],oldApp);
    // Reinstalling must never reapply demonstration responses to personal data.
    if(!existing)run(path.join(oldApp,'scripts/seed.mjs'),['demo'],oldApp);
    for(const [label,command] of [['Iniciar','start'],['Detener','stop']]){
      fs.writeFileSync(path.join(target,label+'.cmd'),`@echo off\r\ncd /d "%~dp0"\r\n"%~dp0runtime\\node.exe" "%~dp0control.mjs" ${command}\r\nif errorlevel 1 pause\r\n`);
    }
    fs.writeFileSync(path.join(target,'instalacion.json'),JSON.stringify({version:manifest.version,installedAt:new Date().toISOString(),node:process.version},null,2));
    if(!values['no-shortcuts']){
      const ps=spawnSync('powershell.exe',['-NoProfile','-NonInteractive','-ExecutionPolicy','Bypass','-File',path.join(bundle,'shortcuts.ps1')],{env:{...process.env,ISO_GUIA_INSTALL_DIR:target},stdio:'inherit',windowsHide:true});
      if(ps.status!==0)console.log('No se crearon accesos. Usar Iniciar.cmd y Detener.cmd en '+target);
    }
    console.log(`\nInstalación lista: ${target}\nAbrir Iniciar ISO-Guia 29110 en el escritorio.\nDocente: docente@iso-guia.local / Demo-segura-29110!\nEn reinstalaciones se conservan las contraseñas anteriores.\nDatos: ${path.join(target,'datos')}`);
  }finally{fs.rmdirSync(lock);}
}
main().catch(e=>{console.error('Error de instalación: '+e.message);process.exitCode=1;});
