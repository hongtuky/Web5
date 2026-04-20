const Login = require('../models/login');
const bcrypt = require('bcryptjs');

// Login user from Login collection
const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validate input
        if (!username || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Username and password are required',
            });
        }

        // Find user by username in Login collection
        const user = await Login.findOne({ Username: username });
        if (!user) {
            return res.status(401).json({
                status: 'error',
                message: 'Invalid username or password',
            });
        }

        // Compare passwords (direct comparison - passwords stored as plain text)
        if (user.Password !== password) {
            return res.status(401).json({
                status: 'error',
                message: 'Invalid username or password',
            });
        }

        // Successful login
        return res.status(200).json({
            status: 'success',
            message: 'Login successful',
            data: {
                id: user._id,
                username: user.Username,
                role: user.Role,
            },
        });
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message,
        });
    }
};

// Get all login users
const getAllLoginUsers = async (req, res) => {
    try {
        const users = await Login.find();
        return res.status(200).json({
            status: 'success',
            data: users,
        });
    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message,
        });
    }
};

module.exports = {
    loginUser,
    getAllLoginUsers,
};
