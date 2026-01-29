const express = require('express');
const router = express.Router();
const { createWorkout, getWorkouts, getWorkoutById, deleteWorkout, getTemplates } = require('../controllers/workoutController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getWorkouts)
    .post(protect, createWorkout);

router.get('/templates', protect, getTemplates);

router.route('/:id')
    .get(protect, getWorkoutById)
    .delete(protect, deleteWorkout);

module.exports = router;
