import {one,all,insert,run} from '../data/database.mjs';
export const actorSnapshot=u=>({id:u.id,name:u.name,email:u.email});
export function userById(db,id){return one(db,'SELECT * FROM users WHERE id=?',id);}
export function userByEmail(db,email){return one(db,'SELECT * FROM users WHERE email=?',email.trim().toLowerCase());}
export function addUser(db,{name,email,role,password_hash,active=1,demo_key=null}){return insert(db,'users',{name,email:email.trim().toLowerCase(),role,password_hash,active:+active,created_at:new Date().toISOString(),demo_key});}
export function visibleScopes(db,actor){return actor.role==='admin'?all(db,'SELECT s.*,p.name profile_name,1 can_manage,1 can_evaluate FROM scopes s JOIN profiles p ON p.id=s.target_profile_id ORDER BY s.name'):all(db,'SELECT s.*,p.name profile_name,m.can_manage,m.can_evaluate FROM scopes s JOIN profiles p ON p.id=s.target_profile_id JOIN scope_memberships m ON m.scope_id=s.id WHERE m.user_id=? ORDER BY s.name',actor.id);}
export const ISO_ROLE_CODES=['GP','AN','DIS','PR','LT','PRB'];
export function membershipsForUser(db,userId){return all(db,'SELECT m.*,GROUP_CONCAT(r.role_code) iso_roles FROM scope_memberships m LEFT JOIN scope_member_iso_roles r ON r.user_id=m.user_id AND r.scope_id=m.scope_id WHERE m.user_id=? GROUP BY m.user_id,m.scope_id',userId);}
export function replaceMemberships(db,userId,ids,{adminScopeIds=[],evaluatorScopeIds=[],isoRolesByScope={},assignedBy=null}={}){run(db,'DELETE FROM scope_memberships WHERE user_id=?',userId);const now=new Date().toISOString();for(const scopeId of ids){insert(db,'scope_memberships',{user_id:userId,scope_id:scopeId,created_at:now,can_manage:+adminScopeIds.includes(scopeId),can_evaluate:+evaluatorScopeIds.includes(scopeId)});for(const role of isoRolesByScope[scopeId]||[])insert(db,'scope_member_iso_roles',{user_id:userId,scope_id:scopeId,role_code:role,assigned_at:now,assigned_by:assignedBy});}}
export function scopeMembership(db,userId,scopeId){return one(db,'SELECT * FROM scope_memberships WHERE user_id=? AND scope_id=?',userId,scopeId);}
export function scopeTeam(db,scopeId){return all(db,`SELECT u.id,u.name,u.email,u.active,m.can_manage,m.can_evaluate,GROUP_CONCAT(r.role_code) iso_roles
  FROM users u LEFT JOIN scope_memberships m ON m.user_id=u.id AND m.scope_id=?
  LEFT JOIN scope_member_iso_roles r ON r.user_id=m.user_id AND r.scope_id=m.scope_id
  GROUP BY u.id ORDER BY u.name COLLATE NOCASE`,scopeId).map(u=>({...u,iso_roles:u.iso_roles?u.iso_roles.split(','):[]}));}
