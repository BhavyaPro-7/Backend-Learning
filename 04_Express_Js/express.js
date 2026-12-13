const express = require("express");

const app = express(); 

//routes create karna

// sheryians.com - ka route is sherians.com/profile - and '/profile' iska route hai!!

// Domain chod kar jo bhi hai usko route kehte hai!!

// app.get(route , requestHandler);

app.get("/",function(req,res){
    res.send("Truth is God, and should always be!");
    
});
app.get("/profile",function(req,res){
    res.send("And you lie a lot!");
});

// app.get('/path', middlewareFunction, (req, res) => {
//   // Final route handler
// });


// // Multiple arguments
// app.get('/path', middleware1, middleware2, (req, res) => {
//   res.send('Done');
// });

// // As an array
// app.get('/path', [middleware1, middleware2], (req, res) => {
//   res.send('Done');
// });




app.listen(3000);


// nodemon package is used to watch a script and restart the server whenever something changes in it!