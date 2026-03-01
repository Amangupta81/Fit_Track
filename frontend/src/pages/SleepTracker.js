import { useEffect, useState } from "react";
import axios from "axios";
import { serverEndpoint } from "../config/config";
import { useSelector } from "react-redux";
import UserFooter from "../layout/UserFooter";
import UserNavbar from "../layout/UserNavbar";
import SleepBarChart from "./SleepBarChart";
import "./SleepTracker.css";

function SleepTracker() {
  const userDetails = useSelector((state) => state.userDetails);
  const [sleepData, setSleepData] = useState([]);
  const [date, setDate] = useState("");
  const [hours, setHours] = useState("");
  const [averageSleep, setAverageSleep] = useState(0);
  const [totalLogs, setTotalLogs] = useState(0);

  const fetchSleepData = async () => {
    try {
      const res = await axios.get(`${serverEndpoint}/sleep`, {
        withCredentials: true,
      });
      const logs = res.data.sleepLogs || [];
      // Sort logs by date ascending for the chart
      const sortedLogs = logs.sort((a, b) => new Date(a.date) - new Date(b.date));
      setSleepData(sortedLogs);
      setTotalLogs(logs.length);

      if (logs.length > 0) {
        const totalHours = logs.reduce(
          (sum, log) => sum + parseFloat(log.hours),
          0
        );
        setAverageSleep((totalHours / logs.length).toFixed(1));
      } else {
        setAverageSleep(0);
      }
    } catch (error) {
      console.error("Failed to fetch sleep data", error);
    }
  };

  const addSleepRecord = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${serverEndpoint}/sleep`,
        { date, hours },
        { withCredentials: true }
      );
      setDate("");
      setHours("");
      fetchSleepData();
    } catch (error) {
      console.error("Failed to add record", error);
    }
  };

  const deleteSleepRecord = async (id) => {
    try {
      await axios.delete(`${serverEndpoint}/sleep/${id}`, {
        withCredentials: true,
      });
      fetchSleepData();
    } catch (error) {
      console.error("Failed to delete record", error);
    }
  };

  useEffect(() => {
    fetchSleepData();
  }, []);

  return (
    <div className="sleep-tracker-container">
      <UserNavbar />

      <div className="container">
        <div className="sleep-header">
          <h2><i className="fas fa-moon me-2"></i> Sleep Tracker</h2>
          <p className="text-light opacity-75">Monitor your rest to optimized your health.</p>
        </div>

        <div className="row g-4">
          {/* Left Column: Form and Stats */}
          <div className="col-lg-4">
            {/* Add Record Card */}
            <div className="sleep-card">
              <h4 className="mb-4 text-white"><i className="fas fa-plus-circle me-2"></i> Log Sleep</h4>
              <form onSubmit={addSleepRecord}>
                <div className="mb-3">
                  <label className="form-label">Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Duration (Hours)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    placeholder="e.g. 7.5"
                    min="0"
                    max="24"
                    step="0.1"
                    required
                  />
                </div>
                <button className="btn btn-sleep mt-2" type="submit">
                  Save Record
                </button>
              </form>
            </div>

            {/* Stats Card */}
            <div className="sleep-card text-center">
              <h4 className="mb-4 text-white">Overview</h4>
              <div className="row">
                <div className="col-6 mb-3">
                  <div className="stat-value">{averageSleep}</div>
                  <div className="stat-label">Avg Hours</div>
                </div>
                <div className="col-6 mb-3">
                  <div className="stat-value">{totalLogs}</div>
                  <div className="stat-label">Total Logs</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Chart and History */}
          <div className="col-lg-8">
            {/* Chart Card */}
            <div className="sleep-card">
              <h4 className="mb-4 text-white"><i className="fas fa-chart-bar me-2"></i> 7-Day Trend</h4>
              <SleepBarChart sleepLogs={sleepData.slice(-7)} />
            </div>

            {/* History List */}
            <div className="sleep-card">
              <h4 className="mb-4 text-white"><i className="fas fa-history me-2"></i> Recent Logs</h4>
              {sleepData.length === 0 ? (
                <p className="text-center text-muted">No sleep records found. Start tracking!</p>
              ) : (
                <div className="sleep-history-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {sleepData.slice().reverse().map((record) => (
                    <div key={record._id} className="sleep-list-item">
                      <div>
                        <div className="sleep-date"><i className="far fa-calendar-alt me-2"></i>{record.date}</div>
                        <div className="sleep-hours">{record.hours} hours sleep</div>
                      </div>
                      <button
                        className="btn btn-outline-danger btn-sm rounded-circle"
                        onClick={() => deleteSleepRecord(record._id)}
                        title="Delete Record"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <UserFooter />
    </div>
  );
}

export default SleepTracker;
