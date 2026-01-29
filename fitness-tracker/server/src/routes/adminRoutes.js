const express = require('express');
const router = express.Router();
const { getAdminStats, getUsers, deleteUser, getLogs, updateUserRole } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/dashboard', protect, admin, getAdminStats);
router.get('/users', protect, admin, getUsers);
router.route('/users/:id')
    .delete(protect, admin, deleteUser);
router.put('/users/:id/role', protect, admin, updateUserRole);
router.get('/logs', protect, admin, getLogs);

module.exports = router;
