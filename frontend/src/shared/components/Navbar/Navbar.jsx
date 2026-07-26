import React, { useState } from "react";
import "./Navbar.css";
import Lists from "../../../ui/Lists";
import DropdownMenu from "../../../ui/DropdownMenu";
import { createUser } from "../../../services/userService";
import toast from "react-hot-toast";

const dropdownData = [
  { value: "Anuj", isActive: true },
  { value: "Alpha" },
  { value: "Beta" },
];

const Navbar = () => {
  const [isDropdownActive, setIsDropDownActive] = useState(false);
  const [userName, setUserName] = useState();
  const [isAddUserDisabled,setIsAddUserDisabled]=useState(false)
  const handleDropdownClick = () => {
    setIsDropDownActive(isDropdownActive ? false : true);
  };

  const closeDropdown = () => {
    setIsDropDownActive(false);
  };

  async function handleAddUserSubmit() {
    try {
      setIsAddUserDisabled(true)
      const userData = { name: userName };
      const response = await createUser(userData);
      toast.success(response.message)
    } catch (err) {
      toast.error(err?.message || "Error Occured")
    }finally{
      setIsAddUserDisabled(false)
      setUserName("")
    }
  }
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
              onChange={(e) => setUserName(e.target.value)}
            />

            <button onClick={handleAddUserSubmit} disabled={isAddUserDisabled} className={`${isAddUserDisabled?"disabled":""}`}>Add User</button>
          </div>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default Navbar;
