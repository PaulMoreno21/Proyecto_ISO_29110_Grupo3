// Creates an offline Windows x64 distribution; never packages .env or live data.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import JSZip from 'jszip';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const nodeVersion='24.15.0';
const archiveName=`node-v${nodeVersion}-win-x64.zip`;
const base=`https://nodejs.org/dist/v${nodeVersion}/`;
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const buildDir=path.join(root,'artifacts/installers');fs.mkdirSync(buildDir,{recursive:true});
const stage=fs.mkdtempSync(path.join(buildDir,'package-'));
const app=path.join(stage,'app');fs.mkdirSync(app);
const cache=path.join(buildDir,'cache');fs.mkdirSync(cache,{recursive:true});
async function download(name){
  const destination=path.join(cache,name);
  if(!fs.existsSync(destination)){
    console.log('Descargando '+base+name);
    const response=await fetch(base+name,{signal:AbortSignal.timeout(120000)});
    if(!response.ok)throw Error(`Descarga fallida: ${response.status}`);
    fs.writeFileSync(destination,Buffer.from(await response.arrayBuffer()));
  }
  return fs.readFileSync(destination);
}
function walk(dir,prefix=''){
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
    const relative=prefix+entry.name,absolute=path.join(dir,entry.name);
    if(entry.isSymbolicLink())throw Error('Enlace no permitido en paquete: '+relative);
    return entry.isDirectory()?walk(absolute,relative+'/'):[{path:relative,bytes:fs.readFileSync(absolute)}];
  });
}
console.log('Preparando paquete en '+stage);
for(const name of ['src','seed','scripts','package.json','package-lock.json','.env.example','NOTICE.md'])fs.cpSync(path.join(root,name),path.join(app,name),{recursive:true});
const npmCli=process.env.npm_execpath||path.join(path.dirname(process.execPath),'node_modules/npm/bin/npm-cli.js');
const install=spawnSync(process.execPath,[npmCli,'ci','--omit=dev','--ignore-scripts','--no-audit','--no-fund','--cache',path.join(root,'.npm-cache')],{cwd:app,stdio:'inherit',windowsHide:true});
if(install.status!==0)throw Error('No se pudieron preparar las dependencias de producción.');
const sums=(await download('SHASUMS256.txt')).toString('utf8');
const expected=sums.split(/\r?\n/).find(line=>line.trim().endsWith('  '+archiveName))?.trim().split(/\s+/)[0];
const archive=await download(archiveName);
if(!expected||hash(archive)!==expected)throw Error('SHA-256 del archivo de Node.js no coincide con la publicación oficial.');
const runtime=await JSZip.loadAsync(archive);
fs.mkdirSync(path.join(stage,'runtime'));
for(const [source,dest] of [['node.exe','node.exe'],['LICENSE','LICENSE.txt']]){
  const entry=runtime.file(`node-v${nodeVersion}-win-x64/${source}`);
  if(!entry)throw Error('Archivo ausente en Node.js: '+source);
  fs.writeFileSync(path.join(stage,'runtime',dest),await entry.async('nodebuffer'));
}
for(const name of ['Instalar.cmd','install.mjs','control.mjs','shortcuts.ps1'])fs.copyFileSync(path.join(root,'installer/windows',name),path.join(stage,name));
fs.copyFileSync(path.join(root,'docs/instalador_windows.md'),path.join(stage,'LEEME.md'));
if(fs.existsSync(path.join(root,'entregables/instalador_windows.pdf')))fs.copyFileSync(path.join(root,'entregables/instalador_windows.pdf'),path.join(stage,'LEEME.pdf'));
const manifest={version:JSON.parse(fs.readFileSync(path.join(root,'package.json'))).version,createdAt:new Date().toISOString(),platform:'win32-x64',nodeVersion,nodeArchive:{url:base+archiveName,sha256:expected},files:walk(stage).filter(file=>/^(app\/|runtime\/|control\.mjs$|LEEME\.(md|pdf)$)/.test(file.path)).map(file=>({path:file.path,bytes:file.bytes.length,sha256:hash(file.bytes)}))};
fs.writeFileSync(path.join(stage,'manifest.json'),JSON.stringify(manifest,null,2));
const zip=new JSZip();for(const file of walk(stage))zip.file('ISO-Guia-29110/'+file.path,file.bytes);
const output=path.join(root,'entregables/ISO-Guia-29110-Windows-x64.zip');
fs.writeFileSync(output,await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE',compressionOptions:{level:6}}));
fs.writeFileSync(output+'.sha256',hash(fs.readFileSync(output))+'  '+path.basename(output)+'\n');
console.log(JSON.stringify({output,stage,bytes:fs.statSync(output).size,files:manifest.files.length},null,2));
