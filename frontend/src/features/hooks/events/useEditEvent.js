import toast from "react-hot-toast";
import { toEventRequest } from "../../../mappers/eventMappers";
import { editEvent } from "../../../services/eventService";
import { useState } from "react";
import { useEventStore } from "./useEventStore";
export default function useEditEvent() {
  const [isSubmitButtonloading, setIsSubmitButtonLoading] = useState(false);
  const { updateEvent } = useEventStore();
  const update = async (eventId, eventData, clearForm) => {
    try {
      setIsSubmitButtonLoading(true);

  
      const request = toEventRequest(eventData);
      const response = await editEvent(eventId, request);
      toast.success("Event Updated Successfully");
      const event = response.data;
      updateEvent(event);
      return response;
    } catch (err) {
      toast.error(err?.message || "Error Occured");
    } finally {
      setIsSubmitButtonLoading(false);
      clearForm();
    }
  };

  return { update, isSubmitButtonloading };
}
