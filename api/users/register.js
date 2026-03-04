const bcrypt = require('bcrypt');
const getConnection = require('../_db');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { name, email, password } = req.body || {};
  if (!name || !email || !password) return res.status(400).json({ error: 'Missing fields' });

  const hash = await bcrypt.hash(password, 10);
  const conn = await getConnection();
  try {
    const [result] = await conn.execute(
      'INSERT INTO users(name,email,password) VALUES(?,?,?)',
      [name, email, hash]
    );
    res.json({ message: 'User Registered', id: result.insertId });
  } catch (err) {
    res.status(400).json({ error: err.message || err });
  } finally {
    await conn.end();
  }
};
