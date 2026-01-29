const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
  token: { type: String, required: true },
  expiresAt: { type: Date, required: true, default: Date.now, expires: 3600 } // Auto expire in 1 hour if not handled manually
});

module.exports = mongoose.model('EmailVerificationToken', tokenSchema);
