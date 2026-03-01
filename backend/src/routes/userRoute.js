// const express = require('express');
// const User = require('../model/Users');
// const router = express.Router();
// const { getUserStats } = require('../controllers/userController');
// const { protect } = require('../middleware/authMiddleware');
// const Workout = require('../model/Workout');
// const Sleep =require('../model/SleepLog');
// // ✅ Important: define this route first (before /:id)
// // Example: /routes/userRoutes.js or similar

// router.get("/stats", protect, async (req, res) => {
//   try {
//     const userId = req.user._id;

//     // Fetch workouts and sleep logs
//     const workouts = await Workout.find({ user: userId });
//     const sleepData = await Sleep.find({ userId: userId });

//     // Average Workout
//     let totalWorkoutTime = 0;
//     const workoutDistribution = {};

//     workouts.forEach((w) => {
//       totalWorkoutTime += w.duration;
//       workoutDistribution[w.type] = (workoutDistribution[w.type] || 0) + w.duration;
//     });

//     const averageWorkoutTime = workouts.length > 0
//       ? (totalWorkoutTime / workouts.length).toFixed(1)
//       : 0;

//     // Average Sleep
//     let totalSleep = 0;
//     sleepData.forEach((entry) => {
//       totalSleep += entry.hours || 0;
//     });

//     const averageSleepTime = sleepData.length > 0
//       ? (totalSleep / sleepData.length).toFixed(1)
//       : 0;

//     return res.json({
//       averageWorkoutTime,
//       averageSleepTime,
//       workoutDistribution
//     });
//   } catch (err) {
//     console.error("Error fetching stats:", err);
//     res.status(500).json({ error: "Failed to fetch stats" });
//   }
// });



// // Dynamic user ID route — must come after /stats
// router.get('/:id', async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id).select('name');
//     if (!user) return res.status(404).json({ message: 'User not found' });
//     res.json(user);
//   } catch (error) {
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router;

const express = require('express');
const User = require('../model/Users');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const Workout = require('../model/Workout');
const Sleep = require('../model/SleepLog');

// ✅ GET /stats route — with sleepLogs included
router.get("/stats", protect, async (req, res) => {
  try {
    const userId = req.user._id;

    // Fetch workouts and sleep logs
    const workouts = await Workout.find({ user: userId });
    const sleepData = await Sleep.find({ userId: userId }).sort({ date: 1 }).lean(); // added sort

    // Average Workout
    let totalWorkoutTime = 0;
    const workoutDistribution = {};

    workouts.forEach((w) => {
      totalWorkoutTime += w.duration;
      workoutDistribution[w.type] = (workoutDistribution[w.type] || 0) + w.duration;
    });

    const averageWorkoutTime = workouts.length > 0
      ? (totalWorkoutTime / workouts.length).toFixed(1)
      : 0;

    // Average Sleep
    let totalSleep = 0;
    sleepData.forEach((entry) => {
      totalSleep += entry.hours || 0;
    });

    const averageSleepTime = sleepData.length > 0
      ? (totalSleep / sleepData.length).toFixed(1)
      : 0;

    // ✅ Prepare daily sleep logs for bar chart
    const sleepLogs = sleepData.map(entry => ({
      date: entry.date,
      hours: entry.hours
    }));

    return res.json({
      averageWorkoutTime,
      averageSleepTime,
      workoutDistribution,
      sleepLogs // 👈 send sleep logs for bar chart
    });
  } catch (err) {
    console.error("Error fetching stats:", err);
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

// Dynamic user ID route — must come after /stats
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('name');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
