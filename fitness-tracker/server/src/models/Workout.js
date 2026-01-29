const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  type: { type: String, enum: ['strength', 'cardio', 'hiit', 'yoga', 'other'], default: 'strength' },
  date: { type: Date, default: Date.now },
  durationMinutes: { type: Number, default: 0 },
  caloriesBurned: { type: Number, default: 0 },
  notes: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Workout', workoutSchema);
