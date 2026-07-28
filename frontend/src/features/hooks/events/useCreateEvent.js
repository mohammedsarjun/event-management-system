import toast from "react-hot-toast";
import { toCreateEventRequest } from "../../../mappers/eventMappers";
import { createEvent } from "../../../services/eventService";
import { useState } from "react";

export default function useCreateEvent() {
  const [isSubmitButtonloading, setIsSubmitButtonLoading] = useState(false);
  const create = async (eventData,clearForm) => {
    try {
      setIsSubmitButtonLoading(true);
      const request = toCreateEventRequest(eventData);
      const response = await createEvent(request);
      toast.success("Event Created Successfully");
      return response;
    } catch (err) {
      toast.error(err?.message || "Error Occured");
    } finally {
      setIsSubmitButtonLoading(false);
      clearForm()
    }
  };

  
  return { create, isSubmitButtonloading };
}
