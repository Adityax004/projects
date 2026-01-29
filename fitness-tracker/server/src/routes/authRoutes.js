const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const { registerUser, loginUser, verifyEmail, forgotPassword, resetPassword, getMe } = require('../controllers/authController');
const { validate } = require('../utils/validators');
const { protect } = require('../middleware/authMiddleware');
const rateLimit = require('express-rate-limit');

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 10, 
    message: 'Too many login attempts, please try again later'
});

router.post('/register', [
    check('name', 'Name is required').not().isEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password must be 6 or more characters').isLength({ min: 6 })
], validate, registerUser);

router.post('/login', loginLimiter, loginUser);
router.get('/verify-email', verifyEmail);
router.post('/forgot-password', loginLimiter, [
    check('email', 'Valid email required').isEmail()
], validate, forgotPassword);

router.post('/reset-password', [
    check('token', 'Token required').exists(),
    check('newPassword', 'New password must be 6+ chars').isLength({ min: 6 })
], validate, resetPassword);

router.get('/me', protect, getMe);

module.exports = router;
