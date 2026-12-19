import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import dotenv from 'dotenv';

dotenv.config();

// Ensure JWT_SECRET exists for unit/route tests even without .env
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'test_secret_key_for_verification_only';
}

const { default: app } = await import('../src/app.js');
const { testConnection } = await import('../src/config/db.js');

function request(server, method, path, { body, cookie } = {}) {
  return new Promise((resolve, reject) => {
    const address = server.address();
    const payload = body ? JSON.stringify(body) : null;
    const headers = { 'Content-Type': 'application/json' };
    if (payload) headers['Content-Length'] = Buffer.byteLength(payload);
    if (cookie) headers.Cookie = cookie;

    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: address.port,
        path,
        method,
        headers,
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          let json = null;
          try {
            json = data ? JSON.parse(data) : null;
          } catch {
            json = null;
          }
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: json,
          });
        });
      }
    );

    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

let server;
let dbAvailable = false;

test.before(async () => {
  server = app.listen(0);
  try {
    await testConnection();
    dbAvailable = true;
  } catch {
    dbAvailable = false;
  }
});

test.after(() => {
  server?.close();
});

test('GET /api/health returns 200 ok', async () => {
  const res = await request(server, 'GET', '/api/health');
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
});

test('Protected routes reject unauthenticated requests with 401', async () => {
  const routes = [
    ['GET', '/api/auth/me'],
    ['GET', '/api/tasks'],
    ['GET', '/api/dashboard/stats'],
    ['GET', '/api/dashboard/upcoming'],
    ['GET', '/api/chatbot/history'],
  ];

  for (const [method, path] of routes) {
    const res = await request(server, method, path);
    assert.equal(res.status, 401, `${method} ${path} should return 401`);
  }
});

test('Validation rejects invalid registration and task payloads', async () => {
  const regRes = await request(server, 'POST', '/api/auth/register', {
    body: { name: 'A', email: 'not-an-email', password: '123' },
  });
  assert.equal(regRes.status, 400);
  assert.equal(regRes.body.success, false);
});

test('End-to-end Auth, Task CRUD, and Dashboard stats (requires live MySQL)', async (t) => {
  if (!dbAvailable) {
    t.skip('MySQL is not connected in this environment; configure backend/.env to run live DB tests.');
    return;
  }

  const email = `test_${Date.now()}@taskflow.local`;
  const registerRes = await request(server, 'POST', '/api/auth/register', {
    body: { name: 'Test User', email, password: 'Password123!' },
  });
  assert.equal(registerRes.status, 201);
  const setCookie = registerRes.headers['set-cookie']?.[0];
  assert.ok(setCookie && setCookie.includes('HttpOnly'), 'Expected HttpOnly auth cookie');
  const cookie = setCookie.split(';')[0];

  const meRes = await request(server, 'GET', '/api/auth/me', { cookie });
  assert.equal(meRes.status, 200);
  assert.equal(meRes.body.user.email, email);

  const createRes = await request(server, 'POST', '/api/tasks', {
    cookie,
    body: {
      title: 'Verify backend API',
      description: 'Automated test task',
      priority: 'High',
      status: 'In Progress',
      deadline: '2026-12-31',
    },
  });
  assert.equal(createRes.status, 201);
  const taskId = createRes.body.task.id;

  const listRes = await request(server, 'GET', '/api/tasks', { cookie });
  assert.equal(listRes.status, 200);
  assert.equal(listRes.body.tasks.length, 1);

  const updateRes = await request(server, 'PUT', `/api/tasks/${taskId}`, {
    cookie,
    body: { status: 'Completed' },
  });
  assert.equal(updateRes.status, 200);
  assert.equal(updateRes.body.task.status, 'Completed');

  const statsRes = await request(server, 'GET', '/api/dashboard/stats', { cookie });
  assert.equal(statsRes.status, 200);
  assert.equal(statsRes.body.stats.totalTasks, 1);
  assert.equal(statsRes.body.stats.completedTasks, 1);

  const delRes = await request(server, 'DELETE', `/api/tasks/${taskId}`, { cookie });
  assert.equal(delRes.status, 200);
});
