import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MdNoteAdd, MdHome, MdArchive } from 'react-icons/md';
import { FaStickyNote } from 'react-icons/fa';

function NavigationBar() {
  const location = useLocation();

  return (
    <nav className="navigation">
      <div className="navigation__brand">
        <Link to="/" className="navigation__logo">
          <FaStickyNote /> Personal Notes
        </Link>
      </div>
      
      <ul className="navigation__menu">
        <li className={location.pathname === '/' ? 'active' : ''}>
          <Link to="/"><MdHome /> Beranda</Link>
        </li>
        <li className={location.pathname === '/archive' ? 'active' : ''}>
          <Link to="/archive"><MdArchive /> Arsip</Link>
        </li>
        <li className={location.pathname === '/notes/new' ? 'active' : ''}>
          <Link to="/notes/new" className="add-note-btn"><MdNoteAdd /> Tambah Catatan</Link>
        </li>
      </ul>
    </nav>
  );
}

export default NavigationBar;
