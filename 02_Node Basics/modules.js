const { log } = require('console');
const fs = require('fs');
const { loadavg } = require('os');
// we bought fs module here

// writeFile
//copyfile
// rename
// unlink
// appendFile


// Callback means function !!

// fs.writeFile("hey.txt","Hello World, I'm Bhavya",(err)=>{
//     if(err) console.log(err);
//     else console.log("File has been created");
// });

//Html -

// fs.writeFile("index.html","<html><body><h1>Bhavya</h1></body></html>",(err)=>{
//      if(err) console.log(err);
//     else console.log("File has been created");
// })


// then we can use the append file function which means 
// add some content into a already existing file,
// and if the file is not there it would create one!!




// fs.appendFile("index.html","<p>This is me Learning Backend, :)</p>",(err)=>{
//     if(err) console.log(err);
//     else console.log("Changes Saved.");
// });

// fs.rename("hey.txt","hello.txt",(err)=>{
//     if(err) console.log(err);
//     else console.log("Done");
    
    
// })



// fs.copyFile("hello.txt","./copy/copy.txt",(err)=>{
//     if(err) console.log(err.message);
//     else console.log("File Copied");
// })
// fs.copyFile("hello.txt","./copy/copy2.txt",(err)=>{
//     if(err) console.log(err.message);
//     else console.log("File Copied");
// })

// isme error tab aaega jab files missing hongi
// no such file directory jesa koi error hoga mostly


// to get the proper error msg we can -- err.message



// Ulink -- i.e deleting a file

// fs.unlink("copy/copy.txt",(err)=>{
//     if(err) console.log(err.message);
//     else console.log("File deleted Succesfully");
// })

// don't put ./foldername for unlink -- from observation


// Creating a folder -- 

// fs.mkdir("Folder",(err)=>{
//     if(err) console.log(err);
//     else console.log("File Created");
    
// })


 //Removing a folder  -- 
// fs.rmdir("Folder",(err)=>{
//     if(err) console.log(err.message);
//     else console.log("File Deleted");
// });

// to apply {recursive:true} we would have to do -- fs.rm(PATH,CALLBACK);


fs.readFile("hello.txt","utf-8",(err,data)=>{
    if(err) console.log(err.message);
    else console.log(data);
})