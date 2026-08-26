const http = require("http");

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
  } else {
    res.writeHead(404, { "content-type": "text/html" });
    res.end("<h1>Page not found!</h1>");
  }
});

server.listen(8000, "localhost", () => {
  console.log("Listening to request on port 8000");
});