// SleepBarChart.jsx
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

function SleepBarChart({ sleepLogs }) {
  const sleepBarData = sleepLogs?.map(log => ({
    date: log.date.slice(5), // show MM-DD
    hours: log.hours
  })) || [];

  return (
    <div className="card shadow p-4">
      <h5 className="text-center mb-3">Sleep Log (Past Days)</h5>
      {sleepBarData.length === 0 ? (
        <p className="text-center text-muted">No sleep data available.</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={sleepBarData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
            <Tooltip />
            <Bar dataKey="hours" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default SleepBarChart;
