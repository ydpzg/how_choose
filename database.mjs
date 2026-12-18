import { AsyncLocalStorage } from 'node:async_hooks';
import { DatabaseSync } from 'node:sqlite';
import pg from 'pg';

const schema = `
CREATE TABLE IF NOT EXISTS polls (
  id TEXT PRIMARY KEY, owner TEXT, idem TEXT, token TEXT, question TEXT, source TEXT,
  created INTEGER, expires INTEGER, final TEXT, closed INTEGER, removed INTEGER,
  removal TEXT, author_name TEXT NOT NULL DEFAULT '', public_listing INTEGER NOT NULL DEFAULT 0, account_id TEXT,
  UNIQUE(owner, idem)
);
CREATE TABLE IF NOT EXISTS images (
  id TEXT PRIMARY KEY, owner TEXT, created INTEGER, poll TEXT REFERENCES polls(id) ON DELETE CASCADE,
  position INTEGER, label TEXT, data BLOB
);
CREATE INDEX IF NOT EXISTS images_poll ON images(poll);
CREATE TABLE IF NOT EXISTS shares (
  id TEXT PRIMARY KEY, poll TEXT REFERENCES polls(id) ON DELETE CASCADE, channel TEXT,
  created INTEGER, revoked INTEGER
);
CREATE INDEX IF NOT EXISTS shares_poll ON shares(poll);
CREATE TABLE IF NOT EXISTS votes (
  id TEXT PRIMARY KEY, poll TEXT REFERENCES polls(id) ON DELETE CASCADE, person TEXT,
  choice TEXT, reason TEXT, share TEXT, environment TEXT, created INTEGER, author_name TEXT NOT NULL DEFAULT '', account_id TEXT, UNIQUE(poll, person)
);
CREATE TABLE IF NOT EXISTS reason_reactions (
  vote TEXT REFERENCES votes(id) ON DELETE CASCADE, person TEXT, value INTEGER NOT NULL,
  created INTEGER, PRIMARY KEY(vote, person)
);
CREATE INDEX IF NOT EXISTS reason_reactions_vote ON reason_reactions(vote, value);
CREATE TABLE IF NOT EXISTS poll_reactions (
  poll TEXT REFERENCES polls(id) ON DELETE CASCADE, person TEXT NOT NULL,
  value INTEGER NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(poll, person)
);
CREATE INDEX IF NOT EXISTS poll_reactions_poll ON poll_reactions(poll, value);
CREATE TABLE IF NOT EXISTS question_feedback (
  id TEXT PRIMARY KEY, poll TEXT REFERENCES polls(id) ON DELETE CASCADE, person TEXT NOT NULL,
  message TEXT NOT NULL, author_name TEXT NOT NULL DEFAULT '', created INTEGER NOT NULL,
  UNIQUE(poll, person)
);
CREATE INDEX IF NOT EXISTS question_feedback_poll ON question_feedback(poll, created);
CREATE TABLE IF NOT EXISTS question_feedback_reactions (
  feedback TEXT REFERENCES question_feedback(id) ON DELETE CASCADE, person TEXT NOT NULL,
  value INTEGER NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(feedback, person)
);
CREATE INDEX IF NOT EXISTS question_feedback_reactions_feedback ON question_feedback_reactions(feedback, value);
CREATE TABLE IF NOT EXISTS events (
  poll TEXT REFERENCES polls(id) ON DELETE CASCADE, person TEXT, kind TEXT, share TEXT,
  environment TEXT, created INTEGER, PRIMARY KEY(poll, person, kind, share, environment)
);
CREATE TABLE IF NOT EXISTS reports (
  id TEXT PRIMARY KEY, poll TEXT REFERENCES polls(id) ON DELETE CASCADE, reason TEXT,
  created INTEGER, handled INTEGER
);
CREATE TABLE IF NOT EXISTS analyses (
  poll TEXT REFERENCES polls(id) ON DELETE CASCADE, kind TEXT, version TEXT, result TEXT,
  PRIMARY KEY(poll, kind)
);
CREATE TABLE IF NOT EXISTS account_login_attempts (
  digest TEXT PRIMARY KEY, email_digest TEXT NOT NULL, return_path TEXT NOT NULL, expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS account_login_attempts_expiry ON account_login_attempts(expires);
CREATE TABLE IF NOT EXISTS account_sessions (
  digest TEXT PRIMARY KEY, account_id TEXT NOT NULL, email TEXT NOT NULL, expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS account_sessions_expiry ON account_sessions(expires);
CREATE TABLE IF NOT EXISTS limits (key TEXT, "window" INTEGER, count INTEGER, PRIMARY KEY(key, "window"));
`;

