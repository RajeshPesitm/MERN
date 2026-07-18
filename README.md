# Work done in this commit: Create a server only with Node.js (No express)

## 🚀 Step 4: Create the Express.js Server
To use Express, you must first download the framework package into your project. 

   1. Install Express: Run this command in your terminal:
   ```
   npm install express
   ```
   2. Replace code in file server.js with this code 
```
const express = require('express');const app = express();const port = 5001; 
// Define what happens when someone visits the homepage ("/")
app.get('/', (req, res) => {
  res.send('Hello World from Express.js!');
});

app.listen(port, () => {
  console.log(`Express server running at http://localhost:${port}/`);
});
```

## 🚀 How to Run It:

   1. In your terminal, type:
   
   node server.js
   
   2. You will see: Express server running at http://localhost:5001/
   3. Open your web browser and go to: http://localhost:5001
   4. To stop the server, press Ctrl + C in your terminal. 




[Install Node.js](./Guide_Instal_Node_JS) – Installation Guides Node.js
