import { useState } from "react";
import toast from "react-hot-toast";
import { createUser as createUserApi } from "../../../services/userService";
import { useDispatch } from "react-redux";
import { addUser } from "../../../store/userSlice";
export default function useCreateUser() {
  const [isAddUserDisabled, setIsAddUserDisabled] = useState(false);
  const dispatch = useDispatch();
  async function createUser(userName, setUserName) {
    try {
      setIsAddUserDisabled(true);
      const userData = { name: userName };
      const response = await createUserApi(userData);
      const user = {
        name: response.data.name,
        userId: response.data._id,
      };
      dispatch(addUser(user));

      toast.success(response.message);
      return response;
    } catch (err) {
      toast.error(err?.message || "Error Occured");
    } finally {
      setIsAddUserDisabled(false);
      // setUserName("");
    }
  }

  return {
    createUser,
    isAddUserDisabled,
    setIsAddUserDisabled,
  };
}
