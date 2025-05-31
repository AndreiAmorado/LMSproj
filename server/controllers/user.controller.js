const { generateToken } = require('../middlewares/auth');
const User = require('../models/User');
const bcrypt = require('bcrypt');

// Get all users
module.exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get a single user by ID
module.exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: 'Invalid user ID' });
  }
};

// Create a new user
module.exports.registerUser = async (req, res) => {
  try {
    const { name, email, password, loginType, role, avatar } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already registered' });

    const hashedPassword = loginType === 'local' ? await bcrypt.hash(password, 10) : undefined;

    const user = new User({
      name,
      email,
      password: hashedPassword,
      loginType,
      role,
      avatar
    });

    await user.save();

    const { password: _, ...userData } = user.toObject();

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

    const user = await User.findOne({ email });
    if (!user || user.loginType !== 'local') {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken({ id: user._id, role: user.role });
    const { password: _, ...userData } = user.toObject();

    res.json({ token, user: userData });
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