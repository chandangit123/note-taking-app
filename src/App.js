import React, { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    const storedTheme = localStorage.getItem("darkMode") === "true";
    setNotes(storedNotes);
    setDarkMode(storedTheme);
  }, []);

  // Save to localStorage whenever notes or theme changes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
    localStorage.setItem("darkMode", darkMode);
  }, [notes, darkMode]);

  // Add note
  const addNote = (text) => {
    setNotes([...notes, { id: Date.now(), text }]);
  };

  // Delete note
  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  // Edit note
  const editNote = (id, newText) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, text: newText } : note
      )
    );
  };

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="header">
        <h1>📝 My Notes</h1>
        <div className="header-actions">
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </div>

      <NoteForm addNote={addNote} />

      <NoteList
        notes={notes.filter((note) =>
          note.text.toLowerCase().includes(search.toLowerCase())
        )}
        deleteNote={deleteNote}
        editNote={editNote}
      />
    </div>
  );
}
