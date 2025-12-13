import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const addTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  const toggleComplete = (index) => {
    const updatedTasks = tasks.map((t, i) =>
      i === index ? { ...t, completed: !t.completed } : t
    );
    setTasks(updatedTasks);
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const startEditing = (index) => {
    setEditIndex(index);
    setEditText(tasks[index].text);
  };

  const saveEdit = (index) => {
    if (editText.trim() === "") return;
    const updatedTasks = tasks.map((t, i) =>
      i === index ? { ...t, text: editText } : t
    );
    setTasks(updatedTasks);
    setEditIndex(null);
    setEditText("");
  };

  const cancelEdit = () => {
    setEditIndex(null);
    setEditText("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          📝 To-Do List
        </h1>

        {/* Input Section */}
        <div className="flex gap-2 mb-5">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a new task..."
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center">No tasks yet. Add one!</p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((t, i) => (
              <li
                key={i}
                className="flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition p-3 rounded-lg border border-gray-200"
              >
                {editIndex === i ? (
                  <>
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                    <div className="flex gap-2 ml-2">
                      <button
                        onClick={() => saveEdit(i)}
                        className="text-green-600 hover:text-green-700 font-semibold"
                        title="Save"
                      >
                        💾
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="text-gray-500 hover:text-gray-600 font-semibold"
                        title="Cancel"
                      >
                        ✖
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <span
                      onClick={() => toggleComplete(i)}
                      className={`flex-1 cursor-pointer text-gray-700 ${
                        t.completed ? "line-through text-gray-400" : ""
                      }`}
                    >
                      {t.text}
                    </span>
                    <div className="flex gap-3 ml-2">
                      <button
                        onClick={() => startEditing(i)}
                        className="text-blue-500 hover:text-blue-600 transition"
                        title="Edit"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => removeTask(i)}
                        className="text-red-500 hover:text-red-600 transition"
                        title="Delete"
                      >
                        ❌
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-6">
          Made with ❤️ using{" "}
          <span className="text-blue-500 font-semibold">React.js</span> &{" "}
          <span className="text-purple-500 font-semibold">TailwindCSS</span>
        </p>
      </div>
    </div>
  );
}

export default App;
