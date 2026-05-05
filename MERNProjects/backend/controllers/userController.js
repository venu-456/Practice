const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const asyncHandler = require('express-async-handler');
const User = require('../model/userModal');
// This code defines a user controller for handling user-related operations in a Node.js application.

// @desc Register a new user
// @route POST /api/users/login
// @access Public
const registerUser = asyncHandler (
    async (req, res) => {
    const { name, email, password } = req.body;
    // Check if all fields are provided
    if (!name || !email || !password) {
        res.status(400);
        throw new Error('Please add all fields');
    }
    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create the user
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
    });
    if (user) {
        console.log('User created successfully',{
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
        res.status(201).json({
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }

}
)

// @desc authenticate a user
// @route POST /api/users
// @access Public
const loginUser = asyncHandler ( 
    async (req, res) => {
    const { email, password } = req.body;
    // Check for user email
    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
        console.log('User logged in successfully',{
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
        res.status(200).json({
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id), 
        });
    } else {
        res.status(400);
        throw new Error('Invalid credentials');
    }
})

// @desc get a user data
// @route Get /api/users/me
// @access Private
const getMe = asyncHandler (async (req, res) => {
    // The user data is already attached to req.user by the protect middleware
    const {_id, name, email} = req.user;
    // Log the user data
  res.status(200).json({_id, name, email});
})

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
}
module.exports = {
  registerUser,
  loginUser,
  getMe
}