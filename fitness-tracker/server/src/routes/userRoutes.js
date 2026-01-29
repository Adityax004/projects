const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const User = require('../models/User');

// @desc    Update Profile (Weight/Height/Goal)
// @route   PUT /api/users/profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
    const user = await User.findById(req.user._id);
    if(user){
        user.weightKg = req.body.weightKg || user.weightKg;
        user.heightCm = req.body.heightCm || user.heightCm;
        user.goal = req.body.goal || user.goal;
        
        await user.save();
        res.json({
             _id: user._id,
             name: user.name,
             email: user.email,
             weightKg: user.weightKg,
             heightCm: user.heightCm,
             goal: user.goal,
             bmi: user.weightKg && user.heightCm ? (user.weightKg / ((user.heightCm/100) * (user.heightCm/100))).toFixed(2) : null
        });
    } else {
        res.status(404);
        throw new Error("User not found");
    }
});

module.exports = router;
