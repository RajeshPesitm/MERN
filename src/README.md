React (Frontend)
   ↓ HTTP (fetch/axios)
Express (Backend API)
   ↓
MongoDB (Database)

Good choice 👍 — that’s a **real full-stack setup (MERN without the R repetition)** and exactly what’s used in production.

I’ll guide you step-by-step to get a **local working system**:

---

# 🧱 🏗️ Overall Architecture

```text
React (Frontend)
   ↓ HTTP (fetch/axios)
Express (Backend API)
   ↓
MongoDB (Database)
```

---

# ⚙️ Step 1: Install backend dependencies

Create a backend folder:

```bash
mkdir backend
cd backend
npm init -y
```

Install required packages:

```bash
npm install express mongodb cors dotenv
```

Tools used:

* Express.js → API server
* MongoDB → database
* Mongoose → easier DB handling
* mongodb → official Node.js driver
* cors → allow React to access backend
* dotenv → store secrets (like password) safely


# ⚡ Step 2: create `.env` file (never push this to git hub, ignore in .gitignore)

In your backend folder (`backend/.env`), create the connection string inside .env file:

```env id="xmj6s0"
MONGO_URI=mongodb+srv://rajesh_db_user:MyNewStrongPassword123!@cluster0.0fhag3m.mongodb.net/cardsDB?retryWrites=true&w=majority
PORT=5000
```

# Step 3: create a quick server.js to test connection
```javascript
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI)
  .then(() => console.log("✅ MongoDB Atlas Connected!"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

# Step 4: Restart server
```bash
node server.js
```
