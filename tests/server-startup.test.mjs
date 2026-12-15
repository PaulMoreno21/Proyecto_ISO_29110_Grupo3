import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import {loadConfig} from '../src/config.mjs';
import {openDatabase} from '../src/data/database.mjs';
import {migrate} from '../src/data/migrate.mjs';
import {startServer} from '../src/server.mjs';

test('occupied port preserves EADDRINUSE, releases data lock and permits retry',async()=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'iso-guia-startup-'));
  const occupied=net.createServer();let instance;
  try{
    await new Promise((resolve,reject)=>{occupied.once('error',reject);occupied.listen(0,'127.0.0.1',resolve);});
    const port=occupied.address().port;
    const config=loadConfig({env:{DATA_DIR:root,PORT:String(port),APP_BASE_URL:`http://127.0.0.1:${port}`,SESSION_SECRET:'x'.repeat(64)}});
    const db=openDatabase(config);try{migrate(db);}finally{db.close();}
    await assert.rejects(startServer(config,{host:'127.0.0.1'}),{code:'EADDRINUSE'});
    assert.equal(fs.existsSync(path.join(root,'.installation.lock')),false);
    await new Promise(resolve=>occupied.close(resolve));
    instance=await startServer(config,{host:'127.0.0.1'});
    assert.equal((await fetch(instance.url+'/health',{headers:{Connection:'close'}})).status,200);
    await instance.close();instance=null;
    assert.equal(fs.existsSync(path.join(root,'.installation.lock')),false);
  }finally{
    if(instance)await instance.close();
    if(occupied.listening)await new Promise(resolve=>occupied.close(resolve));
    fs.rmSync(root,{recursive:true,force:true});
  }
});
