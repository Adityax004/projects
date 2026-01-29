const express = require('express');
const router = express.Router();
const { addExerciseLog, getExerciseLogs } = require('../controllers/exerciseLogController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getExerciseLogs)
    .post(protect, addExerciseLog);

module.exports = router;
