const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// auth route
app.post("/api/auth/register", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  res.status(201).json({
    message: "User registered successfully",
    email
  });
});

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  // temporary login logic (no DB yet)
  if (email === "test@gmail.com" && password === "123456") {
    return res.json({
      message: "Login successful",
      token: "fake-jwt-token"
    });
  }

  res.status(401).json({ message: "Invalid credentials" });
});


// PORT
const PORT = process.env.PORT || 5001;

// IMPORTANT: this MUST exist
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
