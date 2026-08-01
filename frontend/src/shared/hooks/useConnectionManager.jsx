

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setServerReachable } from "../../store/connectionSlice";
import axiosInstance from "../../lib/axios";
import { API_ROUTES } from "../../lib/apiRoutes";

export default function useConnectionManager() {
  const dispatch = useDispatch();

  const isServerReachable = useSelector(
    (state) => state.connection.isServerReachable
  );

  useEffect(() => {
    if (isServerReachable) return;

    const interval = setInterval(async () => {
      try {
        await axiosInstance.get(API_ROUTES.connection.checkHealth);
        dispatch(setServerReachable(true));
        clearInterval(interval);
        window.location.reload()
      } catch (error) {
    
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isServerReachable, dispatch]);
}