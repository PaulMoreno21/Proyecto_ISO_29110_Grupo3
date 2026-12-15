import test from 'node:test';
import assert from 'node:assert/strict';
import net from 'node:net';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {configureLocalEndpoint} from '../src/services/local-endpoint.mjs';

test('desktop startup selects an available port and preserves private settings',async()=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'iso-endpoint-'));
  const occupied=net.createServer();
  try{
    await new Promise(resolve=>occupied.listen(0,'127.0.0.1',resolve));
    const port=occupied.address().port;
    const env=`PORT=${port}\nAPP_BASE_URL=http://127.0.0.1:${port}\nSESSION_SECRET=keep-this-secret\nDATA_DIR=./datos\n`;
    fs.writeFileSync(path.join(root,'.env'),env);
    const config=await configureLocalEndpoint({root,port,baseUrl:`http://127.0.0.1:${port}`},{alternatives:[0]});
    assert.notEqual(config.port,port);assert.equal(config.baseUrl,`http://127.0.0.1:${config.port}`);
    const updated=fs.readFileSync(path.join(root,'.env'),'utf8');
    assert.ok(updated.includes('SESSION_SECRET=keep-this-secret'));assert.ok(updated.includes('DATA_DIR=./datos'));
    assert.ok(updated.includes(`PORT=${config.port}`));
    assert.equal(fs.readdirSync(root).filter(name=>name.startsWith('.env.prev-port-')).length,1);
  }finally{await new Promise(resolve=>occupied.close(resolve));fs.rmSync(root,{recursive:true,force:true});}
});
