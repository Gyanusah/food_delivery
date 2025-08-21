

const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { body, validationResult } = require("express-validator");

const jwt = require("jsonwebtoken"); // Import JWT for token generation
const bcrypt = require("bcryptjs"); // Import bcrypt for password hashing


const jwtSecret = "Mynameisendtoenduseryoutubechannenis#" // Ensure you have JWT_SECRET in your environment variables
// Create User Route
router.post(
  "/SignUp",
  [
  
    body("email")
      .isEmail()
      .withMessage("Please enter a valid email address"),
    body("password")
      .isLength({ min: 4 })
      .withMessage("Password must be at least 4 characters long"),
  ],
  async (req, res) => {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
 const salt= await bcrypt.genSalt(10); // Generate a salt for hashing
    const hashedPassword = await bcrypt.hash(req.body.password, salt); // Hash the password


    try {
      await User.create({
        name: req.body.name,
        location: req.body.location,
        email: req.body.email,
        password: hashedPassword, // Remember: hash passwords in production
      });

      res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
      console.error("Error in user registration:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);


router.post(
  "/LoginUser",
  [
    body("email")
      .isEmail()
      .withMessage("Please enter a valid email address"),
    body("password")
      .isLength({ min: 4 })
      .withMessage("Password must be at least 4 characters long"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { email, password } = req.body;
      const userData = await User.findOne({ email });

      if (!userData) {
        return res.status(400).json({ error: "User not found" });
      }

      // Compare hashed password
      const isMatch = await bcrypt.compare(req.body.password, userData.password);
      if (!isMatch) {
        return res.status(400).json({ error: "Invalid password" });
      }

      const data={
        user: {
          id: userData.id
        }
      }
      const authToken = jwt.sign(data, jwtSecret);
     res.header("auth-token", authToken);
     

      //console.log("User logged in successfully");
      res.status(200).json({ message: "User logged in successfully", authToken: authToken });

    } catch (error) {
      console.error("Error in user login:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);

module.exports = router;

