import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function WorkoutChart({ workouts }) {
  const today = new Date();
  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(today.getDate() - i);
    return d.toLocaleDateString();
  }).reverse();

  const dailyMinutes = last7Days.map(date =>
    workouts
      .filter(w => w.date === date)
      .reduce((sum, w) => sum + w.duration, 0)
  );

  const data = {
    labels: last7Days,
    datasets: [
      {
        label: 'Minutes Worked Out',
        data: dailyMinutes,
        backgroundColor: '#28a745',
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 10,
        },
      },
    },
  };

  return (
    <div style={{ marginTop: 40 }}>
      <h2 style={{ textAlign: 'center', marginBottom: 10 }}>📈 Weekly Progress</h2>
      <Bar data={data} options={options} />
    </div>
  );
}

export default WorkoutChart;
