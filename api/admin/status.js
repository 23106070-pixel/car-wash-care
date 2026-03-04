const getConnection = require('../_db');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { booking_id, status } = req.body || {};
  if (!booking_id || !status) return res.status(400).json({ error: 'Missing fields' });

  const conn = await getConnection();
  try {
    await conn.execute('UPDATE bookings SET status=? WHERE id=?', [status, booking_id]);
    res.json({ message: 'Status Updated' });
  } catch (err) {
    res.status(500).json({ error: err.message || err });
  } finally {
    await conn.end();
  }
};
