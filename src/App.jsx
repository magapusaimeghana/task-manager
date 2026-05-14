import { useState } from "react";

function App() {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: task,
      },
    ]);

    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(
      tasks.filter((task) => task.id !== id)
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "auto",
          background: "white",
          padding: "30px",
          borderRadius: "18px",
          boxShadow:
            "0 6px 16px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px",
            color: "#111827",
          }}
        >
          Task Manager
        </h1>

        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "30px",
          }}
        >
          <input
            type="text"
            placeholder="Enter a task"
            value={task}
            onChange={(e) =>
              setTask(e.target.value)
            }
            style={{
              flex: 1,
              padding: "14px",
              borderRadius: "10px",
              border: "1px solid #d1d5db",
              fontSize: "16px",
            }}
          />

          <button
            onClick={addTask}
            style={{
              padding: "14px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Add
          </button>
        </div>

        {tasks.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              color: "#6b7280",
            }}
          >
            No tasks added.
          </p>
        ) : (
          <ul
            style={{
              listStyle: "none",
              padding: 0,
            }}
          >
            {tasks.map((task) => (
              <li
                key={task.id}
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  alignItems: "center",
                  background: "#f9fafb",
                  padding: "15px",
                  borderRadius: "10px",
                  marginBottom: "12px",
                }}
              >
                <span>{task.text}</span>

                <button
                  onClick={() =>
                    deleteTask(task.id)
                  }
                  style={{
                    background: "red",
                    color: "white",
                    border: "none",
                    padding:
                      "8px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;