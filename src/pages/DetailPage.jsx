import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getNote, deleteNote, archiveNote, unarchiveNote, formatDate } from '../utils/local-data';
import parse from 'html-react-parser';
import { MdArrowBack, MdDelete, MdArchive, MdUnarchive } from 'react-icons/md';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);

  useEffect(() => {
    const foundNote = getNote(id);
    if (foundNote) {
      setNote(foundNote);
    } else {
      navigate('/404', { replace: true });
    }
  }, [id, navigate]);

  const handleDelete = () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus catatan ini?')) {
      deleteNote(id);
      navigate('/');
    }
  };

  const handleArchive = () => {
    if (note.archived) {
      unarchiveNote(id);
    } else {
      archiveNote(id);
    }
    setNote({ ...note, archived: !note.archived });
  };

  if (!note) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="detail-page">
      <div className="detail-page__header">
        <button className="back-button" onClick={() => navigate(-1)}>
          <MdArrowBack /> Kembali
        </button>
        <div className="detail-page__actions">
          <button 
            className="archive-button"
            onClick={handleArchive}
          >
            {note.archived ? <MdUnarchive /> : <MdArchive />}
            {note.archived ? 'Pindah dari Arsip' : 'Arsipkan'}
          </button>
          <button 
            className="delete-button"
            onClick={handleDelete}
          >
            <MdDelete /> Hapus
          </button>
        </div>
      </div>
      
      <article className="detail-page__body">
        <h1 className="detail-page__title">{note.title}</h1>
        <p className="detail-page__date">{formatDate(note.createdAt)}</p>
        <div className="detail-page__content">
          {parse(note.body)}
        </div>
      </article>
    </div>
  );
}

export default DetailPage;
