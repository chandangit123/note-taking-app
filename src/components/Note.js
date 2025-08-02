import React, { useState } from "react";

export default function Note({ note, deleteNote, editNote }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(note.text);

  const handleSave = () => {
    if (!newText.trim()) return;
    editNote(note.id, newText);
    setIsEditing(false);
  };

  return (
    <div className="note fade-in">
      {isEditing ? (
        <>
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button onClick={handleSave}>💾</button>
          <button onClick={() => setIsEditing(false)}>❌</button>
        </>
      ) : (
        <>
          <p>{note.text}</p>
          <div>
            <button onClick={() => setIsEditing(true)}>✏️</button>
            <button onClick={() => deleteNote(note.id)}>🗑️</button>
          </div>
        </>
      )}
    </div>
  );
}
