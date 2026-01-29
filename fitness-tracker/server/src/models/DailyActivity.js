const mongoose = require('mongoose');

const dailyActivitySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true }, // Format YYYY-MM-DD for easier querying
  steps: { type: Number, default: 0 },
  caloriesConsumed: { type: Number, default: 0 },
  caloriesBurned: { type: Number, default: 0 },
  waterLiters: { type: Number, default: 0 },
  sleepHours: { type: Number, default: 0 },
}, { timestamps: true });

// Compound index to ensure one activity record per user per day
dailyActivitySchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('DailyActivity', dailyActivitySchema);
