const express = require("express");
const app = express();

let port = 8080;

app.get("/home", (req, res)=>{
    res.render("home.ejs");
});

app.get("/details", (req, res)=>{
    res.render("bookDetails.ejs");
});

app.get("/books", (req, res)=>{
    res.render("books.ejs");
});

app.get("/about", (req, res)=>{
    res.render("about.ejs");
});

app.use((req, res)=>{
    res.status(404).render("404.ejs");
});

app.listen(port, ()=> {
    console.log(`app is listening at port ${port}`);
})