import React from 'react';
import { useState } from 'react';

function TodoItem({ todo, onToggle, onDelete, onUpdate }) {

    const [isEditing, setIsEditing] = useState(false);
    const [editedText, setEditedText] = useState(todo.text);

    return (
      <div className="flex items-center justify-between p-3 mb-2 bg-white border rounded shadow-sm">

        {/* LEFT SIDE: checkbox + text / edit input */}
        <div className="flex items-center flex-1 min-w-0 gap-2">

          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo._id)}
            className="w-4 h-4"
          />

          {!isEditing ? (
            <span
              className={`truncate ${todo.completed ? "line-through text-gray-400" : ""}`}
            >
              {todo.text}
            </span>
          ) : (
            <input
              type="text"
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              className="w-full px-2 py-1 text-sm border rounded"
            />
          )}

        </div>

        {/* RIGHT SIDE: actions */}
        <div className="flex items-center gap-3 ml-3 shrink-0">

          {isEditing ? (
            <button
              type="button"
              onClick={() => {
                onUpdate(todo._id, editedText);
                setIsEditing(false);
              }}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Save
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="text-sm text-gray-600 hover:text-gray-800"
            >
              Edit
            </button>
          )}

          <button
            className="text-sm text-red-500 hover:text-red-700"
            onClick={() => onDelete(todo._id)}
          >
            Delete
          </button>

        </div>

      </div>
    );
}

export default TodoItem;