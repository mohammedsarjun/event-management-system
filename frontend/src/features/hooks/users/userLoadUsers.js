import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getAllUsers } from "../../../services/userService";
import { setSelectedUser, setUser } from "../../../store/userSlice";
import toast from "react-hot-toast";

export default function useLoadUsers() {
  const dispatch = useDispatch();

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const response = await getAllUsers();
        let users = response.data;
        const selectedUserId = localStorage.getItem("selectedUser");
        const selectedUser = users.find(
          (user) => user.userId == selectedUserId,
        );

        if (selectedUser) {
          dispatch(setSelectedUser(selectedUser.userId));
        } else {
          localStorage.removeItem("selectedUser");
        }

        console.log(users)

        dispatch(setUser(users));
      } catch (err) {
        toast.error(err.message || "Error occurred");
      }
    };

    loadUsers();
  }, [dispatch]);
}
