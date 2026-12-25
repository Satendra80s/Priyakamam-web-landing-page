import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');
const dbPath = path.join(dataDir, 'masterclass.db');
const schemaPath = path.join(__dirname, 'schema.sql');
const PORT = Number(process.env.API_PORT || 3001);

fs.mkdirSync(dataDir, { recursive: true });

const db = new DatabaseSync(dbPath);
db.exec('PRAGMA journal_mode = WAL;');
db.exec('PRAGMA foreign_keys = ON;');
db.exec(fs.readFileSync(schemaPath, 'utf8'));

// Seed two sample clients only when the clients table is completely empty
const clientCountRow = db.prepare('SELECT COUNT(*) AS count FROM clients').get();
if (Number(clientCountRow.count) === 0) {
  const seedStmt = db.prepare(`
    INSERT INTO clients (
      id, full_name, email, phone, program_tier, current_role,
      experience_level, goals, notes, status, payment_status,
      amount_quoted, currency, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const now = new Date().toISOString();
  seedStmt.run(
    'cli-seed-1',
    'Siddharth Verma',
    'siddharth.v@example.com',
    '+91 98111 22334',
    'Gold — The Ecosystem Engine ($997–$1,997)',
    'Founder · B2B SaaS',
    'Momentum Stage',
    'Reserve free masterclass & explore Gold — The Ecosystem Engine.',
    'Interested in co-selling CRM setup.',
    'enrolled',
    'paid',
    997,
    'USD',
    '2026-12-14T10:20:00.000Z',
    now
  );
  seedStmt.run(
    'cli-seed-2',
    'Neha Rao',
    'neha.rao@example.com',
    '+91 99002 44556',
    'Free 90-Min Live Masterclass',
    'Agency Partner',
    'Foundation Stage',
    'Build a repeatable partner mapping system over the next 90 days.',
    'Follow up with workbook download link.',
    'contacted',
    'pending',
    0,
    'USD',
    '2026-12-17T15:45:00.000Z',
    now
  );
}

function mapClientRow(r) {
  return {
    id: r.id,
    fullName: r.full_name,
    email: r.email,
    phone: r.phone,
    programTier: r.program_tier || 'Free 90-Min Live Masterclass',
    currentRole: r.current_role || '',
    experienceLevel: r.experience_level || 'Foundation Stage',
    goals: r.goals || '',
    notes: r.notes || '',
    status: r.status,
    paymentStatus: r.payment_status,
    amountQuoted: Number(r.amount_quoted || 0),
    currency: r.currency || 'USD',
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  };
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 10 * 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function replaceCollection(tableName, items) {
  const allowed = ['learning_topics', 'curriculum_modules', 'projects', 'testimonials', 'faqs'];
  if (!allowed.includes(tableName)) throw new Error('Invalid table');
  db.exec('BEGIN TRANSACTION;');
  try {
    db.exec(`DELETE FROM ${tableName};`);
    const stmt = db.prepare(`INSERT INTO ${tableName} (id, sort_order, data) VALUES (?, ?, ?)`);
    items.forEach((item, index) => {
      stmt.run(String(item.id || `${tableName}-${index + 1}`), index, JSON.stringify(item));
    });
    db.exec('COMMIT;');
  } catch (err) {
    db.exec('ROLLBACK;');
    throw err;
  }
}

function readCollection(tableName) {
  const rows = db.prepare(`SELECT data FROM ${tableName} ORDER BY sort_order ASC`).all();
  return rows.map((r) => JSON.parse(r.data));
}

function generateClientId() {
  return `cli-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

const server = http.createServer(async (req, res) => {
  try {
    const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
    const pathname = reqUrl.pathname;
    const method = req.method || 'GET';

    if (method === 'OPTIONS') {
      res.writeHead(204, {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      });
      return res.end();
    }

    // Health check
    if (pathname === '/api/health' && method === 'GET') {
      const count = db.prepare('SELECT COUNT(*) AS count FROM clients').get().count;
      return sendJson(res, 200, {
        ok: true,
        engine: 'sqlite',
        databasePath: 'data/masterclass.db',
        clientCount: Number(count),
      });
    }

    // GET /api/clients
    if (pathname === '/api/clients' && method === 'GET') {
      const search = (reqUrl.searchParams.get('search') || '').trim().toLowerCase();
      const status = (reqUrl.searchParams.get('status') || '').trim();
      let sql = 'SELECT * FROM clients WHERE 1=1';
      const params = [];

      if (status && status !== 'all') {
        sql += ' AND status = ?';
        params.push(status);
      }
      if (search) {
        sql +=
          ' AND (LOWER(full_name) LIKE ? OR LOWER(email) LIKE ? OR LOWER(phone) LIKE ? OR LOWER(program_tier) LIKE ? OR LOWER(current_role) LIKE ?)';
        const like = `%${search}%`;
        params.push(like, like, like, like, like);
      }
      sql += ' ORDER BY created_at DESC';
      const rows = db.prepare(sql).all(...params);
      return sendJson(res, 200, { clients: rows.map(mapClientRow) });
    }

    // POST /api/clients
    if (pathname === '/api/clients' && method === 'POST') {
      const body = await readJsonBody(req);
      const fullName = String(body.fullName || '').trim();
      const email = String(body.email || '').trim();
      const phone = String(body.phone || '').trim();

      if (!fullName || !email || !phone) {
        return sendJson(res, 400, { error: 'Full name, email, and phone are required.' });
      }

      const id = String(body.id || generateClientId());
      const now = new Date().toISOString();
      const validStatuses = ['pending', 'contacted', 'enrolled', 'cancelled'];
      const validPayments = ['awaiting_gateway', 'pending', 'paid', 'refunded'];
      const status = validStatuses.includes(body.status) ? body.status : 'pending';
      const paymentStatus = validPayments.includes(body.paymentStatus) ? body.paymentStatus : 'awaiting_gateway';

      db.prepare(`
        INSERT INTO clients (
          id, full_name, email, phone, program_tier, current_role,
          experience_level, goals, notes, status, payment_status,
          amount_quoted, currency, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        fullName,
        email,
        phone,
        String(body.programTier || 'Free 90-Min Live Masterclass').trim(),
        String(body.currentRole || '').trim(),
        String(body.experienceLevel || 'Foundation Stage').trim(),
        String(body.goals || '').trim(),
        String(body.notes || '').trim(),
        status,
        paymentStatus,
        Number(body.amountQuoted || 0),
        String(body.currency || 'USD'),
        now,
        now
      );

      const saved = db.prepare('SELECT * FROM clients WHERE id = ?').get(id);
      return sendJson(res, 201, { client: mapClientRow(saved) });
    }

    // PATCH /api/clients/:id & DELETE /api/clients/:id
    const clientMatch = pathname.match(/^\/api\/clients\/([^/]+)$/);
    if (clientMatch) {
      const id = decodeURIComponent(clientMatch[1]);
      if (method === 'PATCH') {
        const existing = db.prepare('SELECT * FROM clients WHERE id = ?').get(id);
        if (!existing) return sendJson(res, 404, { error: 'Client not found.' });

        const body = await readJsonBody(req);
        const nextStatus = body.status ?? existing.status;
        const nextPayment = body.paymentStatus ?? existing.payment_status;
        const now = new Date().toISOString();

        db.prepare(`
          UPDATE clients
          SET full_name = ?, email = ?, phone = ?, program_tier = ?,
              current_role = ?, experience_level = ?, goals = ?, notes = ?,
              status = ?, payment_status = ?, amount_quoted = ?, currency = ?,
              updated_at = ?
          WHERE id = ?
        `).run(
          body.fullName !== undefined ? String(body.fullName).trim() : existing.full_name,
          body.email !== undefined ? String(body.email).trim() : existing.email,
          body.phone !== undefined ? String(body.phone).trim() : existing.phone,
          body.programTier !== undefined ? String(body.programTier).trim() : existing.program_tier,
          body.currentRole !== undefined ? String(body.currentRole).trim() : existing.current_role,
          body.experienceLevel !== undefined ? String(body.experienceLevel).trim() : existing.experience_level,
          body.goals !== undefined ? String(body.goals).trim() : existing.goals,
          body.notes !== undefined ? String(body.notes).trim() : existing.notes,
          nextStatus,
          nextPayment,
          body.amountQuoted !== undefined ? Number(body.amountQuoted) : existing.amount_quoted,
          body.currency !== undefined ? String(body.currency) : existing.currency,
          now,
          id
        );

        const updated = db.prepare('SELECT * FROM clients WHERE id = ?').get(id);
        return sendJson(res, 200, { client: mapClientRow(updated) });
      }

      if (method === 'DELETE') {
        const info = db.prepare('DELETE FROM clients WHERE id = ?').run(id);
        if (info.changes === 0) return sendJson(res, 404, { error: 'Client not found.' });
        return sendJson(res, 200, { ok: true, id });
      }
    }

    // GET /api/site-data
    if (pathname === '/api/site-data' && method === 'GET') {
      const settingsRow = db.prepare('SELECT data FROM site_settings WHERE id = 1').get();
      const clients = db.prepare('SELECT * FROM clients ORDER BY created_at DESC').all().map(mapClientRow);

      return sendJson(res, 200, {
        hasStoredSettings: Boolean(settingsRow),
        settings: settingsRow ? JSON.parse(settingsRow.data) : null,
        learningTopics: readCollection('learning_topics'),
        curriculum: readCollection('curriculum_modules'),
        projects: readCollection('projects'),
        testimonials: readCollection('testimonials'),
        faqs: readCollection('faqs'),
        clients,
      });
    }

    // PUT /api/site-data/settings
    if (pathname === '/api/site-data/settings' && method === 'PUT') {
      const body = await readJsonBody(req);
      const settings = body.settings ?? body;
      const now = new Date().toISOString();
      db.prepare(`
        INSERT INTO site_settings (id, data, updated_at)
        VALUES (1, ?, ?)
        ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at
      `).run(JSON.stringify(settings), now);
      return sendJson(res, 200, { ok: true, updatedAt: now });
    }

    // PUT /api/site-data/:collection
    const collMap = {
      topics: 'learning_topics',
      curriculum: 'curriculum_modules',
      projects: 'projects',
      testimonials: 'testimonials',
      faqs: 'faqs',
    };
    const collMatch = pathname.match(/^\/api\/site-data\/(topics|curriculum|projects|testimonials|faqs)$/);
    if (collMatch && method === 'PUT') {
      const table = collMap[collMatch[1]];
      const body = await readJsonBody(req);
      const items = Array.isArray(body.items) ? body.items : Array.isArray(body) ? body : [];
      replaceCollection(table, items);
      return sendJson(res, 200, { ok: true, count: items.length });
    }

    // PUT /api/site-data (full save)
    if (pathname === '/api/site-data' && method === 'PUT') {
      const body = await readJsonBody(req);
      const now = new Date().toISOString();
      if (body.settings) {
        db.prepare(`
          INSERT INTO site_settings (id, data, updated_at)
          VALUES (1, ?, ?)
          ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at
        `).run(JSON.stringify(body.settings), now);
      }
      if (Array.isArray(body.learningTopics)) replaceCollection('learning_topics', body.learningTopics);
      if (Array.isArray(body.curriculum)) replaceCollection('curriculum_modules', body.curriculum);
      if (Array.isArray(body.projects)) replaceCollection('projects', body.projects);
      if (Array.isArray(body.testimonials)) replaceCollection('testimonials', body.testimonials);
      if (Array.isArray(body.faqs)) replaceCollection('faqs', body.faqs);
      return sendJson(res, 200, { ok: true, updatedAt: now });
    }

    return sendJson(res, 404, { error: 'API route not found' });
  } catch (err) {
    console.error('[API Error]', err);
    return sendJson(res, 500, { error: err instanceof Error ? err.message : 'Internal server error' });
  }
});

server.listen(PORT, () => {
  console.log(`SQLite API server running at http://localhost:${PORT}`);
  console.log(`Database file: ${dbPath}`);
});
