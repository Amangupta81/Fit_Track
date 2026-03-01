const express = require("express");
const router = express.Router();
const Workout = require("../model/Workout");
const { protect } = require("../middleware/authMiddleware");

// @route   GET /workout
// @desc    Get all workouts for the logged-in user
router.get("/", protect, async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(workouts);
  } catch (err) {
    console.error("Error fetching workouts:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// @route   POST /workout
// @desc    Add a new workout
router.post("/", protect, async (req, res) => {
  const { date, type, duration } = req.body;

  if (!date || !type || !duration) {
    return res.status(400).json({ message: "Please fill all fields" });
  }

  try {
    const newWorkout = new Workout({
      user: req.user._id,
      date,
      type,
      duration,
    });

    const savedWorkout = await newWorkout.save();
    res.status(201).json(savedWorkout);
  } catch (err) {
    console.error("Error saving workout:", err);
    res.status(500).json({ message: "Failed to save workout" });
  }
});

// @route   DELETE /workout/:id
// @desc    Delete a workout
router.delete("/:id", protect, async (req, res) => {
  try {
    const workout = await Workout.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!workout) {
      return res.status(404).json({ message: "Workout not found" });
    }

    res.json({ message: "Workout deleted" });
  } catch (err) {
    console.error("Error deleting workout:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
