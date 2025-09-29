
const usermodel = require('../models/user')
const mongoose = require('mongoose') 
const jwt = require('jsonwebtoken');

let arr = []

const register = async (req, res) => { 
  try {
    const { name, email, password } = req.body; 

    // Check if user already exists
    const existingUser = await usermodel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists!" });
    }

    // Create new user
    const newUser = new usermodel({ name, email, password }); 
    await newUser.save(); 

    res.status(201).json({ message: "User registered successfully!" }); 
  } catch (error) {
    return res.status(500).json({ message: "Error occurred, user not created" });
  }
};





const login = async (req, res) => {   
  try {
    const { email, password } = req.body;  
    const user = await usermodel.findOne({ email });  

    if (!user) { 
      return res.status(401).json({ message: "User not found!" }); 
    } 

    // Direct password comparison (⚠️ Not Secure - Plain Text)
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials!" });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user._id }, "your_secret_key", { expiresIn: "1h" });

    return res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { register,login }