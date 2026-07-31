import { useState } from "react";
import toast from "react-hot-toast";
import { toEventRequest } from "../../../mappers/eventMappers";
import { createEvent } from "../../../services/eventService";
import { useEventStore } from "./useEventStore";

export default function useCreateEvent() {
  const [isSubmitButtonloading, setIsSubmitButtonLoading] = useState(false);
  const { addEvent } = useEventStore();
  const create = async (eventData, clearForm) => {
    try {
      setIsSubmitButtonLoading(true);
      const request = toEventRequest(eventData);
      const response = await createEvent(request);
      const event = response.data;
      addEvent(event);
      toast.success("Event Created Successfully");
      return response;
    } catch (err) {
      toast.error(err?.message || "Error Occured");
    } finally {
      setIsSubmitButtonLoading(false);
      clearForm();
    }
  };

  return { create, isSubmitButtonloading };
}
