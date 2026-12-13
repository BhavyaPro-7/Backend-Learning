const express = require("express");
const app = express();
const adminRouter = express.Router();

adminRouter.use((req,res,next)=>{
    const isadmin = req.headers['admin-x'] === 'true';
    if(isadmin) next();
    else res.status(401).send("Admins only!")

});

adminRouter.get("/dashboard",(req,res)=>{
    res.send("Admin Dashboard")
});
adminRouter.get("/settings",(req,res)=>{
    res.send("Admin Settings")
});

app.use('/admin', adminRouter);

app.get('/',(req,res)=>{
    res.send('Home Page');
});

app.listen('3000',()=>{
    console.log('Server running');
});