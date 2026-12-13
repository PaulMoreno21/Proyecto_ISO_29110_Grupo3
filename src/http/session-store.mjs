import session from 'express-session';
import {one,run} from '../data/database.mjs';
export const IDLE_MS=1800000,ABSOLUTE_MS=28800000;
export function deadline(data,now){return data.userId?Math.min(data.lastActivityAt+IDLE_MS,data.authenticatedAt+ABSOLUTE_MS):data.anonymousAt+900000;}
export class SqliteSessionStore extends session.Store{
  constructor(db,clock=Date.now){super();this.db=db;this.clock=clock;}
  get(sid,cb){try{const row=one(this.db,'SELECT * FROM sessions WHERE sid=?',sid);if(!row||row.expires_at<0)return cb(null,null);const data=JSON.parse(row.data_json);if(row.expires_at<=this.clock()||deadline(data,this.clock())<=this.clock()){this.destroy(sid,()=>{});return cb(null,null);}cb(null,data);}catch(e){cb(e);}}
  set(sid,data,cb=()=>{}){try{const now=this.clock(),previous=one(this.db,'SELECT * FROM sessions WHERE sid=?',sid);if(previous){if(previous.expires_at<0)return cb();const old=JSON.parse(previous.data_json);if(old.userId){if(previous.expires_at<=now||old.authenticatedAt!==data.authenticatedAt){this.destroy(sid,()=>{});return cb();}data.lastActivityAt=Math.min(now,Math.max(old.lastActivityAt,data.lastActivityAt));}}const expiry=deadline(data,now);if(!Number.isFinite(expiry)||expiry<=now)return cb();run(this.db,'INSERT INTO sessions VALUES(?,?,?) ON CONFLICT(sid) DO UPDATE SET data_json=excluded.data_json,expires_at=excluded.expires_at',sid,JSON.stringify(data),expiry);cb();}catch(e){cb(e);}}
  touch(sid,data,cb=()=>{}){try{const row=one(this.db,'SELECT expires_at FROM sessions WHERE sid=?',sid);if(!row||row.expires_at<=this.clock())return cb();this.set(sid,data,cb);}catch(e){cb(e);}}
  destroy(sid,cb=()=>{}){try{run(this.db,'INSERT INTO sessions VALUES(?,?,?) ON CONFLICT(sid) DO UPDATE SET data_json=excluded.data_json,expires_at=excluded.expires_at',sid,JSON.stringify({revoked:true}),-(this.clock()+ABSOLUTE_MS));cb();}catch(e){cb(e);}}
}
