const mongoose = require('mongoose');

mongoose.connect(`mongodb://127.0.0.1:27017/mongoPractice`)
const userschema = mongoose.Schema({
    name:String,
    username : String,
    age :Number,
    email:String
});


module.exports = mongoose.model("user",userschema);
// model will become users

