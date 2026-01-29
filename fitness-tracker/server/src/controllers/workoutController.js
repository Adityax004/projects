const Workout = require('../models/Workout');
const ExerciseLog = require('../models/ExerciseLog');
const User = require('../models/User');
const AuditLog = require('../models/AuditLog');
const { startOfDay, differenceInDays } = require('date-fns');

// @desc    Create new workout
// @route   POST /api/workouts
// @access  Private
const createWorkout = async (req, res) => {
  const { title, type, date, durationMinutes, notes } = req.body;

  const workout = await Workout.create({
    userId: req.user._id,
    title,
    type,
    date: date || Date.now(),
    durationMinutes,
    notes,
  });

  // Update Streak Logic
  const user = await User.findById(req.user._id);
  const workoutDate = new Date(workout.date);
  
  // Simple streak logic: check if last workout was yesterday or today
  // If undefined, start streak 1
  // If yesterday, increment
  // If today, do nothing (keep current)
  // If older, reset to 1
  
  if (user.lastWorkoutDate) {
    const lastDate = new Date(user.lastWorkoutDate);
    const diff = differenceInDays(startOfDay(workoutDate), startOfDay(lastDate));

    if (diff === 1) {
        user.currentStreak += 1;
    } else if (diff > 1) {
        user.currentStreak = 1;
    }
    // If diff === 0, same day, ignore
  } else {
    user.currentStreak = 1;
  }
  
  if (user.currentStreak > user.longestStreak) {
    user.longestStreak = user.currentStreak;
  }
  
  user.lastWorkoutDate = workoutDate;
  await user.save();

  await AuditLog.create({
    action: 'CREATE_WORKOUT',
    userId: req.user._id,
    details: `Created workout: ${title}`,
  });

  res.status(201).json(workout);
};

// @desc    Get all workouts
// @route   GET /api/workouts
// @access  Private
const getWorkouts = async (req, res) => {
  const workouts = await Workout.find({ userId: req.user._id }).sort({ date: -1 });
  res.json(workouts);
};

// @desc    Get single workout
// @route   GET /api/workouts/:id
// @access  Private
const getWorkoutById = async (req, res) => {
  const workout = await Workout.findById(req.params.id);

  if (!workout) {
    res.status(404);
    throw new Error('Workout not found');
  }

  if (workout.userId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  // Also fetch exercises
  const exercises = await ExerciseLog.find({ workoutId: workout._id });

  res.json({ ...workout.toObject(), exercises });
};

// @desc    Delete workout
// @route   DELETE /api/workouts/:id
// @access  Private
const deleteWorkout = async (req, res) => {
  const workout = await Workout.findById(req.params.id);

  if (!workout) {
    res.status(404);
    throw new Error('Workout not found');
  }

  if (workout.userId.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await workout.deleteOne();
  await ExerciseLog.deleteMany({ workoutId: workout._id });

  res.json({ message: 'Workout removed' });
};

// @desc    Get Templates
// @route   GET /api/workouts/templates
// @access  Private (Public effectively for all auth users)
const getTemplates = (req, res) => {
    const templates = [
        { title: "Push Day", type: "strength", notes: "Chest, Shoulders, Triceps", exercises: [ { name: "Bench Press", sets: 3, reps: 10 }, { name: "Overhead Press", sets: 3, reps: 12 } ]},
        { title: "Pull Day", type: "strength", notes: "Back, Biceps", exercises: [ { name: "Pull Ups", sets: 3, reps: 8 }, { name: "Barbell Row", sets: 3, reps: 10 } ]},
        { title: "Leg Day", type: "strength", notes: "Quads, Hamstrings, Calves", exercises: [ { name: "Squats", sets: 4, reps: 8 }, { name: "Lunges", sets: 3, reps: 12 } ]},
        { title: "Full Body", type: "strength", notes: "Compound movements", exercises: [ { name: "Deadlift", sets: 3, reps: 5 }, { name: "Squat", sets: 3, reps: 8 }, { name: "Bench Press", sets: 3, reps: 10 } ]},
        { title: "Cardio + Core", type: "cardio", notes: "Run and Abs", exercises: [ { name: "Running", sets: 1, reps: 1 }, { name: "Plank", sets: 3, reps: 60 } ]}
    ]
    res.json(templates);
}

module.exports = {
  createWorkout,
  getWorkouts,
  getWorkoutById,
  deleteWorkout,
  getTemplates
};
