const express = require('express');
const app = express();
const cors = require('cors');
const db = require('./db');
const bcrypt = require('bcrypt');
const port = 2000;

app.use(cors());
app.use(express.json());


//REGISTER
app.post('/register',async(req,res)=>{
    const { username ,password ,name ,age ,email } = req.body;

    if (!username || !password || !name || !age || !email)
        return res.status(400).json({ error: "All fields required" });

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const sql = 'INSERT INTO users (username, password, name, age, email) VALUES (?, ?, ?, ?, ?)';
        db.query(sql, [username, hashedPassword, name, age, email], (err, result) => {
            if (err) return res.status(500).json({ error: err });
            res.status(200).json({ message: "User registered successfully" });
        });
    } catch (err) {
        res.status(500).json({ error: "Error hashing password" });
    }
})

//LOGIN
app.post('/login',async(req,res)=>
{
    const {username,password} = res.body;
    if(!username || !password)
    {
        return res.status(400).json({message:"All fields are requires"});
    }
    const sql = "SELECT * FROM USERS WHERE USERNAME = ?";
    db.query(sql,[username],async(err,result)=>{
        if(err){
            return res.status(500).json({error:'db error'});
        }
        if(result.length === 0){
            return res.status(501).json({error:'invalid credentials'});
        }
    });
    const user = result[0];
    const match = bcrypt.compare(password,user.password);
    if(!match){
        return res.status(401).json({error:"Wrong Password"});
    }
    user.delete(password);
    return res.status(200).json({user:{user}});
})
app.listen(port);