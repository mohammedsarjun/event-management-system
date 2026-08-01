import { useState } from "react";
import { fetchEventLogs } from "../../../services/eventService";
import toast from "react-hot-toast";

function useEventLog() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const fetchLogs = async (eventId) => {
    try {
      setLoading(true);
      const response = await fetchEventLogs(eventId);

      setLogs(response.data);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    fetchLogs,
    logs,
    loading,
  };
}

export default useEventLog;
