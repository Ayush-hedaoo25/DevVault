import React, { useState, useEffect, useRef } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useDebounce } from '../../hooks/useDebounce';
import api from '../../api/axios';

const SearchBar = ({ placeholder = 'Search...', inline = false }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const debouncedQuery = useDebounce(query, 400);
  const navigate = useNavigate();
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      setShowDropdown(false);
      return;
    }
    const search = async () => {
      setLoading(true);
      try {
        const [snippets, articles] = await Promise.all([
          api.get(`/snippets?search=${encodeURIComponent(debouncedQuery)}&limit=3`).catch(() => ({ data: { snippets: [] } })),
          api.get(`/articles?search=${encodeURIComponent(debouncedQuery)}&limit=3`).catch(() => ({ data: { articles: [] } })),
        ]);
        const combined = [
          ...(snippets.data?.data || snippets.data?.snippets || []).map(s => ({ ...s, type: 'snippet' })),
          ...(articles.data?.data || articles.data?.articles || []).map(a => ({ ...a, type: 'article' })),
        ];
        setResults(combined);
        setShowDropdown(true);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    };
    search();
  }, [debouncedQuery]);

  const handleSelect = (item) => {
    setQuery('');
    setShowDropdown(false);
    navigate(`/${item.type}s/${item._id}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/explore?q=${encodeURIComponent(query)}`);
      setShowDropdown(false);
    }
  };

  return (
    <div className={`search-bar ${inline ? 'search-bar-inline' : ''}`} ref={ref}>
      <form onSubmit={handleSubmit} className="search-form">
        <FiSearch className="search-icon" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="search-input"
          onFocus={() => query && setShowDropdown(true)}
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            onClick={() => { setQuery(''); setResults([]); setShowDropdown(false); }}
          >
            <FiX />
          </button>
        )}
      </form>
      {showDropdown && (
        <div className="search-dropdown">
          {loading ? (
            <div className="search-loading">Searching...</div>
          ) : results.length > 0 ? (
            <>
              {results.map(item => (
                <button
                  key={item._id}
                  className="search-result-item"
                  onClick={() => handleSelect(item)}
                >
                  <span className={`search-result-type badge-${item.type}`}>{item.type}</span>
                  <span className="search-result-title">{item.title}</span>
                </button>
              ))}
              <button
                className="search-view-all"
                onClick={() => {
                  navigate(`/explore?q=${encodeURIComponent(query)}`);
                  setShowDropdown(false);
                }}
              >
                View all results for "{query}"
              </button>
            </>
          ) : (
            <div className="search-empty">No results for "{query}"</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
