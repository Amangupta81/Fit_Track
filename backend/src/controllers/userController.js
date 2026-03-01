const Workout = require('../model/Workout');
const Sleep = require('../model/SleepLog');

exports.getUserStats = async (req, res) => {
  try {
    const userId = req.user._id;
    console.log("Fetching stats for user:", userId);

    const workouts = await Workout.find({ userId });
    const totalWorkoutTime = workouts.reduce((sum, w) => sum + w.duration, 0);
    const averageWorkoutTime = workouts.length ? (totalWorkoutTime / workouts.length).toFixed(1) : 0;

    const workoutDistribution = {};
    workouts.forEach(w => {
      workoutDistribution[w.type] = (workoutDistribution[w.type] || 0) + w.duration;
    });

    const sleepLogs = await Sleep.find({ userId });
    const totalSleepTime = sleepLogs.reduce((sum, s) => sum + s.hours, 0);
    const averageSleepTime = sleepLogs.length ? (totalSleepTime / sleepLogs.length).toFixed(1) : 0;

    return res.json({
      averageWorkoutTime,
      averageSleepTime,
      workoutDistribution,
    });

  } catch (err) {
    console.error("Stats fetch failed:", err);
    return res.status(500).json({ error: 'Internal Server Error', details: err.message });
  }
};
