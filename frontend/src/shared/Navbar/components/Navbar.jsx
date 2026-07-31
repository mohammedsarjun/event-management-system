import { useState, useMemo } from "react";
import "./Navbar.css";
import useCreateUser from "../hooks/useCreateUser";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../../../store/userSlice";
import { saveSelectedUser } from "../../../../utils/saveSelectedUser";
import DropdownMenu from "../../../ui/DropdownMenu";
import List from "../../../ui/Lists";
import Lists from "../../../ui/Lists";
const Navbar = () => {
  const [isDropdownActive, setIsDropDownActive] = useState(false);
  const [userName, setUserName] = useState();
  const { createUser, isAddUserDisabled } = useCreateUser();
  let reduxUsers = useSelector((state) => state.users.users);
  const selectedUserId = useSelector((state) => state.users.selectedUser);
  const dispatch = useDispatch();

  const users = useMemo(
    () =>
      reduxUsers.map(({ userId, name, ...rest }) => ({
        ...rest,
        value: name,
        itemId: userId,
      })),
    [reduxUsers],
  );

  const selectedUser = users.find((user) => user.itemId == selectedUserId);

  const handleSelectUser = (user) => {
    saveSelectedUser(user.itemId);
    dispatch(setSelectedUser(user.itemId));
    setIsDropDownActive((prev) => !prev);
  };

  const handleDropdownToggle = () => {
    setIsDropDownActive((prev) => !prev);
  };

  const handleAddUserSubmit = async () => {
    await createUser(userName, setUserName);
  };

  return (
    <div className="navbar-wrap">
      <div className="nav-left">
        <h1 className="navbar-logo">Event Management System</h1>
      </div>
      <div className="nav-right">
        <DropdownMenu
          title={selectedUser ? selectedUser.value : "Select"}
          handleDropdownClick={handleDropdownToggle}
          isDropdownActive={isDropdownActive}
          closeDropdown={handleDropdownToggle}
        >
          <Lists
            data={users}
            placeholder="Search"
            onClick={handleSelectUser}
            fallbackData="No User Found"
            selected={selectedUserId}
          />
          <div className="add-user">
            <input
              type="text"
              placeholder="Enter User Name"
              className=""
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />

            <button
              onClick={handleAddUserSubmit}
              disabled={isAddUserDisabled}
              className={`${isAddUserDisabled ? "disabled" : ""}`}
            >
              Add User
            </button>
          </div>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default Navbar;
