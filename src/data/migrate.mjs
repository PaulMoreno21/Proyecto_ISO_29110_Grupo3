// Migración del esquema 1 de ISO-Guía 29110.
// Catálogo extensible (familias → normas → apartados → ítems), identidad y ámbitos,
// evaluaciones con copia histórica del contenido, respuestas, evidencias, reportes emitidos,
// sesiones y eventos operativos. Los triggers protegen la historia: una evaluación cerrada,
// su contenido copiado y los reportes emitidos no se pueden modificar ni siquiera por SQL directo.
import {one,transaction} from './database.mjs';

export const LATEST_SCHEMA_VERSION=4;

const SCHEMA_1=`
CREATE TABLE schema_migrations(
  version INTEGER PRIMARY KEY,
  applied_at TEXT NOT NULL
);

-- ===== Catálogo =====
CREATE TABLE families(
  id INTEGER PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1))
);
CREATE TABLE profiles(
  id INTEGER PRIMARY KEY,
  family_id INTEGER NOT NULL REFERENCES families(id),
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  UNIQUE(family_id,code)
);
CREATE TABLE norms(
  id INTEGER PRIMARY KEY,
  family_id INTEGER NOT NULL REFERENCES families(id),
  code TEXT NOT NULL,
  edition TEXT NOT NULL,
  title TEXT NOT NULL,
  document_type TEXT NOT NULL CHECK(document_type IN ('standard','technical_report','guide','amendment')),
  purpose TEXT NOT NULL DEFAULT '',
  introduction TEXT NOT NULL DEFAULT '',
  audience TEXT NOT NULL DEFAULT '',
  main_content TEXT NOT NULL DEFAULT '',
  access_type TEXT NOT NULL DEFAULT 'unknown' CHECK(access_type IN ('free','paid','restricted','unavailable','unknown')),
  verification_status TEXT NOT NULL DEFAULT 'unverified' CHECK(verification_status IN ('unverified','partial','verified')),
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  UNIQUE(family_id,code,edition)
);
CREATE TABLE norm_profiles(
  norm_id INTEGER NOT NULL REFERENCES norms(id) ON DELETE CASCADE,
  profile_id INTEGER NOT NULL REFERENCES profiles(id),
  PRIMARY KEY(norm_id,profile_id)
);
CREATE TABLE norm_links(
  id INTEGER PRIMARY KEY,
  norm_id INTEGER NOT NULL REFERENCES norms(id),
  relation_type TEXT NOT NULL CHECK(relation_type IN ('official','source','amendment','supersedes','related')),
  title TEXT NOT NULL,
  url TEXT NOT NULL CHECK(url LIKE 'http://%' OR url LIKE 'https://%'),
  access_type TEXT NOT NULL DEFAULT 'unknown' CHECK(access_type IN ('free','paid','restricted','unavailable','unknown')),
  checked_at TEXT,
  check_status TEXT NOT NULL DEFAULT 'not_checked' CHECK(check_status IN ('not_checked','ok','redirect','blocked','not_found','error')),
  note TEXT NOT NULL DEFAULT ''
);
CREATE TABLE sections(
  id INTEGER PRIMARY KEY,
  norm_id INTEGER NOT NULL REFERENCES norms(id),
  parent_id INTEGER REFERENCES sections(id),
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('process','activity','section')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE(norm_id,code)
);
CREATE TABLE items(
  id INTEGER PRIMARY KEY,
  norm_id INTEGER NOT NULL REFERENCES norms(id),
  section_id INTEGER NOT NULL REFERENCES sections(id),
  code TEXT NOT NULL,
  statement TEXT NOT NULL,
  expected_product TEXT NOT NULL DEFAULT '',
  responsible_role TEXT NOT NULL DEFAULT '',
  source_url TEXT NOT NULL,
  source_locator TEXT NOT NULL DEFAULT '',
  verified INTEGER NOT NULL DEFAULT 0 CHECK(verified IN (0,1)),
  sort_order INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  UNIQUE(norm_id,code)
);
CREATE INDEX idx_norms_family ON norms(family_id);
CREATE INDEX idx_sections_norm ON sections(norm_id,sort_order);
CREATE INDEX idx_items_norm ON items(norm_id,sort_order);
CREATE INDEX idx_links_norm ON norm_links(norm_id);

-- ===== Identidad y ámbitos =====
CREATE TABLE users(
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL CHECK(role IN ('admin','evaluator','consultant')),
  password_hash TEXT NOT NULL CHECK(password_hash LIKE 'scrypt$%'),
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  created_at TEXT NOT NULL,
  demo_key TEXT UNIQUE
);
CREATE TABLE scopes(
  id INTEGER PRIMARY KEY,
  type TEXT NOT NULL CHECK(type IN ('organization','project')),
  name TEXT NOT NULL UNIQUE,
  team_size INTEGER NOT NULL CHECK(team_size>=1),
  target_profile_id INTEGER NOT NULL REFERENCES profiles(id),
  active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
  created_at TEXT NOT NULL,
  demo_key TEXT UNIQUE
);
CREATE TABLE scope_memberships(
  user_id INTEGER NOT NULL REFERENCES users(id),
  scope_id INTEGER NOT NULL REFERENCES scopes(id),
  created_at TEXT NOT NULL,
  PRIMARY KEY(user_id,scope_id)
);

-- ===== Evaluaciones (copia histórica del contenido evaluado) =====
CREATE TABLE evaluations(
  id INTEGER PRIMARY KEY,
  scope_id INTEGER NOT NULL REFERENCES scopes(id),
  norm_id INTEGER NOT NULL REFERENCES norms(id),
  evaluator_id INTEGER NOT NULL REFERENCES users(id),
  parent_evaluation_id INTEGER REFERENCES evaluations(id),
  lifecycle TEXT NOT NULL DEFAULT 'draft' CHECK(lifecycle IN ('draft','closed')),
  write_version INTEGER NOT NULL DEFAULT 1 CHECK(write_version>=1),
  rule_version TEXT NOT NULL,
  snapshot_locked INTEGER NOT NULL DEFAULT 0 CHECK(snapshot_locked IN (0,1)),
  scope_snapshot TEXT NOT NULL,
  norm_snapshot TEXT NOT NULL,
  content_verification TEXT NOT NULL,
  evaluator_snapshot TEXT NOT NULL,
  closed_at TEXT,
  closed_by INTEGER REFERENCES users(id),
  closed_result TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  demo_key TEXT UNIQUE
);
CREATE TABLE evaluation_sections(
  id INTEGER PRIMARY KEY,
  evaluation_id INTEGER NOT NULL REFERENCES evaluations(id),
  source_section_id INTEGER REFERENCES sections(id),
  parent_id INTEGER REFERENCES evaluation_sections(id),
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  kind TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE evaluation_items(
  id INTEGER PRIMARY KEY,
  evaluation_id INTEGER NOT NULL REFERENCES evaluations(id),
  section_id INTEGER NOT NULL REFERENCES evaluation_sections(id),
  source_item_id INTEGER REFERENCES items(id),
  code TEXT NOT NULL,
  statement TEXT NOT NULL,
  expected_product TEXT NOT NULL DEFAULT '',
  responsible_role TEXT NOT NULL DEFAULT '',
  source_url TEXT NOT NULL DEFAULT '',
  source_locator TEXT NOT NULL DEFAULT '',
  verified INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE responses(
  id INTEGER PRIMARY KEY,
  evaluation_id INTEGER NOT NULL REFERENCES evaluations(id),
  evaluation_item_id INTEGER NOT NULL UNIQUE REFERENCES evaluation_items(id),
  value TEXT NOT NULL CHECK(value IN ('C','P','NC','NA')),
  observation TEXT NOT NULL DEFAULT '',
  responsible TEXT NOT NULL,
  response_date TEXT NOT NULL,
  improvement_action TEXT NOT NULL DEFAULT '',
  updated_by INTEGER REFERENCES users(id),
  updated_by_snapshot TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  CHECK(value<>'NA' OR length(trim(observation))>0)
);
CREATE TABLE files(
  id TEXT PRIMARY KEY,
  storage_key TEXT NOT NULL UNIQUE,
  original_name TEXT NOT NULL,
  media_type TEXT NOT NULL CHECK(media_type IN ('application/pdf','image/png','image/jpeg','text/plain')),
  byte_size INTEGER NOT NULL CHECK(byte_size>=0),
  sha256 TEXT NOT NULL CHECK(length(sha256)=64),
  created_by INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL
);
CREATE TABLE evidence(
  id INTEGER PRIMARY KEY,
  response_id INTEGER NOT NULL REFERENCES responses(id),
  type TEXT NOT NULL CHECK(type IN ('file','link')),
  file_id TEXT REFERENCES files(id),
  url TEXT,
  description TEXT NOT NULL DEFAULT '',
  created_by INTEGER REFERENCES users(id),
  created_by_snapshot TEXT NOT NULL,
  created_at TEXT NOT NULL,
  CHECK((type='file' AND file_id IS NOT NULL AND url IS NULL) OR (type='link' AND url IS NOT NULL AND file_id IS NULL))
);
CREATE TABLE issued_reports(
  id INTEGER PRIMARY KEY,
  evaluation_id INTEGER NOT NULL REFERENCES evaluations(id),
  actor_id INTEGER NOT NULL REFERENCES users(id),
  created_at TEXT NOT NULL,
  format TEXT NOT NULL CHECK(format IN ('pdf','csv')),
  lifecycle_at_issue TEXT NOT NULL CHECK(lifecycle_at_issue IN ('draft','closed')),
  rule_version TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  payload_sha256 TEXT NOT NULL CHECK(length(payload_sha256)=64)
);
CREATE INDEX idx_evaluations_scope_norm ON evaluations(scope_id,norm_id,created_at);
CREATE INDEX idx_eval_sections ON evaluation_sections(evaluation_id,sort_order);
CREATE INDEX idx_eval_items ON evaluation_items(evaluation_id,sort_order);
CREATE INDEX idx_responses_evaluation ON responses(evaluation_id);
CREATE INDEX idx_evidence_response ON evidence(response_id);
CREATE INDEX idx_reports_evaluation ON issued_reports(evaluation_id);

-- ===== Sesiones y operación =====
CREATE TABLE sessions(
  sid TEXT PRIMARY KEY,
  data_json TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE TABLE operation_events(
  id INTEGER PRIMARY KEY,
  request_id TEXT NOT NULL,
  occurred_at TEXT NOT NULL,
  actor_id INTEGER,
  action TEXT NOT NULL,
  scope_id INTEGER,
  resource_type TEXT NOT NULL,
  resource_id TEXT NOT NULL DEFAULT '',
  outcome TEXT NOT NULL,
  error_code TEXT
);

-- ===== Reglas de integridad =====
-- Debe quedar al menos un administrador activo.
CREATE TRIGGER users_last_admin_update BEFORE UPDATE OF role,active ON users
WHEN OLD.role='admin' AND OLD.active=1 AND (NEW.role<>'admin' OR NEW.active=0)
 AND (SELECT count(*) FROM users WHERE role='admin' AND active=1 AND id<>OLD.id)=0
BEGIN SELECT RAISE(ABORT,'LAST_ADMIN: debe quedar al menos un administrador activo'); END;
CREATE TRIGGER users_last_admin_delete BEFORE DELETE ON users
WHEN OLD.role='admin' AND OLD.active=1 AND (SELECT count(*) FROM users WHERE role='admin' AND active=1 AND id<>OLD.id)=0
BEGIN SELECT RAISE(ABORT,'LAST_ADMIN: debe quedar al menos un administrador activo'); END;

-- Un perfil solo se asocia con normas de su misma familia.
CREATE TRIGGER norm_profiles_family BEFORE INSERT ON norm_profiles
WHEN (SELECT family_id FROM profiles WHERE id=NEW.profile_id)<>(SELECT family_id FROM norms WHERE id=NEW.norm_id)
BEGIN SELECT RAISE(ABORT,'PROFILE_FAMILY: el perfil pertenece a otra familia'); END;
CREATE TRIGGER profiles_family_change BEFORE UPDATE OF family_id ON profiles
WHEN EXISTS(SELECT 1 FROM norm_profiles np JOIN norms n ON n.id=np.norm_id WHERE np.profile_id=OLD.id AND n.family_id<>NEW.family_id)
BEGIN SELECT RAISE(ABORT,'PROFILE_FAMILY: el perfil está asociado a normas de otra familia'); END;

-- La jerarquía de apartados no admite ciclos directos ni padres de otra norma.
CREATE TRIGGER sections_parent_insert BEFORE INSERT ON sections
WHEN NEW.parent_id IS NOT NULL AND (SELECT norm_id FROM sections WHERE id=NEW.parent_id) IS NOT NEW.norm_id
BEGIN SELECT RAISE(ABORT,'SECTION_PARENT: el apartado padre pertenece a otra norma'); END;
CREATE TRIGGER sections_parent_update BEFORE UPDATE OF parent_id,norm_id ON sections
WHEN NEW.parent_id IS NOT NULL AND (NEW.parent_id=OLD.id OR (SELECT norm_id FROM sections WHERE id=NEW.parent_id) IS NOT NEW.norm_id)
BEGIN SELECT RAISE(ABORT,'SECTION_CYCLE: jerarquía circular o de otra norma'); END;
CREATE TRIGGER sections_move_with_children BEFORE UPDATE OF norm_id ON sections
WHEN NEW.norm_id<>OLD.norm_id AND EXISTS(SELECT 1 FROM sections WHERE parent_id=OLD.id)
BEGIN SELECT RAISE(ABORT,'SECTION_PARENT: no se mueve un apartado con hijos a otra norma'); END;

-- Un ítem pertenece a un apartado de su misma norma.
CREATE TRIGGER items_section_insert BEFORE INSERT ON items
WHEN (SELECT norm_id FROM sections WHERE id=NEW.section_id) IS NOT NEW.norm_id
BEGIN SELECT RAISE(ABORT,'SECTION_PARENT: constraint ítem y apartado de normas distintas'); END;
CREATE TRIGGER items_section_update BEFORE UPDATE OF section_id,norm_id ON items
WHEN (SELECT norm_id FROM sections WHERE id=NEW.section_id) IS NOT NEW.norm_id
BEGIN SELECT RAISE(ABORT,'SECTION_PARENT: constraint ítem y apartado de normas distintas'); END;

-- Una evaluación cerrada es inmutable.
CREATE TRIGGER evaluations_closed_update BEFORE UPDATE ON evaluations
WHEN OLD.lifecycle='closed'
BEGIN SELECT RAISE(ABORT,'EVALUATION_CLOSED: la evaluación cerrada no se modifica; crear una corrección'); END;
CREATE TRIGGER evaluations_no_delete BEFORE DELETE ON evaluations
BEGIN SELECT RAISE(ABORT,'HISTORY_IMMUTABLE: las evaluaciones se conservan como historial'); END;
-- El contexto copiado (ámbito, norma, edición, regla) no cambia después de bloquearse.
CREATE TRIGGER evaluations_snapshot_update BEFORE UPDATE OF scope_id,norm_id,parent_evaluation_id,rule_version,scope_snapshot,norm_snapshot,content_verification,evaluator_snapshot,snapshot_locked ON evaluations
WHEN OLD.snapshot_locked=1
BEGIN SELECT RAISE(ABORT,'SNAPSHOT_IMMUTABLE: el contexto copiado de la evaluación no se modifica'); END;

-- El contenido copiado (apartados e ítems) queda bloqueado al crear la evaluación.
CREATE TRIGGER eval_sections_insert BEFORE INSERT ON evaluation_sections
WHEN (SELECT snapshot_locked FROM evaluations WHERE id=NEW.evaluation_id)=1
BEGIN SELECT RAISE(ABORT,'SNAPSHOT_IMMUTABLE: contenido copiado bloqueado'); END;
CREATE TRIGGER eval_sections_update BEFORE UPDATE ON evaluation_sections
WHEN (SELECT snapshot_locked FROM evaluations WHERE id=OLD.evaluation_id)=1
BEGIN SELECT RAISE(ABORT,'SNAPSHOT_IMMUTABLE: contenido copiado bloqueado'); END;
CREATE TRIGGER eval_sections_delete BEFORE DELETE ON evaluation_sections
WHEN (SELECT snapshot_locked FROM evaluations WHERE id=OLD.evaluation_id)=1
BEGIN SELECT RAISE(ABORT,'SNAPSHOT_IMMUTABLE: contenido copiado bloqueado'); END;
CREATE TRIGGER eval_items_insert BEFORE INSERT ON evaluation_items
WHEN (SELECT snapshot_locked FROM evaluations WHERE id=NEW.evaluation_id)=1
BEGIN SELECT RAISE(ABORT,'SNAPSHOT_IMMUTABLE: contenido copiado bloqueado'); END;
CREATE TRIGGER eval_items_update BEFORE UPDATE ON evaluation_items
WHEN (SELECT snapshot_locked FROM evaluations WHERE id=OLD.evaluation_id)=1
BEGIN SELECT RAISE(ABORT,'SNAPSHOT_IMMUTABLE: contenido copiado bloqueado'); END;
CREATE TRIGGER eval_items_delete BEFORE DELETE ON evaluation_items
WHEN (SELECT snapshot_locked FROM evaluations WHERE id=OLD.evaluation_id)=1
BEGIN SELECT RAISE(ABORT,'SNAPSHOT_IMMUTABLE: contenido copiado bloqueado'); END;

-- Respuestas y evidencias de una evaluación cerrada no se modifican.
CREATE TRIGGER responses_closed_insert BEFORE INSERT ON responses
WHEN (SELECT lifecycle FROM evaluations WHERE id=NEW.evaluation_id)='closed'
 OR (SELECT evaluation_id FROM evaluation_items WHERE id=NEW.evaluation_item_id) IS NOT NEW.evaluation_id
BEGIN SELECT RAISE(ABORT,'EVALUATION_CLOSED: evaluación cerrada o ítem de otra evaluación'); END;
CREATE TRIGGER responses_closed_update BEFORE UPDATE ON responses
WHEN (SELECT lifecycle FROM evaluations WHERE id=OLD.evaluation_id)='closed'
BEGIN SELECT RAISE(ABORT,'EVALUATION_CLOSED: la respuesta pertenece a una evaluación cerrada'); END;
CREATE TRIGGER responses_closed_delete BEFORE DELETE ON responses
WHEN (SELECT lifecycle FROM evaluations WHERE id=OLD.evaluation_id)='closed'
BEGIN SELECT RAISE(ABORT,'EVALUATION_CLOSED: la respuesta pertenece a una evaluación cerrada'); END;
CREATE TRIGGER evidence_closed_insert BEFORE INSERT ON evidence
WHEN (SELECT v.lifecycle FROM responses r JOIN evaluations v ON v.id=r.evaluation_id WHERE r.id=NEW.response_id)='closed'
BEGIN SELECT RAISE(ABORT,'EVALUATION_CLOSED: evidencia de una evaluación cerrada'); END;
CREATE TRIGGER evidence_closed_update BEFORE UPDATE ON evidence
WHEN (SELECT v.lifecycle FROM responses r JOIN evaluations v ON v.id=r.evaluation_id WHERE r.id=OLD.response_id)='closed'
BEGIN SELECT RAISE(ABORT,'EVALUATION_CLOSED: evidencia de una evaluación cerrada'); END;
CREATE TRIGGER evidence_closed_delete BEFORE DELETE ON evidence
WHEN (SELECT v.lifecycle FROM responses r JOIN evaluations v ON v.id=r.evaluation_id WHERE r.id=OLD.response_id)='closed'
BEGIN SELECT RAISE(ABORT,'EVALUATION_CLOSED: evidencia de una evaluación cerrada'); END;

-- Los metadatos de archivos y los reportes emitidos son inmutables.
CREATE TRIGGER files_immutable_update BEFORE UPDATE ON files
BEGIN SELECT RAISE(ABORT,'FILE_IMMUTABLE: metadatos de archivo inmutables'); END;
CREATE TRIGGER reports_immutable_update BEFORE UPDATE ON issued_reports
BEGIN SELECT RAISE(ABORT,'REPORT_IMMUTABLE: un reporte emitido no se modifica'); END;
CREATE TRIGGER reports_immutable_delete BEFORE DELETE ON issued_reports
BEGIN SELECT RAISE(ABORT,'REPORT_IMMUTABLE: un reporte emitido no se elimina'); END;
`;

