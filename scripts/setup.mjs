// Preparación en un solo comando: npm run setup
// 1. Crea .env a partir de .env.example si no existe (no sobrescribe uno existente).
// 2. Completa SESSION_SECRET con 32 bytes aleatorios y las contraseñas de demostración vacías.
// 3. Desactiva rutas de navegador o tipografías que no existen en este equipo.
// 4. Instala el esquema y carga la demostración (o solo el catálogo con --sin-demo).
// Es idempotente: ejecutarlo de nuevo no duplica datos ni cambia un secreto ya definido.
import './cli-errors.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {randomBytes} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const DEMO_PASSWORD='Demo-segura-29110!';
const withoutDemo=process.argv.includes('--sin-demo');
const envFile=path.join(ROOT,'.env'),example=path.join(ROOT,'.env.example');

const [major,minor]=process.versions.node.split('.').map(Number);
if(major<22||(major===22&&minor<13))throw Error(`Se requiere Node.js 22.13 o superior; este equipo tiene ${process.version}.`);
if(!fs.existsSync(path.join(ROOT,'node_modules')))throw Error('Faltan dependencias: ejecutar primero npm ci --ignore-scripts');

let created=false;
if(!fs.existsSync(envFile)){fs.copyFileSync(example,envFile);created=true;}
const lines=fs.readFileSync(envFile,'utf8').split(/\r?\n/),changes=[];
const set=(key,value,why)=>{const i=lines.findIndex(l=>l.startsWith(key+'='));if(i<0)lines.push(`${key}=${value}`);else lines[i]=`${key}=${value}`;changes.push(why);};
const get=key=>lines.find(l=>l.startsWith(key+'='))?.slice(key.length+1).trim()||'';

if(Buffer.byteLength(get('SESSION_SECRET'))<32)set('SESSION_SECRET',randomBytes(32).toString('hex'),'SESSION_SECRET aleatorio generado');
if(!withoutDemo)for(const key of ['DEMO_ADMIN_PASSWORD','DEMO_EVALUATOR_PASSWORD','DEMO_CONSULTANT_PASSWORD'])if(!get(key))set(key,DEMO_PASSWORD,`${key} de demostración`);
for(const key of ['PLAYWRIGHT_EXECUTABLE_PATH','DOCUMENT_FONT_REGULAR','DOCUMENT_FONT_BOLD','DOCUMENT_FONT_ITALIC']){
  const value=get(key);
  if(value&&!fs.existsSync(value)){const i=lines.findIndex(l=>l.startsWith(key+'='));lines[i]='# '+lines[i]+'  # ruta inexistente en este equipo';changes.push(`${key} desactivada (no existe ${value})`);}
}
if(!get('PLAYWRIGHT_EXECUTABLE_PATH')){
  const candidates=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe','/usr/bin/google-chrome','/usr/bin/chromium','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  const found=candidates.find(p=>fs.existsSync(p));
  if(found)set('PLAYWRIGHT_EXECUTABLE_PATH',found,`navegador para pruebas: ${found}`);
}
fs.writeFileSync(envFile,lines.join('\n').replace(/\n*$/,'\n'));
console.log(created?'.env creado desde .env.example.':'.env existente conservado.');
for(const c of changes)console.log(' - '+c);

const run=(script,...args)=>{const r=spawnSync(process.execPath,[path.join(ROOT,'scripts',script),...args],{cwd:ROOT,stdio:'inherit'});if(r.status!==0)throw Error(`Falló ${script}; revisar el mensaje anterior.`);};
run('migrate.mjs');
run('seed.mjs',withoutDemo?'catalog':'demo');

const port=get('PORT')||'3000';
console.log(`\nListo. Ejecutar npm start y abrir http://localhost:${port}`);
if(withoutDemo)console.log('Sin demostración: crear el administrador con npm run admin:create -- --name "Administrador" --email "admin@ejemplo.org"');
else console.log(`Cuentas de demostración: docente@iso-guia.local, evaluador@iso-guia.local y consultor@iso-guia.local (contraseña en .env).`);
