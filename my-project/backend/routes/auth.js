const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

router.post("/register", async (req, res) => {
  const { username, password, role, base } = req.body;
  if (!username || !password || !role) {
    return res.status(400).json({ msg: "Please enter all fields" });
  }

  
  if (role === "Base Commander" && !base) {
    return res.status(400).json({ msg: "Base is required for Base Commander" });
  }

  const existingUser = await User.findOne({ username });
  if (existingUser) return res.status(400).json({ msg: "User already exists" });

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);

  
  const newUserData = { username, passwordHash: hash, role, base };
  if (role === "Base Commander") newUserData.base = base;

  const newUser = new User(newUserData);

  try {
    await newUser.save();
    res.json({ msg: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});


router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ msg: "Please enter all fields" });

  const user = await User.findOne({ username });
  if (!user) return res.status(400).json({ msg: "User does not exist" });

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

 res.json({
  token,
  user: {
    id: user._id,
    username: user.username,
    role: user.role,
    base: user.base || null,
  }
});

});

module.exports = router;
