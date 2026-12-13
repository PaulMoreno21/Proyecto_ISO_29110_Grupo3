// Capa de datos: conexión SQLite (node:sqlite) y funciones auxiliares de consulta.
// Todas las consultas usan parámetros posicionales (?) para evitar inyección SQL.
import {DatabaseSync} from 'node:sqlite';
import {ensureData} from '../config.mjs';

// Profundidad de transacción por conexión, para permitir transacciones anidadas con SAVEPOINT.
const depth=new WeakMap();

// Abre la base del directorio de datos, creando las carpetas necesarias.
export function openDatabase(config){
  ensureData(config);
  const db=new DatabaseSync(config.dbPath);
  db.exec('PRAGMA journal_mode=WAL');
  db.exec('PRAGMA foreign_keys=ON');
  db.exec('PRAGMA busy_timeout=5000');
  db.exec('PRAGMA synchronous=FULL');
  return db;
}

// SQLite no acepta undefined: se normaliza a NULL; los booleanos se guardan como 0/1.
const normalize=params=>params.map(v=>v===undefined?null:typeof v==='boolean'?+v:v);

// Devuelve la primera fila o undefined.
export function one(db,sql,...params){return db.prepare(sql).get(...normalize(params));}

// Devuelve todas las filas.
export function all(db,sql,...params){return db.prepare(sql).all(...normalize(params));}

// Ejecuta una sentencia de escritura y devuelve {changes, lastInsertRowid}.
export function run(db,sql,...params){return db.prepare(sql).run(...normalize(params));}

// Inserta un objeto en la tabla indicada y devuelve el id generado.
// Las tablas y columnas provienen del código, nunca de la entrada del usuario.
export function insert(db,table,values){
  const keys=Object.keys(values);
  if(!/^[a-z_][a-z0-9_]*$/.test(table)||keys.some(k=>!/^[a-z_][a-z0-9_]*$/.test(k)))throw Error('Identificador SQL inválido');
  const sql=`INSERT INTO ${table} (${keys.join(',')}) VALUES (${keys.map(()=>'?').join(',')})`;
  return Number(run(db,sql,...keys.map(k=>values[k])).lastInsertRowid);
}

// Ejecuta fn de forma atómica. Si fn lanza un error se revierten todos sus cambios.
// En el nivel externo usa BEGIN IMMEDIATE (un solo escritor); en niveles internos, SAVEPOINT.
export function transaction(db,fn){
  const level=depth.get(db)||0,name=`sp_${level}`;
  db.exec(level===0?'BEGIN IMMEDIATE':`SAVEPOINT ${name}`);
  depth.set(db,level+1);
  try{
    const result=fn();
    if(result&&typeof result.then==='function')throw Error('La transacción debe ser síncrona');
    db.exec(level===0?'COMMIT':`RELEASE ${name}`);
    return result;
  }catch(e){
    try{db.exec(level===0?'ROLLBACK':`ROLLBACK TO ${name}; RELEASE ${name}`);}catch{}
    throw e;
  }finally{depth.set(db,level);}
}
