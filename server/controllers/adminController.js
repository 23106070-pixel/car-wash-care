const db = require('../config/db');

exports.getAllBookings = (req,res)=>{
    db.query("SELECT * FROM bookings",(err,result)=>{
        res.json(result);
    });
};

exports.assignStaff = (req,res)=>{
    const {booking_id,staff_id} = req.body;

    db.query(
        "UPDATE bookings SET staff_id=?, status='Assigned' WHERE id=?",
        [staff_id,booking_id],
        (err,result)=>{
            res.json({message:"Staff Assigned"});
        }
    );
};

exports.updateStatus = (req,res)=>{
    const {booking_id,status} = req.body;

    db.query(
        "UPDATE bookings SET status=? WHERE id=?",
        [status,booking_id],
        (err,result)=>{
            res.json({message:"Status Updated"});
        }
    );
};