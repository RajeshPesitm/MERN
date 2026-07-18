const express = require('express');
const app = express();
const port = 5001; // Using port 5001 so it doesn't conflict with the other server

// Define what happens when someone visits the homepage ("/")
app.get('/', (req, res) => {
  res.send('Hello World from Express.js!');
});

app.listen(port, () => {
  console.log(`Express server running at http://localhost:${port}/`);
});
