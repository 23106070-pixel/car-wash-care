const db = require('../config/db');
const bcrypt = require('bcrypt');

exports.register = async (req,res)=>{
    const {name,email,password} = req.body;
    const hash = await bcrypt.hash(password,10);

    db.query(
        "INSERT INTO users(name,email,password) VALUES(?,?,?)",
        [name,email,hash],
        (err,result)=>{
            if(err) return res.status(400).json(err);
            res.json({message:"User Registered"});
        }
    );
};

exports.login = (req,res)=>{
    const {email,password} = req.body;

    db.query("SELECT * FROM users WHERE email=?",[email],
    async (err,result)=>{
        if(result.length===0) return res.status(400).json({message:"User not found"});

        const valid = await bcrypt.compare(password,result[0].password);
        if(!valid) return res.status(400).json({message:"Invalid password"});

        res.json(result[0]);
    });
};