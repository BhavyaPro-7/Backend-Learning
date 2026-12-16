const mongoose = require('mongoose');

mongoose.connect(`mongodb://127.0.0.1.2710/mongopractice2`);
const userSchema = mongoose.Schema({
    name:String,
    username:String,
    age:Number,
    email:String

});

module.export = mongoose.model("users",userSchema);
