const express = require('express');
const router = express.Router();
const { logActivity, getActivity } = require('../controllers/activityController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getActivity)
    .post(protect, logActivity);

module.exports = router;
