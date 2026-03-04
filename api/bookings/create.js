const getConnection = require('../_db');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { user_id, package_id, vehicle_number, booking_date, time_slot } = req.body || {};
  if (!user_id || !package_id) return res.status(400).json({ error: 'Missing fields' });

  const conn = await getConnection();
  try {
    const [result] = await conn.execute(
      'INSERT INTO bookings(user_id,package_id,vehicle_number,booking_date,time_slot) VALUES(?,?,?,?,?)',
      [user_id, package_id, vehicle_number || null, booking_date || null, time_slot || null]
    );
    res.json({ message: 'Booking Created', id: result.insertId });
  } catch (err) {
    res.status(400).json({ error: err.message || err });
  } finally {
    await conn.end();
  }
};
