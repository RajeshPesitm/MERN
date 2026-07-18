const http = require('http');

const hostname = '127.0.0.1'; // Means "localhost" (your own computer)
const port = 5001;

const server = http.createServer((req, res) => {
  res.statusCode = 200;                  // HTTP status code 200 = Success
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World from Raw Node.js!\n'); // Message sent to browser
});

server.listen(port, hostname, () => {
  console.log(`Node.js server running at http://${hostname}:${port}/`);
});
