const express = require("express");
const app = express();

let port = 8080;

app.listen(port, () => {
    console.log("app is listening!!");
});

app.get("/", (req, res) => {
    res.send("this is root path");
});

app.get("/search", (req, res) => {
    let {q} = req.query;
    if(!q){
        res.send("<h1>nothing Searched</h1>");
    }
    res.send(`<h1>search result of ${q}</h1>`);
});

// app.get("/:username/:id", (req, res) => {
//     console.log(req.params);
//     let {username, id} = req.params;
//     let HtmlStr = `<h1>this is the page of @${username}</h1>`;
//     res.send(HtmlStr);
// });