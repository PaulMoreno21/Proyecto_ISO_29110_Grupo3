import net from 'node:net';
import fs from 'node:fs';
import path from 'node:path';

export async function availableLocalPort(preferred,{alternatives=[3800,8080,0]}={}){
  for(const port of new Set([preferred,...alternatives])){
    try{
      return await new Promise((resolve,reject)=>{
        const probe=net.createServer();probe.once('error',reject);
        probe.listen(port,'127.0.0.1',()=>{const selected=probe.address().port;probe.close(error=>error?reject(error):resolve(selected));});
      });
    }catch(error){if(!['EADDRINUSE','EACCES'].includes(error.code))throw error;}
  }
  throw Error('Windows no permitió abrir un puerto local para la aplicación.');
}

export async function configureLocalEndpoint(config,options){
  const port=await availableLocalPort(config.port,options);
  if(port===config.port)return config;
  const url=new URL(config.baseUrl);url.port=String(port);
  const file=path.join(config.root,'.env');const original=fs.readFileSync(file,'utf8');
  let updated=original;
  for(const [key,value] of [['PORT',String(port)],['APP_BASE_URL',url.origin]]){
    const pattern=new RegExp('^'+key+'=.*$','m');
    updated=pattern.test(updated)?updated.replace(pattern,key+'='+value):updated+'\n'+key+'='+value+'\n';
  }
  fs.copyFileSync(file,file+'.prev-port-'+Date.now());
  fs.writeFileSync(file,updated,{mode:0o600});
  return {...config,port,baseUrl:url.origin};
}
