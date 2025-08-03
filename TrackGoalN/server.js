const express = require('express');
const app = express();
const cors = require('cors');
const db = require('./db');
const bcrypt = require('bcrypt');
const port = process.env.PORT;
db.require("dotenv").config;
app.use(cors());
app.use(express.json());


//REGISTER
app.post('/register',async(req,res)=>{
    const { username ,password ,name ,age ,email } = req.body;

    //CHECKING IF ANY OF THE FIELDS ARE EMPTY
    if (!username || !password || !name || !age || !email)
        return res.status(400).json({ error: "All fields required" });

    try {
        //HASHING THE PASSWORD AND STORING IT TO DATABASE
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
    console.log("Received login body:", req.body);
    const { username,password } = req.body;

    //CHECKING IF ANY FIELDS ARE EMPTY
    if(!username || !password)
    {
        return res.status(400).json({message:"All fields are requires"});
    }

    //CHECKING AND TAKING THE USER DETAILS FROM DATABASE
    const sql = "SELECT * FROM USERS WHERE USERNAME = ?";
    db.query(sql,[username],async(err,result)=>{
        if(err){
            return res.status(500).json({error:'db error'});
        }
        if(result.length === 0){
            return res.status(501).json({error:'invalid credentials'});
        }
        const user = result[0];
        //COMPARING THE PASSWORD ENTERED BY USER DURING REGISTER AND LOGIN 
        const match = await bcrypt.compare(password,user.password);
        if(!match){
            return res.status(401).json({error:"Wrong Password"});
        }
        delete user.password;
        return res.status(200).json({user});
    });

})

//GETTING GOALS FROM THE DATABASE
app.get('/dashboard/:userid/',async(req,res) => {
    const user = req.params.userid;
    const sql = "SELECT id, userid, goal AS name, goalnow AS count, goalcount AS total FROM goal WHERE userid = ?";
        db.query(sql, [user], async (err, result) => {
            if (err) {
                return res.status(400).json({ error: "DB Error" });
            }
            return res.status(200).json(result);
        });
});

//INCREMENTING GOAL COUNT
app.patch('/goals/:goalid/increment',(req,res) => {
    const goalId = req.params.goalid;
    const sql = "select goalnow from goal where id = ?";
    db.query(sql,[goalId],async(err,result)=>{
        if(err){
            return res.status(500).json({error:"DB Error"});
        }
        if (result.length == 0){
            return res.status(404).json({error:"no goals found"});
        }
        const { goalnow} = result[0];
        const newCount = goalnow + 1;
        db.query("update goal set goalnow = ? where id = ?", [newCount,goalId],async(err)=>{
            if(err){
                return res.status(500).json({error:"DB Error"});
            }
            return res.status(200).json({count:newCount});
    })
    })
})

//DECREMENTING GOAL COUNT
app.patch('/goals/:goalid/decrement',(req,res) => {
    const goalId = req.params.goalid;
    const sql = "select goalnow from goal where id = ?";
    db.query(sql,[goalId],async(err,result)=>{
        if(err){
            return res.status(500).json({error:"DB Error"});
        }
        if (result.length == 0){
            return res.status(404).json({error:"no goals found"});
        }
        const { goalnow } = result[0];
        const newCount = goalnow - 1;
        db.query("update goal set goalnow = ? where id = ?", [newCount,goalId],async(err)=>{
            if(err){
                return res.status(500).json({error:"DB Error"});
            }
            return res.status(200).json({count:newCount});
        })
    })
})

//DELETING A GOAL
app.delete('/goals/:goalid',(req,res) => {
    const goalId =req.params.goalid;
    const sql = "delete from goal where id = ?";
    db.query(sql,[goalId],async(err,result)=>{
        if(err){
            return res.status(500).json({error:"DB Error"});
        }
    })
    return res.status(200).json({message:"deleted successfully"});
})

//ADDING A GOAL
app.post('/:userid/goals/add',(req,res) => {
    const userId = parseInt(req.params.userid);
    console.log(req.body);
    const {goalname,goalcount} = req.body;
    console.log(goalname,goalcount);
    const sql = 'insert into goal (userid,goal,goalcount,goalnow) values(?, ?, ?, ?)';
    db.query(sql,[userId, goalname, goalcount,0],(err,result)=>{
        if(err){
            console.log("db error")
            return res.status(500).json({error:"DB Error"});
        }
        console.log("success")
        return res.status(200).json({
            id: result.insertId, 
            userid: userId,
            name: goalname,
            count: 0,
            total: goalcount
        });

    })
})

app.listen(port);