import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
let loaded=false;
export function loadConfig({purpose='server',env,clock=Date.now}={}) {
  if(!env&&!loaded){const saved={...process.env};try{process.loadEnvFile(path.join(ROOT,'.env'));}catch(e){if(e.code!=='ENOENT')throw e;}Object.assign(process.env,saved);loaded=true;}
  env=env??process.env;
  const integer=(key,fallback,min=1)=>{const s=env[key]||String(fallback);if(!/^\d+$/.test(s)||!Number.isSafeInteger(+s)||+s<min)throw Error(`Configuración inválida: ${key}`);return +s;};
  const dataDir=path.resolve(ROOT,env.DATA_DIR||'data');
  const secret=env.SESSION_SECRET||'';
  if(purpose==='server'&&Buffer.byteLength(secret)<32)throw Error('SESSION_SECRET debe tener al menos 32 bytes; generar 32 bytes aleatorios.');
  const baseUrl=env.APP_BASE_URL||`http://localhost:${env.PORT||3000}`;
  if(!['http:','https:'].includes(new URL(baseUrl).protocol))throw Error('APP_BASE_URL inválida');
  const config={root:ROOT,purpose,dataDir,dbPath:path.join(dataDir,'iso-guia.sqlite'),port:integer('PORT',3000,0),baseUrl,secret,production:env.NODE_ENV==='production',secure:env.COOKIE_SECURE==='true',trustProxy:integer('TRUST_PROXY',0,0),quota:integer('EVIDENCE_QUOTA_BYTES',2147483648),minFree:integer('MIN_FREE_DISK_BYTES',1073741824,0),maxUploads:integer('MAX_CONCURRENT_UPLOADS',2),clock,fontRegular:env.DOCUMENT_FONT_REGULAR,fontBold:env.DOCUMENT_FONT_BOLD,fontItalic:env.DOCUMENT_FONT_ITALIC,browserPath:env.PLAYWRIGHT_EXECUTABLE_PATH};
  if(config.production&&!config.secure&&new URL(baseUrl).protocol==='https:')throw Error('COOKIE_SECURE=true requerido para HTTPS de producción');
  return config;
}
export function ensureData(config){for(const name of ['', 'uploads','tmp','reports','logs'])fs.mkdirSync(path.join(config.dataDir,name),{recursive:true});}
