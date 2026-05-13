import SuggestionItem from "../suggestionitem/SuggestionItem";
import "./SuggestionList.css";

function SuggestionList({
  suggestions,
  query,
  activeIndex,
  onSelect,
}) {
  if (!suggestions.length && query) {
    return (
      <div className="no-results">
        No results found
      </div>
    );
  }

  return (
    <ul className="suggestion-list">
      {suggestions.map((item, index) => (
        <SuggestionItem
          key={index}
          item={item}
          query={query}
          isActive={index === activeIndex}
          onClick={() => onSelect(item)}
        />
      ))}
    </ul>
  );
}

export default SuggestionList;