# Work done in this commit: Create a server only with Node.js (No express)
## 📂 Step 1: Set Up Your Project Folder (skip if done already)
Create a clean workspace for your code. Run these commands in your terminal:

   1. Create a new folder:
   
   mkdir hello-world-server
   
   2. Navigate into it:
   
   cd hello-world-server
   
   3. Initialize the project:
   
   npm init -y
   
   This automatically creates a package.json file to manage your project configurations.

------------------------------
## 📝 Step 3: Create the Node.js Alone Server (No Express)

   1. Create a file named server.js inside your folder.
   2. Open it in a text editor (like VS Code or Notepad) and paste this code:
```
const http = require('http');
const hostname = '127.0.0.1'; // Means "localhost" (your own computer)const port = 5001;
const server = http.createServer((req, res) => {
  res.statusCode = 200;                  // HTTP status code 200 = Success
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World from Raw Node.js!\n'); // Message sent to browser
});

server.listen(port, hostname, () => {
  console.log(`Node.js server running at http://${hostname}:${port}/`);
});
```
## 🚀 How to Run It:

   1. In your terminal, type:
   ```
   node server.js
   ```
   2. You will see: Node.js server running at http://127.0.0
   3. Open your web browser and go to: http://localhost:5001
   4. To stop the server, go back to the terminal and press Ctrl + C.


[Install Node.js](./Guide_Instal_Node_JS) – Installation Guides Node.js
