const http = require("http");

const server = http.createServer((request, response) => {
  response.setHeader("Content-Type", "text/html");
    response.write(`
    <html>
        <body>
        <h1>Hello from HTML</h1>
        <p>This came from the server.</p>
        </body>
    </html>
`);

  response.end();
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
