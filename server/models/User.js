const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    unique: true,
    required: true
  },
  password: {
    type: String,
    required: function () {
      return this.loginType === 'local';
    },
    validate: {
      validator: function (v) {
        return this.loginType !== 'local' || (typeof v === 'string' && v.trim().length > 0);
      },
      message: 'Password cannot be empty for local users.'
    }
  },
  loginType: {
    type: String,
    enum: ['local', 'google'],
    default: 'local'
  },
  role: {
    type: String,
    enum: ['student', 'instructor'],
    required: true
  },
  isAdmin: {
    type: Boolean,
    default: false
  },
  avatar: {
    type: String,
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
