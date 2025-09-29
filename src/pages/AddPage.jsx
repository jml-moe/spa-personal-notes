import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNote } from '../utils/local-data';

function AddPage() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const bodyRef = useRef(null);
  const navigate = useNavigate();

  const handleTitleChange = (event) => {
    setTitle(event.target.value);
  };

  const handleBodyChange = (event) => {
    setBody(event.target.innerHTML);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    
    const bodyContent = bodyRef.current ? bodyRef.current.innerHTML : '';
    
    if (!title.trim() || !bodyContent.trim()) {
      alert('Judul dan isi catatan tidak boleh kosong!');
      return;
    }

    addNote({ title: title.trim(), body: bodyContent });
    navigate('/');
  };

  return (
    <div className="add-page">
      <div className="add-page__header">
        <h1>Buat Catatan Baru</h1>
      </div>
      
      <form className="add-page__form" onSubmit={handleSubmit}>
        <div className="add-page__input">
          <label htmlFor="title">Judul</label>
          <input
            type="text"
            id="title"
            className="add-page__input__title"
            placeholder="Masukkan judul catatan..."
            value={title}
            onChange={handleTitleChange}
            required
          />
        </div>
        
        <div className="add-page__input">
          <label htmlFor="body">Isi Catatan</label>
          <div
            ref={bodyRef}
            className="add-page__input__body"
            data-placeholder="Tulis catatan Anda di sini... (Gunakan Ctrl+B untuk bold, Ctrl+I untuk italic)"
            contentEditable
            onInput={handleBodyChange}
            suppressContentEditableWarning={true}
          />
        </div>
        
        <div className="add-page__actions">
          <button
            type="button"
            className="cancel-button"
            onClick={() => navigate('/')}
          >
            Batal
          </button>
          <button type="submit" className="save-button">
            Simpan
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddPage;
