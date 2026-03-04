const getConnection = require('../../_db');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const { id } = req.query || {};
  if (!id) return res.status(400).json({ error: 'Missing user id' });

  const conn = await getConnection();
  try {
    const [rows] = await conn.execute('SELECT * FROM bookings WHERE user_id=?', [id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message || err });
  } finally {
    await conn.end();
  }
};
