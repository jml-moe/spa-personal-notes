import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MdSearch } from 'react-icons/md';

function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(() => searchParams.get('keyword') || '');

  const handleSearchChange = (event) => {
    const value = event.target.value;
    setKeyword(value);
    
    if (!value.trim()) {
      searchParams.delete('keyword');
    } else {
      searchParams.set('keyword', value);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-bar__input"
        placeholder="Cari catatan berdasarkan judul..."
        value={keyword}
        onChange={handleSearchChange}
      />
      <div className="search-bar__icon">
        <MdSearch />
      </div>
    </div>
  );
}

export default SearchBar;
