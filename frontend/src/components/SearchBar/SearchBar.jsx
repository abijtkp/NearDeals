
import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import './SearchBar.css';

function SearchBar() {
  const [searchTerm, setSearchTerm] = useState('');

  function handleSearch(e) {
    e.preventDefault();

    console.log('Searching for:', searchTerm);
  }

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <div className="search-input-group">
        <Search size={20} />

        <input
          type="text"
          placeholder="What are you looking for?"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="search-location">
        <MapPin size={20} />
        <span>Location</span>
      </div>

      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
