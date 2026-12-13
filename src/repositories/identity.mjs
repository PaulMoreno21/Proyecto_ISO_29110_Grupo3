import {one,all,insert,run} from '../data/database.mjs';
export const actorSnapshot=u=>({id:u.id,name:u.name,email:u.email});
export function userById(db,id){return one(db,'SELECT * FROM users WHERE id=?',id);}
export function userByEmail(db,email){return one(db,'SELECT * FROM users WHERE email=?',email.trim().toLowerCase());}
export function addUser(db,{name,email,role,password_hash,active=1,demo_key=null}){return insert(db,'users',{name,email:email.trim().toLowerCase(),role,password_hash,active:+active,created_at:new Date().toISOString(),demo_key});}
export function visibleScopes(db,actor){return actor.role==='admin'?all(db,'SELECT s.*,p.name profile_name FROM scopes s JOIN profiles p ON p.id=s.target_profile_id ORDER BY s.name'):all(db,'SELECT s.*,p.name profile_name FROM scopes s JOIN profiles p ON p.id=s.target_profile_id JOIN scope_memberships m ON m.scope_id=s.id WHERE m.user_id=? ORDER BY s.name',actor.id);}
export function replaceMemberships(db,userId,ids){run(db,'DELETE FROM scope_memberships WHERE user_id=?',userId);for(const id of ids)insert(db,'scope_memberships',{user_id:userId,scope_id:id,created_at:new Date().toISOString()});}
