import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { FaDumbbell, FaBed } from 'react-icons/fa';
import { serverEndpoint } from '../config/config';
import UserNavbar from '../layout/UserNavbar';
import UserFooter from '../layout/UserFooter';
import SleepBarChart from './SleepBarChart'; // This should be implemented separately
import './MyStats.css';
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

function MyStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(`${serverEndpoint}/user/stats`, {
          withCredentials: true
        });
        setStats(response.data);
      } catch (error) {
        console.error("Error fetching stats", error);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  if (!stats) {
    return (
      <>
        <UserNavbar />
        <div className="my-stats-container">
          <div className="text-center mt-5">Loading insights...</div>
        </div>
        <UserFooter />
      </>
    );
  }

  const pieData = stats?.workoutDistribution
    ? Object.entries(stats.workoutDistribution).map(([type, value]) => ({
        name: type,
        value
      }))
    : [];

  return (
    <>
      <UserNavbar />

      <div className="my-stats-container container py-5">
        <h2 className="text-center mb-4 fw-bold">📊 My Fitness Insights</h2>

        <div className="row g-4 justify-content-center align-items-start">
          {/* Workout Distribution Pie Chart */}
          <div className="col-md-6">
            <div className="card shadow p-4">
              <h5 className="text-center mb-3">Workout Distribution</h5>
              {pieData.length === 0 ? (
                <p className="text-center text-muted">No workout data to display.</p>
              ) : (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          {/* Average Workout and Sleep Time */}
          <div className="col-md-4">
            <div className="card shadow p-4 mb-4">
              <div className="d-flex align-items-center mb-2">
                <FaDumbbell className="me-2 text-primary" size={24} />
                <h5 className="mb-0">Average Workout Time</h5>
              </div>
              <p className="ms-4 fs-5 text-success">
                {stats.averageWorkoutTime} minutes/day
              </p>
            </div>

            <div className="card shadow p-4">
              <div className="d-flex align-items-center mb-2">
                <FaBed className="me-2 text-info" size={24} />
                <h5 className="mb-0">Average Sleep Time</h5>
              </div>
              <p className="ms-4 fs-5 text-primary">
                {stats.averageSleepTime} hours/day
              </p>
            </div>
          </div>
        </div>

        {/* Sleep Bar Chart */}
        <div className="mt-5">
          <SleepBarChart sleepLogs={stats.sleepLogs} />
        </div>
      </div>

      <UserFooter />
    </>
  );
}

export default MyStats;
