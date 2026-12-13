const express = require('express');
const app = express();
const path = require("path");
const fs = require('fs');
const { log } = require('console');

function formatFilename(name) {
    return name
        .trim()
        .replace(/[\/\\]/g, "-")
        .replace(/\s+/g, "") + ".txt";
}


app.set('view engine','ejs');

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));




app.get("/",(req,res)=>{
    
    const directory = path.join(__dirname,"files");
    
    fs.readdir(directory,(err,files)=>{
        if(err) {
            console.log("Error reading directory:", err);
            // console.log(files);
        }
        else res.render("index",{files});
    })
})

// readmore ...

app.get("/files/:filename",(req,res)=>{
    fs.readFile(path.join(__dirname,`./files/${req.params.filename}`),"utf-8",(err,filedata)=>{
         if (err) {
                console.log(err);
                return res.status(404).send("File not found");
            }

            // console.log(filedata);
            res.render("show",{filename : req.params.filename.replace(".txt",""),filedata});
    });
});

// app.get("/editContent/:filename",(req,res)=>{
//     const filename = req.params.filename;
//     fs.readFile(path.join(__dirname,`files/${filename}`),"utf-8",(err,filedata)=>{
//         if(err){
//              console.log(err);
//             return res.status(404).send("File not found");
//         }
//         res.render("edit",{filename:filename, filedata})
//     })
// })


app.post("/create",(req,res)=>{  
        const title = req.body.title?.trim();
        const content = req.body.content?.trim();

        // Validation
        if(!title || !content){
            return res.status(404).send("Title and content cannot be empty!");
        }

        const filename = formatFilename(title);

        fs.writeFile(
            path.join(__dirname,"files",filename),

            content,
            
            (err)=>{
            if(err){
                console.log(err);
                return res.status(500).send("File Creation failed");
            }
            else res.redirect("/");
        })

})

//edit....

app.get("/edit/:filename",(req,res)=>{
    const filename = req.params.filename;

    fs.readFile(path.join(__dirname,"files",filename),"utf-8",(err,filedata)=>{
        if(err){
            return res.status(404).send("File not found");
        }
        res.render("edit",{
            filename:filename.replace(".txt",""),
            originalFilename: filename,
            filedata
        })
    })
})

app.post("/edit",(req,res)=>{
    const previousName = req.body.previous;
    const newName = req.body.new?.trim();
    //current file name for content -
    const formatedName = formatFilename(newName);
    
   

    console.log(previousName,newName);
    if(!previousName||!newName){
         return res.status(404).send("Names cannot be empty!");
    }
    else{
        fs.rename(path.join(__dirname,"files",previousName),path.join(__dirname,"files",formatedName),(err)=>{
            if(err){
                console.log(err);
                return res.status(500).send("Rename failed");
            }    
            else res.redirect("/edit/"+formatedName);
        })
    }
});

// Content Upadate Feature -- 
app.post("/update",(req,res)=>{
    const filename = req.body.filename;
    const content = req.body.content;

     if (!filename || !filename.endsWith(".txt")) {
        return res.status(400).send("Invalid filename!");
    }

    fs.writeFile(path.join(__dirname,"files",filename),content,(err)=>{
        if(err){
            console.log(err);
            return res.status(500).send("Content Change Failed!")
        }
        else{
            res.redirect(`/files/${encodeURIComponent(filename)}`);
        }
    })

})


// Delete Post - 
app.post("/delete/:filename",(req,res)=>{
    const filename = req.params.filename;

    if (!/^[a-zA-Z0-9_-]+\.txt$/.test(filename)) {
    return res.status(400).send("Invalid filename");
    }

    fs.unlink(path.join(__dirname,"files",filename),(err)=>{

    if (err) {
    console.log(err);
    return res.status(err.code === "ENOENT" ? 404 : 500)
        .send("File deletion failed");
    }

    else res.redirect("/");

    })
})


app.listen(3000,()=>{
    console.log("it's running");
})
 