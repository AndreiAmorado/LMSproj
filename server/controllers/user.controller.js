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
    const user = await userService.getUserById(req.params.id)
    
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
   const {password, role, ...otherUpdates} = req.body;
   console.log(req.body);
  const updates = {...otherUpdates};
  
  if(role && !(req.user.role === 'admin' || req.user.role === 'instructor')) {
    return res.status(403).json({error: 'Only admins and instructors can update user roles'})
  }

  if (password) updates.password = password

  if ((req.user.role === 'admin' || req.user.role === 'instructor') && role) {
    updates.role = role
  }
  const updatedUser = await userService.updateUser(req.params.id, updates)
  res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete a user
module.exports.deleteUser = async (req, res) => {
  try {
    
    const deletedUser = await userService.deleteUser(req.params.id)
    res.status(200).json({
      message: 'User deleted succesfully',
      user: deletedUser
    });
  } catch (err) {
    res.status(404).json({error: err.message})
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
    const { token, user } = await userService.loginUserWithGoogle(req.user);

    const encodedUser = encodeURIComponent(JSON.stringify(user));
    res.redirect(`${process.env.CLIENT_URL}/google-login?token=${token}&user=${encodedUser}`);
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'Google login failed' })
  }
};