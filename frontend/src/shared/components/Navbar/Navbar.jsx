import React, { use, useState } from "react";
import "./Navbar.css";
import Dropdown from "../../../ui/Dropdown";
const Navbar = () => {
  const [isDropdownActive, setIsDropDownActive] = useState(false);

  const handleDropdownClick = ()=>{
    setIsDropDownActive(isDropdownActive?false:true)
  }
  return (
    <div className="navbar-wrap">
      <div className="nav-left">
        <h1 className="navbar-logo">Event Management System</h1>
      </div>
      <div className="nav-right">
        <div className="dropdown-btn" onClick={handleDropdownClick}>
          <p>Leo</p>
          <img src="/icons/up-down-arrow.png" alt="" />
        </div>
        {isDropdownActive ? (
          <Dropdown className={"under-dropdown-btn"}></Dropdown>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default Navbar;
