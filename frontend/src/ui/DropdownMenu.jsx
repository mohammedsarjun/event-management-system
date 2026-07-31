import { useEffect, useRef } from "react";
import "./styles/DropdownMenu.css";
const DropdownMenu = ({
  title,
  handleDropdownClick,
  isDropdownActive,
  children,
  closeDropdown,
}) => {
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!isDropdownActive) return;

    const handleClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        closeDropdown && closeDropdown();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownActive, closeDropdown]);

  return (
    <div className="dropdown-wrap" ref={wrapRef}>
      <div className="dropdown-btn" onClick={handleDropdownClick}>
        <p>{title}</p>
        <img src="/icons/up-down-arrow.png" alt="" />
      </div>
      {isDropdownActive ? (
        <div className="under-dropdown-btn">{children}</div>
      ) : (
        <></>
      )}
    </div>
  );
};

export default DropdownMenu;
