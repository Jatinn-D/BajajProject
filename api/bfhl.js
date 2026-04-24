/**
 * api/bfhl.js — Vercel Serverless Function
 * Replaces the entire Express backend. Zero dependencies.
 * Deployed automatically by Vercel when pushed to GitHub.
 */
const { processData } = require('../lib/treeProcessor');

module.exports = function handler(req, res) {
  // CORS — allow evaluator to call from any origin
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST')
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });

  const data = req.body?.data;
  if (!Array.isArray(data))
    return res.status(400).json({ error: 'Expected { "data": [ ...strings ] }' });

  const result = processData(data, {
    user_id:             process.env.USER_ID             || 'yourname_ddmmyyyy',
    email_id:            process.env.EMAIL_ID            || 'your@email.com',
    college_roll_number: process.env.COLLEGE_ROLL_NUMBER || '21CS1001',
  });

  return res.status(200).json(result);
};
