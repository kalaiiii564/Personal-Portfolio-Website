const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT_DIR = path.resolve(__dirname);
const DATA_DIR = path.join(ROOT_DIR, 'data');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

const MAX_BODY_BYTES = 32 * 1024;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Sends a JSON HTTP response with consistent headers.
 */
function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(body);
}

/**
 * Reads and parses a JSON request body up to MAX_BODY_BYTES.
 */
async function readJsonBody(req) {
  const chunks = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    totalBytes += chunk.length;
    if (totalBytes > MAX_BODY_BYTES) {
      const error = new Error('Payload too large.');
      error.statusCode = 413;
      throw error;
    }
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) {
    const error = new Error('Request body is required.');
    error.statusCode = 400;
    throw error;
  }

  try {
    return JSON.parse(raw);
  } catch {
    const error = new Error('Malformed JSON payload.');
    error.statusCode = 400;
    throw error;
  }
}

/**
 * Ensures a JSON array file exists on disk and returns its parsed contents.
 */
async function readJsonArray(filePath) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === 'ENOENT') {
      return [];
    }
    throw err;
  }
}

/**
 * Validates and normalizes contact form input.
 */
function validateContactPayload(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid submission payload.' };
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 80) {
    return { error: 'Name must be between 2 and 80 characters.' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 120) {
    return { error: 'Please provide a valid email address.' };
  }
  if (subject.length < 3 || subject.length > 120) {
    return { error: 'Subject must be between 3 and 120 characters.' };
  }
  if (message.length < 10 || message.length > 2000) {
    return { error: 'Message must be between 10 and 2000 characters.' };
  }

  return {
    data: {
      id: crypto.randomUUID(),
      name,
      email,
      subject,
      message,
      receivedAt: new Date().toISOString(),
    },
  };
}

/**
 * Handles REST API routes under /api/*.
 */
async function handleApiRequest(req, res, pathname) {
  if (req.method === 'GET' && pathname === '/api/health') {
    const messages = await readJsonArray(MESSAGES_FILE);
    const projects = await readJsonArray(PROJECTS_FILE);
    return sendJson(res, 200, {
      status: 'ok',
      mode: 'fullstack',
      projectsCount: projects.length,
      inquiriesCount: messages.length,
      timestamp: new Date().toISOString(),
    });
  }

  if (req.method === 'GET' && pathname === '/api/projects') {
    const projects = await readJsonArray(PROJECTS_FILE);
    return sendJson(res, 200, { projects });
  }

  if (req.method === 'POST' && pathname === '/api/contact') {
    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      return sendJson(res, err.statusCode || 400, { error: err.message });
    }

    const validation = validateContactPayload(body);
    if (validation.error) {
      return sendJson(res, 400, { error: validation.error });
    }

    await fs.mkdir(DATA_DIR, { recursive: true });
    const existing = await readJsonArray(MESSAGES_FILE);
    existing.push(validation.data);
    await fs.writeFile(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf8');

    return sendJson(res, 201, {
      ok: true,
      message: 'Inquiry received and saved on server.',
      inquiry: {
        id: validation.data.id,
        receivedAt: validation.data.receivedAt,
      },
    });
  }

  return sendJson(res, 404, { error: 'API endpoint not found.' });
}

/**
 * Serves static frontend assets with strict directory containment.
 */
async function handleStaticRequest(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Method Not Allowed');
  }

  const relativePath = pathname === '/' ? 'index.html' : decodeURIComponent(pathname).replace(/^\/+/, '');
  const resolvedPath = path.resolve(ROOT_DIR, relativePath);

  // Prevent path traversal and block direct access to server source or private message logs.
  const isInsideRoot = resolvedPath === ROOT_DIR || resolvedPath.startsWith(ROOT_DIR + path.sep);
  const blockedFiles = new Set([
    path.join(ROOT_DIR, 'server.js'),
    path.join(ROOT_DIR, 'package.json'),
    MESSAGES_FILE,
  ]);

  if (!isInsideRoot || blockedFiles.has(resolvedPath)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Forbidden');
  }

  try {
    const stat = await fs.stat(resolvedPath);
    if (!stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not Found');
    }

    const ext = path.extname(resolvedPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const content = await fs.readFile(resolvedPath);

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': content.length,
      'X-Content-Type-Options': 'nosniff',
    });
    return res.end(req.method === 'HEAD' ? undefined : content);
  } catch (err) {
    if (err.code === 'ENOENT') {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not Found');
    }
    throw err;
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    if (url.pathname.startsWith('/api/')) {
      await handleApiRequest(req, res, url.pathname);
    } else {
      await handleStaticRequest(req, res, url.pathname);
    }
  } catch (err) {
    console.error('[server error]', err);
    if (!res.headersSent) {
      sendJson(res, 500, { error: 'Internal server error.' });
    } else {
      res.end();
    }
  }
});

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`Full-Stack Portfolio running at http://${HOST}:${PORT}`);
  });
}

module.exports = { server, validateContactPayload };
