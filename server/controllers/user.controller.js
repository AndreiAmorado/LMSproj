const { generateToken } = require('../middlewares/auth');
const User = require('../models/User');
const bcrypt = require('bcrypt');
const {createUserService} =  require('../services/user.service')

const userService  = createUserService(generateToken, User, bcrypt)

console.log(userService)

// Get all users
module.exports.getUsers = async (req, res) => {
  try {
    const users = await userService.getUsers()
    
    res.json(users);

  } catch (err) {

    res.status(500).json({ error: 'Server error' });
  }
};

// Get a single user by ID
module.exports.getUserById = async (req, res) => {
  try {
    const user = await userService.getUserById()
    
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: 'Invalid user ID' });
  }
};

// Create a new user
module.exports.registerUser = async (req, res) => {
  try {

    const { userData } = await userService.registerUser(req.body);
    
    res.status(201).json(userData);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update a user
module.exports.updateUser = async (req, res) => {
  try {
    const { password, ...updates } = req.body;

    if (password) {
      updates.password = await bcrypt.hash(password, 10);
    }

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true
    }).select('-password');

    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete a user
module.exports.deleteUser = async (req, res) => {
  try {
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Handle local login
module.exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const {user, token} = await userService.loginUser(email, password)

    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// Handle Google login
module.exports.loginUserWithGoogle = async (req, res) => {
  try {
    const user = req.user;

    const token = generateToken({ id: user._id, role: user.role });
    const { password: _, ...userData } = user.toObject();


    // res.json({ token, user: userData });
    res.redirect(`${process.env.CLIENT_URL}/google-login?token=${token}&user=${JSON.stringify(userData)}`);

  } catch (err) {
    res.status(500).json({ error: 'Google login failed' });
  }
};