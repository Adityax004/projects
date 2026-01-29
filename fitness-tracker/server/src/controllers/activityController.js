const DailyActivity = require('../models/DailyActivity');

// @desc    Log activity
// @route   POST /api/activity
// @access  Private
const logActivity = async (req, res) => {
  const { date, steps, caloriesConsumed, caloriesBurned, waterLiters, sleepHours } = req.body;
  const targetDate = date || new Date().toISOString().split('T')[0];

  let activity = await DailyActivity.findOne({ userId: req.user._id, date: targetDate });

  if (activity) {
    // Update existing
    activity.steps = steps || activity.steps;
    activity.caloriesConsumed = caloriesConsumed || activity.caloriesConsumed;
    activity.caloriesBurned = caloriesBurned || activity.caloriesBurned;
    activity.waterLiters = waterLiters || activity.waterLiters;
    activity.sleepHours = sleepHours || activity.sleepHours;
    await activity.save();
  } else {
    // Create new
    activity = await DailyActivity.create({
      userId: req.user._id,
      date: targetDate,
      steps,
      caloriesConsumed,
      caloriesBurned,
      waterLiters,
      sleepHours
    });
  }

  res.status(200).json(activity);
};

// @desc    Get activity by date
// @route   GET /api/activity?date=YYYY-MM-DD
// @access  Private
const getActivity = async (req, res) => {
  const { date } = req.query; // If null, maybe return all? Or today?
  
  if(date) {
    const activity = await DailyActivity.findOne({ userId: req.user._id, date });
    if (!activity) {
        return res.json({}); // Return empty object if no data for that date
    }
    return res.json(activity);
  } else {
      // Return last 7 days? Or all? Let's return all for "Progress" charts
      const activities = await DailyActivity.find({ userId: req.user._id }).sort({ date: 1 });
      return res.json(activities);
  }
};

module.exports = {
  logActivity,
  getActivity,
};
