import React, { useEffect, useState } from "react";
import axios from "axios";
import UserNavbar from "../layout/UserNavbar";
import UserFooter from "../layout/UserFooter";
import { serverEndpoint } from "../config/config";

const WorkoutTracker = () => {
  const [workoutType, setWorkoutType] = useState("");
  const [duration, setDuration] = useState("");
  const [workoutDate, setWorkoutDate] = useState("");
  const [logs, setLogs] = useState([]);
  const [averageDuration, setAverageDuration] = useState(0);

  const fetchLogs = async () => {
    try {
      const res = await axios.get(`${serverEndpoint}/workout`, {
        withCredentials: true,
      });
      const workouts = res.data.workoutLogs || res.data; // adjust depending on your backend response
      setLogs(workouts);

      if (workouts.length > 0) {
        const total = workouts.reduce(
          (sum, log) => sum + parseFloat(log.duration),
          0
        );
        setAverageDuration((total / workouts.length).toFixed(2));
      } else {
        setAverageDuration(0);
      }
    } catch (err) {
      console.error("Failed to fetch workouts:", err);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!workoutType || !duration || !workoutDate) {
      alert("Please fill in all fields");
      return;
    }

    try {
      await axios.post(
        `${serverEndpoint}/workout`,
        {
          type: workoutType,
          duration,
          date: workoutDate,
        },
        { withCredentials: true }
      );
      setWorkoutType("");
      setDuration("");
      setWorkoutDate("");
      fetchLogs();
    } catch (err) {
      console.error("Error logging workout:", err);
      alert("Failed to log workout");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${serverEndpoint}/workout/${id}`, {
        withCredentials: true,
      });
      fetchLogs();
    } catch (err) {
      console.error("Error deleting workout:", err);
      alert("Failed to delete workout");
    }
  };

  return (
    <>
      <UserNavbar />
      <section className="container py-5 min-vh-100">
        <h2 className="text-center mb-4">Workout Tracker</h2>

        <form onSubmit={handleSubmit} className="mb-4">
          <div className="mb-3">
            <label className="form-label">Workout Type</label>
            <select
              className="form-select"
              value={workoutType}
              onChange={(e) => setWorkoutType(e.target.value)}
              required
            >
              <option value="">Select type</option>
              <option>Cardio</option>
              <option>Strength</option>
              <option>Flexibility</option>
              <option>HIIT</option>
              <option>Yoga</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Duration (mins)</label>
            <input
              type="number"
              className="form-control"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              min="1"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Workout Date</label>
            <input
              type="date"
              className="form-control"
              value={workoutDate}
              onChange={(e) => setWorkoutDate(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-dark w-100">
            Add Workout
          </button>
        </form>

        <div className="mt-5">
          <h4 className="mb-3">Workout History</h4>
          <ul className="list-group">
            {logs.length ? logs.map((log) => (
              <li
                key={log._id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{log.type}</strong> — {log.duration} mins
                  <br />
                  <small className="text-muted">
                    {new Date(log.date).toLocaleDateString()}
                  </small>
                </div>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(log._id)}
                >
                  Delete
                </button>
              </li>
            )) : (
              <li className="list-group-item text-muted">
                No workout logs available.
              </li>
            )}
          </ul>
        </div>

        <div className="mt-4 text-center">
          <h5>Average Workout Duration: {averageDuration} mins</h5>
        </div>
      </section>
      <UserFooter />
    </>
  );
};

export default WorkoutTracker;
