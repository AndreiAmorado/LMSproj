const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authenticate, authorizeAdmin } = require('../middlewares/auth');
const passport = require('passport');

// Local Registration and Login
router.post('/register', userController.registerUser);
router.post('/login', userController.loginUser);

// 🔐 Google OAuth Routes
router.get('/auth/google',
    passport.authenticate('google', { scope: ['profile', 'email'], session: false })
);

router.get('/auth/google/callback',
    passport.authenticate('google', { session: false, failureRedirect: '/users/auth/google' }),
    userController.loginUserWithGoogle // This will issue a JWT
);
  

router.get('/', authenticate, authorizeAdmin, userController.getUsers);
router.get('/:id', authenticate, userController.getUserById);
router.patch('/:id', authenticate, userController.updateUser);
router.delete('/:id', authenticate, authorizeAdmin, userController.deleteUser);

module.exports = router;
