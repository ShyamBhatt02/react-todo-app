import React, { useState } from "react";
import { Pencil, Trash2, CheckCircle, Circle } from "lucide-react";

export default function TodoItem({ todo, toggleComplete, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleEdit = () => {
    editTodo(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 shadow-sm hover:shadow-md transition duration-150">
      <div
        className={`flex items-center gap-2 cursor-pointer ${
          todo.completed ? "line-through text-gray-400" : ""
        }`}
        onClick={() => toggleComplete(todo.id)}
      >
        {todo.completed ? (
          <CheckCircle className="text-green-500" />
        ) : (
          <Circle className="text-gray-400" />
        )}
        {isEditing ? (
          <input
            className="border rounded px-2 py-1 text-sm"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
        ) : (
          <span>{todo.text}</span>
        )}
      </div>
      <div className="flex items-center gap-2">
        {isEditing ? (
          <button
            onClick={handleEdit}
            className="text-green-500 hover:text-green-700 transition"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-500 hover:text-blue-700 transition"
          >
            <Pencil size={18} />
          </button>
        )}
        <button
          onClick={() => deleteTodo(todo.id)}
          className="text-red-500 hover:text-red-700 transition"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
