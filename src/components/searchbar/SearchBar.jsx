import { useEffect, useRef, useState } from "react";
import searchData from "../../data/searchData";
import SuggestionList from "../suggestionlist/SuggestionList";
import useDebounce from "../../hooks/useDebounce";
import "./SearchBar.css";

function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  const debouncedQuery = useDebounce(query, 300);

  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const filtered = searchData.filter((item) =>
      item.toLowerCase().includes(debouncedQuery.toLowerCase())
    );

    setSuggestions(filtered);
  }, [debouncedQuery]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target)
      ) {
        setSuggestions([]);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : prev
      );
    }

    else if (e.key === "ArrowUp") {
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
    }

    else if (e.key === "Enter") {
      if (activeIndex >= 0) {
        setQuery(suggestions[activeIndex]);
        setSuggestions([]);
      }
    }
  };

  const handleSelect = (value) => {
    setQuery(value);
    setSuggestions([]);
  };

  return (
    <div className="search-wrapper" ref={wrapperRef}>
      <input
        type="text"
        placeholder="Search technologies..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        className="search-input"
      />

      <SuggestionList
        suggestions={suggestions}
        query={query}
        activeIndex={activeIndex}
        onSelect={handleSelect}
      />
    </div>
  );
}

export default SearchBar;