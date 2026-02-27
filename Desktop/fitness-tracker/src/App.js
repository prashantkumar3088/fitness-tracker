import React, { useEffect, useState } from "react";
import WorkoutTracker from "./components/WorkoutTracker";
import "./index.css";

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  return (
    <div className={`app ${theme}`}>
      <WorkoutTracker theme={theme} onToggleTheme={toggleTheme} />
    </div>
  );
}

export default App;
