const express = require("express");
 const instaData = require("./data.json");
const app = express();
const path = require("path");

let port = 8080;

app.use(express.static(path.join(__dirname, "/public/css")));
app.use(express.static(path.join(__dirname, "/public/js")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

app.get("/", (req, res) => {
    // res.render("home.ejs");
    res.send("hello");
});

app.get("/ig/:username", (req, res) => {
    const {username} = req.params;
    const data = instaData[username];
    console.log(data);
    if(data){
        res.render("instagram.ejs", {data});
    }else {
        res.render("error.ejs");
    }
});

// app.get("/dice", (req, res) => {
//     let diceVal = Math.floor(Math.random() * 6) + 1;
//     res.render("rollDice.ejs", {diceVal});
// });

app.listen(port, () => {
    console.log("app is listening!!");
});