export async function openDatabase(file, connectionString) {
  const transaction = new AsyncLocalStorage();
  if (!connectionString) {
    const db = new DatabaseSync(file);
    db.exec('PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;');
    db.exec(schema);
    const pollColumns = db.prepare('PRAGMA table_info(polls)').all();
    if (!pollColumns.some(column => column.name === 'author_name')) {
      db.exec("ALTER TABLE polls ADD COLUMN author_name TEXT NOT NULL DEFAULT ''");
    }
    if (!pollColumns.some(column => column.name === 'public_listing')) {
      db.exec('ALTER TABLE polls ADD COLUMN public_listing INTEGER NOT NULL DEFAULT 0');
    }
    if (!pollColumns.some(column => column.name === 'account_id')) {
      db.exec('ALTER TABLE polls ADD COLUMN account_id TEXT');
    }
    const voteColumns = db.prepare('PRAGMA table_info(votes)').all();
    if (!voteColumns.some(column => column.name === 'author_name')) {
      db.exec("ALTER TABLE votes ADD COLUMN author_name TEXT NOT NULL DEFAULT ''");
    }
    if (!voteColumns.some(column => column.name === 'account_id')) {
      db.exec('ALTER TABLE votes ADD COLUMN account_id TEXT');
    }
    db.exec('CREATE INDEX IF NOT EXISTS polls_account ON polls(account_id, created) WHERE account_id IS NOT NULL');
    db.exec('CREATE INDEX IF NOT EXISTS polls_owner ON polls(owner, created)');
    db.exec('CREATE INDEX IF NOT EXISTS polls_public ON polls(created, id) WHERE public_listing = 1');
    db.exec('CREATE INDEX IF NOT EXISTS votes_account ON votes(account_id, created) WHERE account_id IS NOT NULL');
    db.exec('CREATE INDEX IF NOT EXISTS votes_person ON votes(person, created)');
    let queue = Promise.resolve();
    function serialize(operation) {
      const result = queue.then(operation);
      queue = result.catch(() => {});
      return result;
    }
    function query(method, sql, args) {
      const execute = () => db.prepare(sql)[method](...args);
      return transaction.getStore() ? execute() : serialize(execute);
    }
    return {
      get: (sql, ...args) => query('get', sql, args),
      all: (sql, ...args) => query('all', sql, args),
      run: (sql, ...args) => query('run', sql, args),
      atomic: operation => serialize(async () => {
        db.exec('BEGIN IMMEDIATE');
        try {
          const result = await transaction.run(true, operation);
          db.exec('COMMIT');
          return result;
        } catch (error) {
          db.exec('ROLLBACK');
          throw error;
        }
      })
    };
  }

  pg.types.setTypeParser(20, Number);
  const pool = new pg.Pool({ connectionString, max: 4, idleTimeoutMillis: 5000, connectionTimeoutMillis: 5000, allowExitOnIdle: true });
  pool.on('error', () => console.error('idle database connection lost'));
  async function atomic(operation) {
    const connection = await pool.connect();
    try {
      await connection.query('BEGIN');
      // Keep the same write serialization as SQLite across function instances.
      await connection.query('SELECT pg_advisory_xact_lock(740031921)');
      const result = await transaction.run(connection, operation);
      await connection.query('COMMIT');
      return result;
    } catch (error) {
      await connection.query('ROLLBACK').catch(() => {});
      throw error;
    } finally {
      connection.release();
    }
  }
  await atomic(async () => {
    const client = transaction.getStore();
    await client.query(schema.replace(/\bINTEGER\b/g, 'BIGINT').replace(/\bBLOB\b/g, 'BYTEA'));
    await client.query("ALTER TABLE polls ADD COLUMN IF NOT EXISTS author_name TEXT NOT NULL DEFAULT ''");
    await client.query('ALTER TABLE polls ADD COLUMN IF NOT EXISTS public_listing BIGINT NOT NULL DEFAULT 0');
    await client.query('ALTER TABLE polls ADD COLUMN IF NOT EXISTS account_id TEXT');
    await client.query("ALTER TABLE votes ADD COLUMN IF NOT EXISTS author_name TEXT NOT NULL DEFAULT ''");
    await client.query('ALTER TABLE votes ADD COLUMN IF NOT EXISTS account_id TEXT');
    await client.query('CREATE INDEX IF NOT EXISTS polls_account ON polls(account_id, created) WHERE account_id IS NOT NULL');
    await client.query('CREATE INDEX IF NOT EXISTS polls_owner ON polls(owner, created)');
    await client.query('CREATE INDEX IF NOT EXISTS polls_public ON polls(created, id) WHERE public_listing = 1');
    await client.query('CREATE INDEX IF NOT EXISTS votes_account ON votes(account_id, created) WHERE account_id IS NOT NULL');
    await client.query('CREATE INDEX IF NOT EXISTS votes_person ON votes(person, created)');
    for (const table of ['polls', 'images', 'shares', 'votes', 'events', 'reports', 'analyses', 'limits', 'account_sessions', 'account_login_attempts', 'poll_reactions', 'question_feedback', 'question_feedback_reactions']) {
      await client.query('ALTER TABLE ' + table + ' ENABLE ROW LEVEL SECURITY');
    }
  });
  function query(sql, args) {
    let parameter = 0;
    const statement = sql.replace(/\?/g, () => '$' + ++parameter);
    return (transaction.getStore() || pool).query(statement, args);
  }
  return {
    get: async (sql, ...args) => (await query(sql, args)).rows[0],
    all: async (sql, ...args) => (await query(sql, args)).rows,
    run: (sql, ...args) => query(sql, args),
    atomic
  };
}
