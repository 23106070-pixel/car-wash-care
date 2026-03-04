const getConnection = require('../_db');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { booking_id, staff_id } = req.body || {};
  if (!booking_id || !staff_id) return res.status(400).json({ error: 'Missing fields' });

  const conn = await getConnection();
  try {
    await conn.execute('UPDATE bookings SET staff_id=?, status=\'Assigned\' WHERE id=?', [staff_id, booking_id]);
    res.json({ message: 'Staff Assigned' });
  } catch (err) {
    res.status(500).json({ error: err.message || err });
  } finally {
    await conn.end();
  }
};
