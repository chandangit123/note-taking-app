import React from "react";
import Note from "./Note";

export default function NoteList({ notes, deleteNote, editNote }) {
  return (
    <div className="note-list">
      {notes.length === 0 ? (
        <p>No notes yet!</p>
      ) : (
        notes.map((note) => (
          <Note
            key={note.id}
            note={note}
            deleteNote={deleteNote}
            editNote={editNote}
          />
        ))
      )}
    </div>
  );
}
