const ExerciseLog = require('../models/ExerciseLog');
const Workout = require('../models/Workout');

// @desc    Add exercise log
// @route   POST /api/exercise-logs
// @access  Private
const addExerciseLog = async (req, res) => {
  const { workoutId, exerciseName, sets, reps, weight } = req.body;

  // Verify workout ownership
  const workout = await Workout.findById(workoutId);
  if (!workout) {
      res.status(404);
      throw new Error("Workout not found");
  }

  if(workout.userId.toString() !== req.user._id.toString()){
      res.status(401);
      throw new Error("Not authorized");
  }

  const log = await ExerciseLog.create({
    userId: req.user._id,
    workoutId,
    exerciseName,
    sets,
    reps,
    weight,
  });

  res.status(201).json(log);
};

// @desc    Get logs for a workout
// @route   GET /api/exercise-logs?workoutId=...
// @access  Private
const getExerciseLogs = async (req, res) => {
    const { workoutId } = req.query;
    if(!workoutId){
        res.status(400);
        throw new Error("workoutId required");
    }

    const logs = await ExerciseLog.find({ workoutId, userId: req.user._id });
    res.json(logs);
};

module.exports = {
  addExerciseLog,
  getExerciseLogs,
};
