const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
    if(req.method === "GET" && req.url === "/") {
        const filePath = path.join(__dirname, "public", "index.html");
        console.log("FILE", filePath);
        res.writeHead(200, {
        "Content-Type": "text/plain"
    });
    res.end("Home");
    return;
    }
    else if(req.method === "POST" && req.url === "/story") {
        res.writeHead(200, {
    "Content-Type": "text/plain"});
    res.end("Story");
    return;
    }
    res.writeHead(404,{
    "content-type":"text/plain"    
    });
    res.end("404 Not Found");

    server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
    });
});





