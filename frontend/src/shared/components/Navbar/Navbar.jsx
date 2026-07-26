import React, { useState } from "react";
import "./Navbar.css";
import Lists from "../../../ui/Lists";
import DropdownMenu from "../../../ui/DropdownMenu";

const dropdownData = [
  { value: "Anuj", isActive: true },
  { value: "Alpha" },
  { value: "Beta" },
];

const Navbar = () => {
  const [isDropdownActive, setIsDropDownActive] = useState(false);
  const [userName,setUserName]=useState()
  const handleDropdownClick = () => {
    setIsDropDownActive(isDropdownActive ? false : true);
  };

  const closeDropdown = () => {
    setIsDropDownActive(false);
  };

  return (
    <div className="navbar-wrap">
      <div className="nav-left">
        <h1 className="navbar-logo">Event Management System</h1>
      </div>
      <div className="nav-right">
        <DropdownMenu
          title={"Leo"}
          handleDropdownClick={handleDropdownClick}
          isDropdownActive={isDropdownActive}
          closeDropdown={closeDropdown}
        >
          <Lists
            data={dropdownData}
            placeholder="Search"
            onClick={closeDropdown}
          />
          <div className="add-user">
            <input
              type="text"
              placeholder="Enter User Name"
              className=""
              value={userName}
              onChange={(e)=>setUserName(e.target.value)}
            />

            <button>Add User</button>
          </div>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default Navbar;
