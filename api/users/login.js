const bcrypt = require('bcrypt');
const getConnection = require('../_db');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });

  const conn = await getConnection();
  try {
    const [rows] = await conn.execute('SELECT * FROM users WHERE email=?', [email]);
    if (!rows || rows.length === 0) return res.status(400).json({ message: 'User not found' });
    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: 'Invalid password' });
    delete user.password;
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message || err });
  } finally {
    await conn.end();
  }
};
