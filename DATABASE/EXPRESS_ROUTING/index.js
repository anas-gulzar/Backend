const express = require("express");
const app = express();

let port = 8080;

app.listen(port, () => {
    console.log("app is listening!!");
});

app.use((req, res, next) => {
    console.log("request received!");
    next();
});

// GET Routes
app.get("/", (req, res) => {
    res.send("this is root path");
});

app.get("/home", (req, res) => {
    res.send("this is home path");
});

app.get("/help", (req, res) => {
    res.send("this is help path");
});

app.post("/", (req, res) => {
    res.send("you sent a post request to root path!");
});

app.use((req, res) => {
    res.status(404).send("invalid route");
});