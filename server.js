const express = require("express");
const jwt = require("jsonwebtoken");
const auth = require("./authMiddleware");
require("dotenv").config();

const app = express();
app.use(express.json());

app.post("/login", (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: "Username required" });

  const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
});

app.get("/public", (req, res) => {
  res.json({ message: "Anyone can access this route" });
});

app.get("/protected", auth, (req, res) => {
  res.json({ message: "This is protected data", user: req.user });
});

app.listen(4000, () => console.log("Server running on port 4000"));
