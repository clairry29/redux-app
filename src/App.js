import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "./redux/taskSlice";

export default function App() {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.tasks.list);

  const handleAddTask = () => {
    if (!task.trim()) return;
    dispatch(addTask(task));
    setTask("");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Redux Task App</h1>

      <div>
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleAddTask} style={styles.button}>
          Add Task
        </button>
      </div>

      <ul style={styles.list}>
        {tasks.map((t, i) => (
          <li key={i} style={styles.item}>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    minHeight: "100vh",
    paddingTop: "60px",
    background: "linear-gradient(135deg, #667eea, #764ba2)", // 🌈 background
    fontFamily: "Arial",
  },
  title: {
    color: "white",
    marginBottom: "20px",
  },
  input: {
    padding: "12px",
    width: "220px",
    borderRadius: "8px",
    border: "none",
    outline: "none",
  },
  button: {
    padding: "12px 18px",
    marginLeft: "10px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#ff7e5f", // 🔥 button color
    color: "white",
    fontWeight: "bold",
  },
  list: {
    marginTop: "25px",
    listStyle: "none",
    padding: 0,
  },
  item: {
    backgroundColor: "rgba(255,255,255,0.9)",
    margin: "10px auto",
    width: "250px",
    padding: "10px",
    borderRadius: "8px",
  },
};