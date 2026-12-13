initialize a project
express install

setting up parsers for forms and json

Setting up ejs  -- ejs is like html but we can do things dynamcially like in ejs 2+2 can write 4
    install ejs from npm
    setup ejs as a view engine - in views folder

Setting up public static files
    making files like public and views 
    integerating ejs,css,and js
    adding tailwind css


dynamic routing - 
    dynamic routing 
    how to get data comming from frontend at backend route


Steps of manual routing  -- 
    sabse phele browser par jao
    create your url
    then create that url's route
    then send a respone


After doing these above steps - notice the dynamic part of the error and then add a : after that dynamic part inside route!

app.get("/profile/:bhavya(After the ':' this has became a variable!!)",(req,res)=>{
    res.render("index");
});