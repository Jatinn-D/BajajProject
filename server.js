/**
 * server.js — Local development API server (zero dependencies, Node.js stdlib only)
 * Mimics the Vercel serverless function at POST /api/bfhl
 * Run: node server.js   (in the project root)
 *
 * In production, Vercel runs api/bfhl.js instead — this file is dev-only.
 */
require('dotenv').config();
const http = require('http');
const { processData } = require('./lib/treeProcessor');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }

  if (req.method === 'POST' && req.url === '/api/bfhl') {
    let body = '';
    req.on('data', c => (body += c));
    req.on('end', () => {
      try {
        const { data } = JSON.parse(body);
        if (!Array.isArray(data)) throw new Error('Expected { "data": [...] }');
        const result = processData(data, {
          user_id:             process.env.USER_ID             || 'yourname_ddmmyyyy',
          email_id:            process.env.EMAIL_ID            || 'your@email.com',
          college_roll_number: process.env.COLLEGE_ROLL_NUMBER || '21CS1001',
        });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(result));
      } catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: e.message }));
      }
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(PORT, () =>
  console.log(`\n✓ Local API running at http://localhost:${PORT}/api/bfhl\n`)
);
