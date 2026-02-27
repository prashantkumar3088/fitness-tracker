import React, { useEffect, useState } from "react";
import WorkoutChart from "./WorkoutChart";

function WorkoutTracker({ theme, onToggleTheme }) {
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem("workouts");
    return saved ? JSON.parse(saved) : [];
  });

  const [type, setType] = useState("");
  const [duration, setDuration] = useState("");

  useEffect(() => {
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  const handleAddWorkout = (e) => {
    e.preventDefault();

    const newWorkout = {
      id: Date.now(),
      type,
      duration: Number(duration),
      date: new Date().toLocaleDateString(),
    };

    setWorkouts([...workouts, newWorkout]);
    setType("");
    setDuration("");
  };

  const handleDeleteWorkout = (id) => {
    setWorkouts(workouts.filter((workout) => workout.id !== id));
  };

  const totalDuration = workouts.reduce((sum, workout) => sum + workout.duration, 0);

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <h1 style={styles.title}>Fitness Tracker</h1>
        <button type="button" onClick={onToggleTheme} style={styles.themeButton}>
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Add Workout</h2>
        <form onSubmit={handleAddWorkout} style={styles.form}>
          <input
            type="text"
            placeholder="Workout Type (e.g. Running)"
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="number"
            placeholder="Duration (min)"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.addButton}>
            Add Workout
          </button>
        </form>
      </div>

      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Workout History</h2>
        {workouts.length === 0 ? (
          <p style={styles.emptyState}>No workouts added yet.</p>
        ) : (
          <ul style={styles.list}>
            {workouts.map((workout) => (
              <li key={workout.id} style={styles.listItem}>
                <div>
                  <strong>{workout.type}</strong> - {workout.duration} min
                  <div style={styles.date}>{workout.date}</div>
                </div>
                <button
                  type="button"
                  style={styles.deleteButton}
                  onClick={() => handleDeleteWorkout(workout.id)}
                  aria-label={`Delete ${workout.type}`}
                >
                  X
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={styles.summaryBox}>
        <h3>
          Total Time Spent Exercising: <span style={styles.highlight}>{totalDuration} min</span>
        </h3>
      </div>

      <WorkoutChart workouts={workouts} theme={theme} />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "30px auto",
    padding: "20px",
    fontFamily: "Segoe UI, sans-serif",
  },
  headerRow: {
    alignItems: "center",
    display: "flex",
    gap: "12px",
    justifyContent: "space-between",
    marginBottom: "24px",
  },
  title: {
    color: "var(--text-primary)",
    fontSize: "2.5rem",
    margin: 0,
  },
  themeButton: {
    backgroundColor: "var(--button-neutral-bg)",
    border: "1px solid var(--border-color)",
    borderRadius: "6px",
    color: "var(--text-primary)",
    cursor: "pointer",
    fontWeight: 600,
    padding: "10px 14px",
  },
  card: {
    background: "var(--surface)",
    borderRadius: "10px",
    boxShadow: "var(--card-shadow)",
    marginBottom: "20px",
    padding: "20px",
  },
  sectionTitle: {
    color: "var(--text-primary)",
    fontSize: "1.4rem",
    marginBottom: "15px",
  },
  form: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },
  input: {
    backgroundColor: "var(--input-bg)",
    border: "1px solid var(--input-border)",
    borderRadius: "6px",
    color: "var(--text-primary)",
    flex: "1 1 200px",
    fontSize: "16px",
    padding: "10px",
  },
  addButton: {
    backgroundColor: "#28a745",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
    padding: "10px 18px",
  },
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    alignItems: "center",
    background: "var(--surface-muted)",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px",
    padding: "10px 15px",
  },
  deleteButton: {
    background: "transparent",
    border: "1px solid transparent",
    borderRadius: "6px",
    color: "var(--danger)",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 700,
    padding: "6px 10px",
  },
  date: {
    color: "var(--text-secondary)",
    fontSize: "12px",
  },
  emptyState: {
    color: "var(--text-secondary)",
  },
  summaryBox: {
    borderTop: "2px solid var(--border-color)",
    marginTop: "30px",
    padding: "15px",
    textAlign: "center",
  },
  highlight: {
    color: "#28a745",
    fontWeight: "bold",
  },
};

export default WorkoutTracker;
