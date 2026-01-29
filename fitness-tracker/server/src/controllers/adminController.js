const User = require('../models/User');
const Workout = require('../models/Workout');
const AuditLog = require('../models/AuditLog');

// @desc    Get system stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalWorkouts = await Workout.countDocuments();
  const startOfWeek = new Date();
  startOfWeek.setDate(startOfWeek.getDate() - 7);
  const newUsers = await User.countDocuments({ createdAt: { $gte: startOfWeek } });

  res.json({
    totalUsers,
    totalWorkouts,
    newUsers
  });
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  const users = await User.find({}).select('-password');
  res.json(users);
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    await user.deleteOne();
    res.json({ message: 'User removed' });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
const updateUserRole = async (req, res) => {
    const { role } = req.body;
    const user = await User.findById(req.params.id);
    if(user) {
        user.role = role;
        await user.save();
        res.json({ message: 'User role updated' });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
}

// @desc    Get audit logs
// @route   GET /api/admin/logs
// @access  Private/Admin
const getLogs = async (req, res) => {
  const logs = await AuditLog.find({}).populate('userId', 'name email').sort({ timestamp: -1 });
  res.json(logs);
};

module.exports = {
  getAdminStats,
  getUsers,
  deleteUser,
  updateUserRole,
  getLogs
};
