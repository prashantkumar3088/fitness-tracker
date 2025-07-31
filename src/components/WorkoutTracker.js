import WorkoutChart from './WorkoutChart';


import React, { useEffect, useState } from 'react';

function WorkoutTracker() {
  const [workouts, setWorkouts] = useState(() => {
    const saved = localStorage.getItem('workouts');
    return saved ? JSON.parse(saved) : [];
  });

  const [type, setType] = useState('');
  const [duration, setDuration] = useState('');

  useEffect(() => {
    localStorage.setItem('workouts', JSON.stringify(workouts));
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
    setType('');
    setDuration('');
  };

  const handleDeleteWorkout = (id) => {
    setWorkouts(workouts.filter(workout => workout.id !== id));
  };

  const totalDuration = workouts.reduce((sum, w) => sum + w.duration, 0);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🏋️ Fitness Tracker</h1>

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
          <button type="submit" style={styles.addButton}>Add Workout</button>
        </form>
      </div>

      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Workout History</h2>
        {workouts.length === 0 ? (
          <p style={{ color: '#777' }}>No workouts added yet.</p>
        ) : (
          <ul style={styles.list}>
            {workouts.map((workout) => (
              <li key={workout.id} style={styles.listItem}>
                <div>
                  <strong>{workout.type}</strong> - {workout.duration} min
                  <div style={styles.date}>{workout.date}</div>
                </div>
                <button
                  style={styles.deleteButton}
                  onClick={() => handleDeleteWorkout(workout.id)}
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={styles.summaryBox}>
        <h3>Total Time Spent Exercising: <span style={styles.highlight}>{totalDuration} min</span></h3>
      </div>
      <WorkoutChart workouts={workouts} />

    </div>
  );
}

const styles = {
  container: {
    maxWidth: '700px',
    margin: '30px auto',
    padding: '20px',
    fontFamily: 'Segoe UI, sans-serif',
  },
  title: {
    fontSize: '2.5rem',
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333',
  },
  card: {
    background: '#fff',
    padding: '20px',
    marginBottom: '20px',
    borderRadius: '10px',
    boxShadow: '0 0 12px rgba(0,0,0,0.1)',
  },
  sectionTitle: {
    fontSize: '1.4rem',
    marginBottom: '15px',
    color: '#222',
  },
  form: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  input: {
    flex: '1 1 200px',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    fontSize: '16px',
  },
  addButton: {
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  list: {
    listStyle: 'none',
    padding: 0,
  },
  listItem: {
    display: 'flex',
    justifyContent: 'space-between',
    background: '#f9f9f9',
    padding: '10px 15px',
    marginBottom: '10px',
    borderRadius: '8px',
    alignItems: 'center',
  },
  deleteButton: {
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    fontSize: '20px',
  },
  date: {
    fontSize: '12px',
    color: '#888',
  },
  summaryBox: {
    marginTop: '30px',
    textAlign: 'center',
    padding: '15px',
    borderTop: '2px solid #eee',
  },
  highlight: {
    color: '#28a745',
    fontWeight: 'bold',
  }
};

export default WorkoutTracker;
