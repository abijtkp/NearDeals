import { useState } from 'react';
import { Search, MapPin, X } from 'lucide-react';
import './SearchBar.css';

function SearchBar({
    searchTerm,
    setSearchTerm,
    location,
    setLocation,
    onSearch
    }) {


    const [showLocationInput, setShowLocationInput] = useState(false);

    function handleSearch(e) {
        e.preventDefault();
        onSearch();
        setShowLocationInput(false);
    }

    return (
        <form className="search-bar" onSubmit={handleSearch}>
        <div className="search-input-group">
            <Search size={18} />

            <input
            type="text"
            placeholder="What are you looking for?"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>

        <div className="search-location-wrapper">
            <button
            type="button"
            className="location-toggle"
            onClick={() => setShowLocationInput(!showLocationInput)}
            aria-label="Toggle location search"
            >
            {showLocationInput ? (
                <X size={19} />
            ) : location.trim() ? (
                <span className="selected-location">{location}</span>
            ) : (
                <MapPin size={19} />
            )}
            </button>

            {showLocationInput && (
            <div className="location-dropdown">
                <input
                type="text"
                placeholder="Enter location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                autoFocus
                />
            </div>
            )}
        </div>

        <button type="submit" className="search-button">
            Search
        </button>
        </form>
    );
    }

    export default SearchBar;
