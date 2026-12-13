const { log } = require("console");
const express = require("express");
const app = express();
const path = require('path');



app.use(express.json());
app.use(express.urlencoded({extended:true}));

// __dirname gives the whole path + public folder tak ka path as woh path.join ke via karta hai

app.use(express.static(path.join(__dirname,'public')));
// Above line ka meaning yahi hai ki rah request ke liye files yaha dhundhna






app.set('view engine','ejs');
// backend will now onwards render ejs pages


app.get("/",(req,res)=>{
    res.render("index");
});
app.get("/profile/:username",(req,res)=>{
    res.send("Welcome : "+req.params.username); // jiske bhi aage : laga dete hai woh ek parameter ban jata hai
});
app.get("/profile/:username/:age",(req,res)=>{
    if(Number(req.params.age)){
        res.send(req.params.username +" your age is "+req.params.age); // jiske bhi aage : laga dete hai woh ek parameter ban jata hai
    }
    else{
        res.send("Invalid Age, try Again!")
    }
});

app.listen(3000,()=>{
    console.log("It's running"); 
});
