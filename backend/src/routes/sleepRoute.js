const express = require("express");
const router = express.Router();
const SleepLog = require("../model/SleepLog");
const { protect } = require("../middleware/authMiddleware");

// @desc    Get all sleep logs for a user
// @route   GET /sleep
// @access  Private
router.get("/", protect, async (req, res) => {
  try {
    const logs = await SleepLog.find({ userId: req.user._id }).sort({ date: -1 });
    res.status(200).json({ sleepLogs: logs });
  } catch (error) {
    console.error("Error fetching sleep logs:", error);
    res.status(500).json({ message: "Server error while fetching sleep logs" });
  }
});

// @desc    Create a new sleep log
// @route   POST /sleep
// @access  Private
router.post("/", protect, async (req, res) => {
  const { date, hours } = req.body;

  if (!date || !hours) {
    return res.status(400).json({ message: "Date and hours are required" });
  }

  try {
    const newLog = new SleepLog({
      userId: req.user._id,
      date,
      hours,
    });

    await newLog.save();
    res.status(201).json({ message: "Sleep log added successfully" });
  } catch (error) {
    console.error("Error adding sleep log:", error);
    res.status(500).json({ message: "Server error while adding sleep log" });
  }
});

// @desc    Delete a sleep log by ID
// @route   DELETE /sleep/:id
// @access  Private
router.delete("/:id", protect, async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "Sleep log ID is required" });
  }

  try {
    const deletedLog = await SleepLog.findOneAndDelete({
      _id: id,
      userId: req.user._id,
    });

    if (!deletedLog) {
      return res.status(404).json({ message: "Sleep log not found or unauthorized" });
    }

    res.status(200).json({ message: "Sleep log deleted successfully" });
  } catch (error) {
    console.error("Error deleting sleep log:", error);
    res.status(500).json({ message: "Server error while deleting sleep log" });
  }
});

module.exports = router;
