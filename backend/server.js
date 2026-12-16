const http = require('http');

function getMessage() {
  return 'Hello from the backend!';
}

const server = http.createServer((req, res) => {
  if (req.url === '/api/hello') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: getMessage() }));
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

// Start the server only when run directly, not when a test imports this file
if (require.main === module) {
  server.listen(3000, () => console.log('Backend running on port 3000'));
}

module.exports = { getMessage };
