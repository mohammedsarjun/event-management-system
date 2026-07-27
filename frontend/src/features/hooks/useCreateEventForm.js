import { useState } from "react";
import createEventSchema from "../validation/createEventSchema";

export default function useCreateEventForm() {
  const [title, setTitle] = useState("");
  const [profiles, setProfiles] = useState([]);
  const [timezone, setTimezone] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [endTime, setEndTime] = useState(null);
  const [errors, setErrors] = useState({});

  function validate() {
    const result = createEventSchema.safeParse({
      title,
      profiles,
      timezone,
      startDate,
      startTime,
      endDate,
      endTime,
    });

    console.log(profiles)

    if (result.success) {
      setErrors({});
      return { success: true, data: result.data };
    }

    const fieldErrors = {};
    result.error.issues.forEach((issue) => {
      const fieldName = issue.path[0];
      if (!fieldErrors[fieldName]) {
        fieldErrors[fieldName] = issue.message;
      }
    });



    setErrors(fieldErrors);
    return { success: false };
  }

  function submit(onValid) {
    const result = validate();
    if (result.success) {
      onValid && onValid(result.data);
    }
  }

    const clearError = (field) => {
    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };


  return {
    title,
    setTitle,
    profiles,
    setProfiles,
    timezone,
    setTimezone,
    startDate,
    setStartDate,
    startTime,
    setStartTime,
    endDate,
    setEndDate,
    endTime,
    setEndTime,
    errors,
    setErrors,
    submit,
    clearError
  };
}
