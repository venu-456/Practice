const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../model/userModal');
// This code defines a middleware function to authenticate users based on a JWT token.

const protect = asyncHandler(async (req, res, next) => {
    let token;

    // Check for token in headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header    
            token = req.headers.authorization.split(' ')[1];
            // Verify token     
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            // Get user from the token      
            req.user = await User.findById(decoded.id).select('-password');
            next(); // Proceed to the next middleware or route handler
        } catch (error) {   
            console.error(error);
            res.status(401).json({ message: 'Not authorized, token failed' });
        }       
    }
    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
}
);

module.exports = { protect };
// This code exports the `protect` middleware function, which can be used in routes to protect them from unauthorized access by checking for a valid JWT token in the request headers. If the token is valid, it retrieves the user associated with that token and attaches it to the request object. If the token is invalid or not present, it responds with an unauthorized status.