import {one,all} from '../data/database.mjs';
export function findEvidence(db,id){return one(db,'SELECT e.*,r.evaluation_id,r.evaluation_item_id,v.scope_id,f.storage_key,f.original_name,f.media_type,f.byte_size,f.sha256 FROM evidence e JOIN responses r ON r.id=e.response_id JOIN evaluations v ON v.id=r.evaluation_id LEFT JOIN files f ON f.id=e.file_id WHERE e.id=?',id);}
export function permanentFiles(db){return all(db,'SELECT * FROM files');}
