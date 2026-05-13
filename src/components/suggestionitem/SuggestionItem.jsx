import "./SuggestionItem.css";

function SuggestionItem({
  item,
  query,
  isActive,
  onClick,
}) {
  const startIndex = item
    .toLowerCase()
    .indexOf(query.toLowerCase());

  const endIndex = startIndex + query.length;

  return (
    <li
      className={`suggestion-item ${
        isActive ? "active" : ""
      }`}
      onClick={onClick}
    >
      {item.substring(0, startIndex)}

      <span className="highlight">
        {item.substring(startIndex, endIndex)}
      </span>

      {item.substring(endIndex)}
    </li>
  );
}

export default SuggestionItem;