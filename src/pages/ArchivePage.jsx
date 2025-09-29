import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getArchivedNotes } from '../utils/local-data';
import NotesList from '../components/NotesList';
import SearchBar from '../components/SearchBar';

function ArchivePage() {
  const [notes, setNotes] = useState(getArchivedNotes);
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  const loadNotes = useCallback(() => {
    const archivedNotes = getArchivedNotes();
    if (keyword) {
      const filteredNotes = archivedNotes.filter(note =>
        note.title.toLowerCase().includes(keyword.toLowerCase())
      );
      setNotes(filteredNotes);
    } else {
      setNotes(archivedNotes);
    }
  }, [keyword]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  return (
    <div className="archive-page">
      <div className="archive-page__header">
        <h1>Arsip Catatan</h1>
        <SearchBar />
      </div>
      <div className="archive-page__body">
        {notes.length ? (
          <NotesList notes={notes} onUpdate={loadNotes} />
        ) : (
          <div className="notes-empty">
            <p>Arsip kosong</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ArchivePage;