// Aplica las migraciones pendientes dentro de una transacción. Es idempotente.
export function migrate(db){
  const exists=one(db,"SELECT name FROM sqlite_master WHERE type='table' AND name='schema_migrations'");
  const applied=[];
  if(!exists){transaction(db,()=>{db.exec(SCHEMA_1);db.prepare('INSERT INTO schema_migrations(version,applied_at) VALUES(1,?)').run(new Date().toISOString());});applied.push(1);}
  if(!one(db,'SELECT version FROM schema_migrations WHERE version=2'))transaction(db,()=>{
    db.exec(`ALTER TABLE norms ADD COLUMN assessment_mode TEXT NOT NULL DEFAULT 'evaluative' CHECK(assessment_mode IN ('evaluative','reviewable'));
      UPDATE norms SET assessment_mode='reviewable';
      UPDATE norms SET assessment_mode='evaluative' WHERE EXISTS(SELECT 1 FROM sections s WHERE s.norm_id=norms.id AND s.kind IN ('process','activity'));
      CREATE TABLE norm_reviews(id INTEGER PRIMARY KEY,scope_id INTEGER NOT NULL REFERENCES scopes(id),norm_id INTEGER NOT NULL REFERENCES norms(id),reviewer_id INTEGER NOT NULL REFERENCES users(id),created_at TEXT NOT NULL,updated_at TEXT NOT NULL,write_version INTEGER NOT NULL DEFAULT 1 CHECK(write_version>=1),UNIQUE(scope_id,norm_id));
      CREATE TABLE norm_review_items(id INTEGER PRIMARY KEY,review_id INTEGER NOT NULL REFERENCES norm_reviews(id),source_item_id INTEGER NOT NULL REFERENCES items(id),reviewed INTEGER NOT NULL DEFAULT 0 CHECK(reviewed IN (0,1)),reviewed_by INTEGER REFERENCES users(id),reviewed_at TEXT,UNIQUE(review_id,source_item_id),CHECK((reviewed=0 AND reviewed_by IS NULL AND reviewed_at IS NULL) OR (reviewed=1 AND reviewed_by IS NOT NULL AND reviewed_at IS NOT NULL)));
      CREATE INDEX norm_reviews_scope ON norm_reviews(scope_id,norm_id);
      INSERT INTO norm_reviews(scope_id,norm_id,reviewer_id,created_at,updated_at)
        SELECT e.scope_id,e.norm_id,e.evaluator_id,e.created_at,e.updated_at FROM evaluations e JOIN norms n ON n.id=e.norm_id
        WHERE n.assessment_mode='reviewable' AND e.id=(SELECT newest.id FROM evaluations newest WHERE newest.scope_id=e.scope_id AND newest.norm_id=e.norm_id ORDER BY newest.created_at DESC,newest.id DESC LIMIT 1)
          AND EXISTS(SELECT 1 FROM evaluation_items ei JOIN responses r ON r.evaluation_item_id=ei.id WHERE ei.evaluation_id=e.id);
      INSERT INTO norm_review_items(review_id,source_item_id,reviewed,reviewed_by,reviewed_at)
        SELECT nr.id,ei.source_item_id,1,r.updated_by,r.updated_at FROM norm_reviews nr JOIN evaluations e ON e.scope_id=nr.scope_id AND e.norm_id=nr.norm_id
          JOIN evaluation_items ei ON ei.evaluation_id=e.id JOIN responses r ON r.evaluation_item_id=ei.id
        WHERE e.id=(SELECT newest.id FROM evaluations newest WHERE newest.scope_id=nr.scope_id AND newest.norm_id=nr.norm_id ORDER BY newest.created_at DESC,newest.id DESC LIMIT 1);`);
    db.prepare('INSERT INTO schema_migrations(version,applied_at) VALUES(2,?)').run(new Date().toISOString());applied.push(2);
  });
  if(!one(db,'SELECT version FROM schema_migrations WHERE version=3'))transaction(db,()=>{
    db.exec(`ALTER TABLE scopes ADD COLUMN client_name TEXT NOT NULL DEFAULT '';
      ALTER TABLE scopes ADD COLUMN client_contact TEXT NOT NULL DEFAULT '';
      ALTER TABLE scope_memberships ADD COLUMN can_manage INTEGER NOT NULL DEFAULT 0 CHECK(can_manage IN (0,1));
      ALTER TABLE scope_memberships ADD COLUMN can_evaluate INTEGER NOT NULL DEFAULT 0 CHECK(can_evaluate IN (0,1));
      UPDATE scope_memberships SET can_evaluate=1 WHERE user_id IN (SELECT id FROM users WHERE role='evaluator');
      CREATE TABLE scope_member_iso_roles(user_id INTEGER NOT NULL,scope_id INTEGER NOT NULL,role_code TEXT NOT NULL CHECK(role_code IN ('GP','AN','DIS','PR','LT','PRB')),assigned_at TEXT NOT NULL,assigned_by INTEGER REFERENCES users(id),PRIMARY KEY(user_id,scope_id,role_code),FOREIGN KEY(user_id,scope_id) REFERENCES scope_memberships(user_id,scope_id) ON DELETE CASCADE);
      CREATE INDEX scope_iso_roles_scope ON scope_member_iso_roles(scope_id,role_code,user_id);
      CREATE INDEX memberships_permissions ON scope_memberships(scope_id,can_manage,can_evaluate);`);
    db.prepare('INSERT INTO schema_migrations(version,applied_at) VALUES(3,?)').run(new Date().toISOString());applied.push(3);
  });
  if(!one(db,'SELECT version FROM schema_migrations WHERE version=4'))transaction(db,()=>{
    db.exec(`UPDATE norms SET assessment_mode='evaluative' WHERE code IN ('5-1-1','5-1-3','5-1-4')
      AND family_id IN (SELECT id FROM families WHERE code='ISO29110');`);
    db.prepare('INSERT INTO schema_migrations(version,applied_at) VALUES(4,?)').run(new Date().toISOString());applied.push(4);
  });
  return {applied};
}
