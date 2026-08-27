const fs = require("fs");
const http = require("http");

const data = fs.readFileSync(`${__dirname}/db/data.json`, "utf-8");
const server = http.createServer((req, res) => {
  const pathName = req.url;
  if (pathName === "/") {
    res.writeHead(200, {
      "content-type": "text/html"
    });
    res.end("<h1>This is Home page</h1>");
  } else if (pathName === "/product") {
    res.writeHead(200, {
      "content-type": "text/html"
    });
    res.end("<h1>This is Product page</h1>");
  } else if (pathName === "/api") {
    res.writeHead(200, {
      "content-type": "application/json"
    });
    res.end(data);
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    res.end("<h1>Page not found!</h1>");
  }
});

server.listen(8000, "127.0.0.1", () => console.log("Listening to request on port 8000"));