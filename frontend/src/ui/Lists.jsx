import React, { useState } from "react";
import "./styles/Lists.css";
const Lists = ({
className,
  data,
  onClick,
  onSearch,
  placeholder,
  selected,
  fallbackData,
}) => {
  const [search, setSearch] = useState("");
   console.log(selected)
  const selectedArrayId =
    typeof selected == "string"
      ? selected
      : selected.map((user) => user.itemId);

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
      {filteredData.length ? (
        <ul className="list">
          {filteredData.map((item, i) => {
            const isActive =
              selectedArrayId.length && selectedArrayId.includes(item.itemId);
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
      ) : (
        <p style={{ fontSize: "14px", padding: "10px", textAlign: "center" }}>
          {fallbackData}
        </p>
      )}
    </div>
  );
};

export default Lists;
