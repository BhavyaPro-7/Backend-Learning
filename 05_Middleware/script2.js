// application middleware -- via(app.get/app.use)


const express = require("express");
const app = express();


// 1A. Global middleware: runs on EVERY request to the server
const logger = (req,res,next)=>{
    console.log("public");
    // console.log(`${req.method} ${req.url}`);
    
    next();
}
app.use(logger);

// 1B. Route-specific middleware: runs ONLY on '/secret'
const checkpasscode = (req,res,next)=>{
    console.log("admin");
    
    if(req.query.code === "1234"){
        next();
    }
    else{
        res.status(403).send('Access Denied‼️')
        }
}

app.get("/public",(req,res)=>{
    res.send("Anyone can see this message.");
})

app.get("/secret",checkpasscode,(req,res)=>{
    res.send("Only Admins can see the message!!")
});

app.listen("3000");