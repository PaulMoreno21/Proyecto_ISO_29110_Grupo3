import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {randomBytes} from 'node:crypto';
import {loadConfig} from '../src/config.mjs';
import {openDatabase,one} from '../src/data/database.mjs';
import {migrate} from '../src/data/migrate.mjs';
import {createApp} from '../src/app.mjs';
import {createFirstAdmin} from '../scripts/bootstrap-admin.mjs';
import {seedCatalog,seedDemo,seedDemoEvaluations} from '../scripts/seed.mjs';
export const PASSWORD='Demo-segura-29110!';
export async function fixture(t,{demo=true,clock=Date.now}={}){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'iso-guia-test-')),config=loadConfig({env:{DATA_DIR:dir,PORT:'0',APP_BASE_URL:'http://localhost:3000',SESSION_SECRET:randomBytes(32).toString('hex'),MIN_FREE_DISK_BYTES:'0'},clock});const db=openDatabase(config);migrate(db);if(demo){await seedDemo(db,config,{DEMO_ADMIN_PASSWORD:PASSWORD,DEMO_EVALUATOR_PASSWORD:PASSWORD,DEMO_CONSULTANT_PASSWORD:PASSWORD});await seedDemoEvaluations(db,config);}else await createFirstAdmin(db,{name:'Admin prueba',email:'admin@example.test',password:PASSWORD});let server;const start=async()=>{server=await new Promise(resolve=>{const s=createApp(db,config).listen(0,'127.0.0.1',()=>resolve(s));});return `http://127.0.0.1:${server.address().port}`;};const base=await start();t.after(async()=>{await new Promise(resolve=>server.close(resolve));db.close();fs.rmSync(dir,{recursive:true,force:true});});return {db,config,dir,base,user:email=>one(db,'SELECT * FROM users WHERE email=?',email),client:()=>new Client(base)};}
export class Client{constructor(base){this.base=base;this.cookie='';this.csrf='';}
  async request(route,{method='GET',body,headers={},json=true}={}){const h={...(json?{Accept:'application/json'}:{}),...(method!=='GET'?{Origin:'http://localhost:3000'}:{}),...headers};if(this.cookie)h.Cookie=this.cookie;let payload;if(body instanceof FormData)payload=body;else if(body!==undefined){h['Content-Type']='application/json';payload=JSON.stringify({_csrf:this.csrf,...body});}const response=await fetch(this.base+route,{method,headers:h,body:payload,redirect:'manual'});const cookie=response.headers.get('set-cookie');if(cookie)this.cookie=cookie.split(';')[0];return response;}
  async login(email,password=PASSWORD){const page=await this.request('/login',{json:false});const html=await page.text();this.csrf=html.match(/name="_csrf" value="([^"]+)"/)[1];const r=await this.request('/login',{method:'POST',body:{email,password}});if(r.status!==200)throw Error(await r.text());const library=await this.request('/library',{json:false});const text=await library.text();this.csrf=text.match(/name="_csrf" value="([^"]+)"/)[1];return this;}
  async post(route,body){const res=await this.request(route,{method:'POST',body});return {status:res.status,json:await res.json()};}
}
