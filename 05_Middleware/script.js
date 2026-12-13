const express = require("express");
const app = express();



app.use((req,res,next)=>{
    console.log("Middleware chala");
    next();
}); // this means koi bhi request aaegi usse phele isse chalo
app.use((req,res,next)=>{
    console.log("Middleware chala ek aur baar");
    next();
}); 



app.get("/",function(req,res){

    res.send("This is first page");
});

app.get("/about",(req,res,next)=>{
    const somethingFailed = false; // Example condition

  if (somethingFailed) {
    // Stop here and pass the error to Express's error handler
    return next(new Error("Something went wrong!"));
  }

  // Only runs if there was no error
  res.send("This is an about page!");
})
// yaha par server ki request directly "/about" par chali gayi skipping the "/" route via middleware

app.use((err,req,res,next)=>{
    console.log(err.stack);
    res.status(500).send("Something Crashed");
})


app.listen(3000);
