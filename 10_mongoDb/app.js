const express = require('express');
const app = express();
const userModel = require('./usermodel');

app.get("/",(req,res)=>{
    res.send("Hey!!")
});
app.get("/create",async (req,res)=>{
    let createdUser = await userModel.create({                     // This is an async code, by mongoDb side 
        name:"Bhavya",
        age:18,
        email:"bhavyapradeep72@gmail.com",
        username:"bhavyak7"
    });

    res.send(createdUser);
    console.log("Db connected!") ;
    
});

app.get("/update",async (req,res)=>{
    const updatedUser =await userModel.findOneAndUpdate({username:"bhavyak7"},{name:"Pradeep"},{new:true});
    res.send(updatedUser);
});

app.get("/read",async (req,res)=>{
    const readUsers = await userModel.find(); // This reads all the users.
    // find always gives an array, and findOne.() will give us object,and only the first one, null if empty
    res.send(readUsers);
});

app.get("/delete",async (req,res)=>{
    const deletedUser = await userModel.findOneAndDelete({username:"bhavyak7"},);
     res.send(deletedUser);
});

app.listen(3000);
