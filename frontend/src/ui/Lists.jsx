import React, { useState } from "react";
import "./styles/Lists.css";
const Lists = ({
  className,
  data,
  onClick,
  onSearch,
  placeholder,
  selected
}) => {
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    setSearch(e.target.value);
    onSearch && onSearch(e.target.value);
  };

  const filteredData = data
    ? data.filter((item) =>
        item.value.toLowerCase().includes(search.toLowerCase()),
      )
    : [];

  return (
    <div className={`dropdown ${className || ""}`}>
      <input
        type="text"
        placeholder={placeholder}
        className="search"
        value={search}
        onChange={handleSearch}
      />

      <ul className="list">
        {filteredData.map((item, i) => {
          const isActive = selected && selected.includes(item.value);
          return (
            <li
              key={i}
              className={`${isActive ? "active" : ""}`}
              onClick={() => {
                onClick && onClick(item);
              }}
            >
              {item.value}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Lists;
