import {one,insert} from '../data/database.mjs';
export const reportById=(db,id)=>one(db,'SELECT * FROM issued_reports WHERE id=?',id);
export const addReport=(db,values)=>insert(db,'issued_reports',values);
