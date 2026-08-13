import React, { useState } from "react";
import "./app.css";
function App() {
  // All tasks are stored here
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn React",
      status: "todo",
    },
    {
      id: 2,
      title: "Build website",
      status: "progress",
    },
    {
      id: 3,
      title: "Submit project",
      status: "done",
    },
  ]);

  // Input value
  const [taskInput, setTaskInput] = useState("");

  // ADD TASK
  function addTask(e) {
    e.preventDefault();

    if (taskInput.trim() === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      title: taskInput,
      status: "todo",
    };

    setTasks([...tasks, newTask]);

    setTaskInput("");
  }

  // DELETE TASK
  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  // MOVE TASK
  function moveTask(id, newStatus) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );
  }

  // Get tasks for each column
  const todoTasks = tasks.filter(
    (task) => task.status === "todo"
  );

  const progressTasks = tasks.filter(
    (task) => task.status === "progress"
  );

  const doneTasks = tasks.filter(
    (task) => task.status === "done"
  );

  return (
    <div className="app">

      {/* HEADER */}

      <header>
        <div>
          <h1>Kanban Board</h1>
          <p>Manage your tasks easily</p>
        </div>
      </header>

      {/* ADD TASK */}

      <form className="add-form" onSubmit={addTask}>

        <input
          type="text"
          placeholder="Enter a new task..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
        />

        <button type="submit">
          + Add Task
        </button>

      </form>

      {/* BOARD */}

      <div className="board">

        {/* TO DO */}

        <div className="column">

          <div className="column-header todo-header">
            <h2>To Do</h2>
            <span>{todoTasks.length}</span>
          </div>

          <div className="tasks">

            {todoTasks.map((task) => (

              <div className="task" key={task.id}>

                <h3>{task.title}</h3>

                <div className="buttons">

                  <button
                    onClick={() =>
                      moveTask(task.id, "progress")
                    }
                  >
                    Start →
                  </button>

                  <button
                    className="delete"
                    onClick={() =>
                      deleteTask(task.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

            {todoTasks.length === 0 && (
              <p className="empty">
                No tasks
              </p>
            )}

          </div>

        </div>

        {/* IN PROGRESS */}

        <div className="column">

          <div className="column-header progress-header">
            <h2>In Progress</h2>
            <span>{progressTasks.length}</span>
          </div>

          <div className="tasks">

            {progressTasks.map((task) => (

              <div className="task" key={task.id}>

                <h3>{task.title}</h3>

                <div className="buttons">

                  <button
                    onClick={() =>
                      moveTask(task.id, "todo")
                    }
                  >
                    ← Back
                  </button>

                  <button
                    onClick={() =>
                      moveTask(task.id, "done")
                    }
                  >
                    Done →
                  </button>

                  <button
                    className="delete"
                    onClick={() =>
                      deleteTask(task.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

            {progressTasks.length === 0 && (
              <p className="empty">
                No tasks
              </p>
            )}

          </div>

        </div>

        {/* DONE */}

        <div className="column">

          <div className="column-header done-header">
            <h2>Done</h2>
            <span>{doneTasks.length}</span>
          </div>

          <div className="tasks">

            {doneTasks.map((task) => (

              <div className="task" key={task.id}>

                <h3>{task.title}</h3>

                <div className="buttons">

                  <button
                    onClick={() =>
                      moveTask(task.id, "progress")
                    }
                  >
                    ← Back
                  </button>

                  <button
                    className="delete"
                    onClick={() =>
                      deleteTask(task.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

            {doneTasks.length === 0 && (
              <p className="empty">
                No tasks
              </p>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;