const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // load .env


const app = express();

app.use(cors());
app.use(express.json());
const mongoURI = process.env.MONGO_URI;

// Quick test connection
mongoose.connect(mongoURI)
.then(() => console.log("✅ MongoDB Atlas Connected!"))
.catch(err => console.error("❌ MongoDB Connection Error:", err));

// Test route
app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));