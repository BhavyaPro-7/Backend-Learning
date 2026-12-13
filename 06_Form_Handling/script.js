//  Session cookies
// ham log browser par data rakh sakte hai and jab bhi khuch bhi request backend par karonge woh 
// frontend par saved data automatically backend par chala jaega

// cookie is basically a string attached to every request so that the server can identify different users with that cookie
// and a session is basically a string attached to user and the server, till the session is there the server remembers the user with the
// help of a cookie

// cookie save the user data and not just the login info

const express = require('express');
const app = express();

// concept -- any text gets converted into a blob(randomAss hexadecimal information) and only then travels
// from user to server, which is no readable.

// plain text --> blob --> so we are converting our data into json again with this line ->
app.use(express.json()); 
app.use(express.urlencoded({extended :true}));


app.get("/",(req,res)=>{
    res.send("This is the first page")
});