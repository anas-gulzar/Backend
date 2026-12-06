const express = require("express");
const app = express();

let port = 8080;

app.listen(port, () =>{
    console.log("app is listening!!");
});

app.use((req, res) => {
    console.log("Request Recieved");
    let code = "<h1>Fruits</h1><ul><li>apple</li><li>banana</li></ul>";
    res.send(code);
});