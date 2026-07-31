import { useState } from "react";
import { fetchEventLogs } from "../../../services/eventService";
import toast from "react-hot-toast";

function useEventLog() {
  const [logs, setLogs] = useState();
  const fetchLogs = async (eventId) => {
    try {
      const response = await fetchEventLogs(eventId);
      setLogs(response.data);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return {
    fetchLogs,
    logs,
  };
}

export default useEventLog;
