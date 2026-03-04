const db = require('../config/db');

exports.createBooking = (req,res)=>{
    const {user_id,package_id,vehicle_number,booking_date,time_slot} = req.body;

    db.query(
        "INSERT INTO bookings(user_id,package_id,vehicle_number,booking_date,time_slot) VALUES(?,?,?,?,?)",
        [user_id,package_id,vehicle_number,booking_date,time_slot],
        (err,result)=>{
            if(err) return res.status(400).json(err);
            res.json({message:"Booking Created"});
        }
    );
};

exports.getPackages = (req,res)=>{
    db.query("SELECT * FROM packages",(err,result)=>{
        res.json(result);
    });
};

exports.getUserBookings = (req,res)=>{
    const user_id = req.params.id;
    db.query("SELECT * FROM bookings WHERE user_id=?",[user_id],
    (err,result)=>{
        res.json(result);
    });
};