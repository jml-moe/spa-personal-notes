import React from 'react';
import { Link } from 'react-router-dom';
import { deleteNote, archiveNote, unarchiveNote, formatDate } from '../utils/local-data';
import { MdDelete, MdArchive, MdUnarchive } from 'react-icons/md';

function NoteItem({ note, onUpdate }) {
  const handleDelete = (event) => {
    event.preventDefault();
    event.stopPropagation();
    
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      deleteNote(note.id);
      if (onUpdate) {
        onUpdate(); // Callback to update parent component
      }
    }
  };

  const handleArchive = (event) => {
    event.preventDefault();
    event.stopPropagation();
    
    if (note.archived) {
      unarchiveNote(note.id);
    } else {
      archiveNote(note.id);
    }
    if (onUpdate) {
      onUpdate(); // Callback to update parent component
    }
  };

  // Truncate body text for preview and strip HTML tags
  const truncateText = (htmlText, maxLength = 100) => {
    // Strip HTML tags for preview
    const textOnly = htmlText.replace(/<[^>]*>/g, '');
    if (textOnly.length <= maxLength) return textOnly;
    return textOnly.substring(0, maxLength) + '...';
  };

  return (
    <div className="note-item">
      <Link to={`/notes/${note.id}`} className="note-item__link">
        <div className="note-item__content">
          <h3 className="note-item__title">{note.title}</h3>
          <p className="note-item__date">{formatDate(note.createdAt)}</p>
          <p className="note-item__body">{truncateText(note.body)}</p>
        </div>
      </Link>
      
      <div className="note-item__actions">
        <button
          className="note-item__archive"
          onClick={handleArchive}
          title={note.archived ? 'Pindah dari arsip' : 'Arsipkan'}
        >
          {note.archived ? <MdUnarchive /> : <MdArchive />}
        </button>
        <button
          className="note-item__delete"
          onClick={handleDelete}
          title="Hapus catatan"
        >
          <MdDelete />
        </button>
      </div>
    </div>
  );
}

export default NoteItem;