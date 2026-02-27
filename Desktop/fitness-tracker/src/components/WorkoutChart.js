import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function WorkoutChart({ workouts, theme }) {
  const today = new Date();
  const last7Days = [...Array(7)]
    .map((_, i) => {
      const d = new Date();
      d.setDate(today.getDate() - i);
      return d.toLocaleDateString();
    })
    .reverse();

  const dailyMinutes = last7Days.map((date) =>
    workouts
      .filter((workout) => workout.date === date)
      .reduce((sum, workout) => sum + workout.duration, 0)
  );

  const axisColor = theme === "dark" ? "#d1d5db" : "#374151";
  const gridColor = theme === "dark" ? "rgba(209, 213, 219, 0.2)" : "rgba(55, 65, 81, 0.15)";

  const data = {
    labels: last7Days,
    datasets: [
      {
        label: "Minutes Worked Out",
        data: dailyMinutes,
        backgroundColor: "#28a745",
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      x: {
        ticks: {
          color: axisColor,
        },
        grid: {
          color: gridColor,
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          color: axisColor,
          stepSize: 10,
        },
        grid: {
          color: gridColor,
        },
      },
    },
    plugins: {
      legend: {
        labels: {
          color: axisColor,
        },
      },
    },
  };

  return (
    <div style={{ marginTop: 40 }}>
      <h2 style={{ color: "var(--text-primary)", marginBottom: 10, textAlign: "center" }}>
        Weekly Progress
      </h2>
      <Bar data={data} options={options} />
    </div>
  );
}

export default WorkoutChart;
