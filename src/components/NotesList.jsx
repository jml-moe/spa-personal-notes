import React from 'react';
import NoteItem from './NoteItem';

function NotesList({ notes, onUpdate }) {
  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onUpdate={onUpdate} />
      ))}
    </div>
  );
}

export default NotesList;
