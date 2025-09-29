import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getActiveNotes } from '../utils/local-data';
import NotesList from '../components/NotesList';
import SearchBar from '../components/SearchBar';

function HomePage() {
  const [notes, setNotes] = useState(getActiveNotes);
  const [searchParams] = useSearchParams();
  const keyword = searchParams.get('keyword') || '';

  const loadNotes = useCallback(() => {
    const activeNotes = getActiveNotes();
    if (keyword) {
      const filteredNotes = activeNotes.filter(note =>
        note.title.toLowerCase().includes(keyword.toLowerCase())
      );
      setNotes(filteredNotes);
    } else {
      setNotes(activeNotes);
    }
  }, [keyword]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  return (
    <div className="home-page">
      <div className="home-page__header">
        <h1>Catatan Aktif</h1>
        <SearchBar />
      </div>
      <div className="home-page__body">
        {notes.length ? (
          <NotesList notes={notes} onUpdate={loadNotes} />
        ) : (
          <div className="notes-empty">
            <p>Tidak ada catatan</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomePage;
