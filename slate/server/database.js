import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { hashPassword, identity, passwordError } from './security.js';

export async function openDatabase(path, adminEmail, adminPassword) {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
  const db = new Database(path);
  try {
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
    db.pragma('busy_timeout = 5000');
    db.exec(`
      CREATE TABLE IF NOT EXISTS schema_version(version INTEGER PRIMARY KEY);
      INSERT OR IGNORE INTO schema_version VALUES(1);
      CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE COLLATE NOCASE,
        password_hash TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('admin','member')),
        active INTEGER NOT NULL DEFAULT 1 CHECK(active IN (0,1)),
        must_change INTEGER NOT NULL DEFAULT 0 CHECK(must_change IN (0,1)),
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE UNIQUE INDEX IF NOT EXISTS only_one_admin ON users(role) WHERE role='admin';
      CREATE TABLE IF NOT EXISTS settings(
        id INTEGER PRIMARY KEY CHECK(id=1), registration_enabled INTEGER NOT NULL CHECK(registration_enabled IN (0,1))
      );
      INSERT OR IGNORE INTO settings VALUES(1,0);
      CREATE TABLE IF NOT EXISTS sessions(
        token_hash TEXT PRIMARY KEY, user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        csrf TEXT NOT NULL, expires_at INTEGER NOT NULL
      );
      CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
      CREATE TABLE IF NOT EXISTS attempts(bucket TEXT NOT NULL, at INTEGER NOT NULL);
      CREATE INDEX IF NOT EXISTS attempts_lookup ON attempts(bucket,at);
      CREATE TABLE IF NOT EXISTS projects(
        id INTEGER PRIMARY KEY, name TEXT NOT NULL, description TEXT NOT NULL DEFAULT '',
        objective TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'Planning'
          CHECK(status IN ('Planning','Active','On hold','Completed','Archived')),
        due_date TEXT, created_by INTEGER NOT NULL REFERENCES users(id),
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, version INTEGER NOT NULL DEFAULT 1
      );
      CREATE TABLE IF NOT EXISTS audit(
        id INTEGER PRIMARY KEY, actor_id INTEGER REFERENCES users(id), event TEXT NOT NULL,
        detail TEXT NOT NULL, project_id INTEGER, at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      CREATE INDEX IF NOT EXISTS audit_project ON audit(project_id,id);
      CREATE TABLE IF NOT EXISTS discovery(
        project_id INTEGER PRIMARY KEY REFERENCES projects(id) ON DELETE CASCADE,
        data TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 1,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_by INTEGER REFERENCES users(id)
      );
      INSERT OR IGNORE INTO schema_version VALUES(2);
      CREATE TABLE IF NOT EXISTS agent_sessions(
        id TEXT PRIMARY KEY,
        project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
        user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        purpose TEXT NOT NULL, field TEXT NOT NULL, context TEXT NOT NULL,
        memory TEXT NOT NULL DEFAULT '', suggestion TEXT NOT NULL DEFAULT '',
        version INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(project_id,user_id,purpose,field)
      );
      CREATE TABLE IF NOT EXISTS agent_turns(
        id INTEGER PRIMARY KEY, session_id TEXT NOT NULL REFERENCES agent_sessions(id) ON DELETE CASCADE,
        request_id TEXT NOT NULL, action TEXT NOT NULL, input TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'pending', response TEXT, provider TEXT,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(session_id,request_id)
      );
      CREATE TABLE IF NOT EXISTS agent_applications(
        id INTEGER PRIMARY KEY, session_id TEXT NOT NULL REFERENCES agent_sessions(id) ON DELETE CASCADE,
        turn_id INTEGER NOT NULL REFERENCES agent_turns(id) ON DELETE CASCADE,
        value TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
      INSERT OR IGNORE INTO schema_version VALUES(3);
    `);
    // Additive migration: existing conversations remain available.
    if (!db.prepare('PRAGMA table_info(agent_turns)').all().some(c => c.name === 'observation')) {
      db.exec('ALTER TABLE agent_turns ADD COLUMN observation TEXT');
    }
    db.exec('INSERT OR IGNORE INTO schema_version VALUES(4)');
    if (!db.prepare('PRAGMA table_info(agent_turns)').all().some(c => c.name === 'activity')) {
      db.exec("ALTER TABLE agent_turns ADD COLUMN activity TEXT NOT NULL DEFAULT '[]'");
    }
    db.exec('INSERT OR IGNORE INTO schema_version VALUES(5)');
    if (!db.prepare("SELECT id FROM users WHERE role='admin'").get()) {
      if (!adminEmail || !adminPassword) throw new Error('First run requires SLATE_ADMIN_EMAIL and SLATE_ADMIN_PASSWORD (12–128 characters). No default credentials are provided.');
      const { email } = identity('Workspace administrator', adminEmail);
      if (passwordError(adminPassword)) throw new Error(passwordError(adminPassword));
      const hash = await hashPassword(adminPassword);
      db.transaction(() => {
        if (!db.prepare("SELECT id FROM users WHERE role='admin'").get()) {
          db.prepare("INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,'admin')")
            .run('Workspace administrator', email, hash);
        }
      }).immediate();
    }
    return db;
  } catch (error) { db.close(); throw error; }
}

export const publicUser = user => ({ id: user.id, name: user.name, email: user.email,
  role: user.role, active: !!user.active, mustChangePassword: !!user.must_change, createdAt: user.created_at });

export function audit(db, actor, event, detail, projectId = null) {
  db.prepare('INSERT INTO audit(actor_id,event,detail,project_id) VALUES(?,?,?,?)')
    .run(actor ?? null, event, detail, projectId);
}