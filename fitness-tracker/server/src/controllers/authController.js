const User = require('../models/User');
const EmailVerificationToken = require('../models/EmailVerificationToken');
const PasswordResetToken = require('../models/PasswordResetToken');
const generateToken = require('../utils/generateToken');
const sendEmail = require('../config/mailer');
const AuditLog = require('../models/AuditLog');
const crypto = require('crypto');

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  if (user) {
    // Audit Log
    await AuditLog.create({
        action: 'REGISTER',
        userId: user._id,
        details: `User registered with email ${email}`,
        ipAddress: req.ip
    });

    // Verification Token
    const verificationToken = crypto.randomBytes(32).toString('hex');
    await EmailVerificationToken.create({
        userId: user._id,
        token: verificationToken
    });

    // Send Email
    const verificationUrl = `${process.env.CLIENT_URL}/verify-email?token=${verificationToken}`;
    const message = `Click here to verify your email: <a href="${verificationUrl}">${verificationUrl}</a>`;
    
    try {
        await sendEmail({
            email: user.email,
            subject: 'Verify your email',
            html: message
        });
    } catch (error) {
        console.error("Email send fail", error);
        // Don't fail the registration if email fails, but maybe warn? 
        // For now, we proceed. User can resend.
    }

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
      message: "Registration successful. Please check email to verify account."
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    if (!user.isVerified) {
        res.status(401);
        throw new Error('Please verify your email first');
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      goal: user.goal,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
};

// @desc    Verify Email
// @route   GET /api/auth/verify-email
// @access  Public
const verifyEmail = async (req, res) => {
    const { token } = req.query;
    const tokenDoc = await EmailVerificationToken.findOne({ token });

    if (!tokenDoc) {
        res.status(400);
        throw new Error('Invalid or expired token');
    }

    const user = await User.findById(tokenDoc.userId);
    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }

    user.isVerified = true;
    await user.save();
    
    await EmailVerificationToken.deleteOne({ _id: tokenDoc._id }); // Invalidate token

     // Audit Log
     await AuditLog.create({
        action: 'EMAIL_VERIFIED',
        userId: user._id,
        details: `User verified email`,
        ipAddress: req.ip
    });

    res.status(200).json({ success: true, message: 'Email verified successfully' });
};

// @desc    Forgot Password
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = async (req, res) => {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
        res.status(404);
        throw new Error('User not found');
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    await PasswordResetToken.create({
        userId: user._id,
        token: resetToken,
        expiresAt: Date.now() + 15 * 60 * 1000 // 15 mins
    });

    const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`;
    const message = `Click here to reset your password: <a href="${resetUrl}">${resetUrl}</a>`;

    await sendEmail({
        email: user.email,
        subject: 'Reset Password',
        html: message
    });

    // Audit Log
    await AuditLog.create({
        action: 'FORGOT_PASSWORD_REQUEST',
        userId: user._id,
        details: `Password reset requested`,
        ipAddress: req.ip
    });

    res.status(200).json({ success: true, message: 'Reset link sent to email' });
};

// @desc    Reset Password
// @route   POST /api/auth/reset-password
// @access  Public
const resetPassword = async (req, res) => {
    const { token, newPassword } = req.body;
    const tokenDoc = await PasswordResetToken.findOne({ 
        token, 
        expiresAt: { $gt: Date.now() } 
    });

    if (!tokenDoc) {
        res.status(400);
        throw new Error('Invalid or expired token');
    }

    const user = await User.findById(tokenDoc.userId);
    user.password = newPassword; // Pre-save hook will hash it
    await user.save();

    await PasswordResetToken.deleteOne({ _id: tokenDoc._id });

     // Audit Log
     await AuditLog.create({
        action: 'PASSWORD_RESET',
        userId: user._id,
        details: `Password changed successfully`,
        ipAddress: req.ip
    });

    res.status(200).json({ success: true, message: 'Password reset successful' });
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
    const user = await User.findById(req.user._id).select('-password');
    res.json(user);
};

module.exports = {
  registerUser,
  loginUser,
  verifyEmail,
  forgotPassword,
  resetPassword,
  getMe
};
