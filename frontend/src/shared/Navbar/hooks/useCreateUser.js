import { useState } from "react";

export default function useCreateUser() {
  const [isAddUserDisabled, setIsAddUserDisabled] = useState(false);
  async function createUser(userName, setUserName) {
    try {
      setIsAddUserDisabled(true);
      const userData = { name: userName };
      const response = await createUser(userData);
      toast.success(response.message);
      return response;
    } catch (err) {
      toast.error(err?.message || "Error Occured");
    } finally {
      setIsAddUserDisabled(false);
      setUserName("");
    }
  }

  return {
    createUser,
    isAddUserDisabled,
    setIsAddUserDisabled,
  };
}
