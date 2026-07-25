import React from "react";
import "./styles/Dropdown.css";
const Dropdown = ({ className }) => {
  return (
    <div name="" id="" className={`user-dropdown ${className}`}>
   
        <input
          type="text"
          placeholder="Search Current Profile"
          className="user-search"
        />
  

      <ul className="user-list">
        <li className="active">Anuj</li>
        <li>Alpha</li>
          <li>Alpha</li>
      </ul>

      <div className="add-user">
        <input type="text" placeholder="Enter User Name" />
        <button>Add</button>
      </div>
    </div>
  );
};

export default Dropdown;
