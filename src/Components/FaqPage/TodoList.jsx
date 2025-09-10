import React, { useState } from "react";

const TodoList = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // Add Task
  const handleAddTask = () => {
    if (newTask.trim() === "") return;
    setTasks([
      ...tasks,
      { id: Date.now(), text: newTask, completed: false }
    ]);
    setNewTask("");
  };

  // Delete Task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Mark Complete
  const handleToggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Start Edit Task
  const handleEditTask = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  // Save Edited Task
  const handleSaveTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editText } : task
      )
    );
    setEditId(null);
    setEditText("");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4 text-center">To-Do List</h1>

      <div className="flex mb-4">
        <input
          type="text"
          className="border p-2 flex-grow rounded-l"
          placeholder="Add new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 rounded-r hover:bg-blue-600"
          onClick={handleAddTask}
        >
          Add
        </button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between mb-2 p-2 border rounded"
          >
            {editId === task.id ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="border p-1 flex-grow rounded"
              />
            ) : (
              <span
                className={`flex-grow ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                {task.text}
              </span>
            )}

            <div className="flex gap-2">
              {editId === task.id ? (
                <button
                  className="bg-green-500 text-white px-2 rounded hover:bg-green-600"
                  onClick={() => handleSaveTask(task.id)}
                >
                  Save
                </button>
              ) : (
                <button
                  className="bg-yellow-500 text-white px-2 rounded hover:bg-yellow-600"
                  onClick={() => handleEditTask(task.id, task.text)}
                >
                  Edit
                </button>
              )}

              <button
                className={`px-2 rounded ${
                  task.completed
                    ? "bg-gray-500 hover:bg-gray-600 text-white"
                    : "bg-green-400 hover:bg-green-500 text-white"
                }`}
                onClick={() => handleToggleComplete(task.id)}
              >
                {task.completed ? "Undo" : "Done"}
              </button>

              <button
                className="bg-red-500 text-white px-2 rounded hover:bg-red-600"
                onClick={() => handleDeleteTask(task.id)}
              >
                Delete
              </button>
              <button className="bg-red-500 text-white px-2 rounded hover:bg-red-600">
                
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
