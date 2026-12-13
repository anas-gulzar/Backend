const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

app.use(express.urlencoded({extended:true}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        username : "anasgulzar",
        content : "i love coding"
    },

    {
        username : "junaidkhan",
        content : "work hard"
    },

    {
        username : "fardeen",
        content : "yay! i got a job"
    }
];

app.get("/posts", (req, res)=>{
    res.render("index.ejs", {posts});
    // res.send("hi");
});

app.listen(port , ()=>{
    console.log("app is listening at port 8080");
});