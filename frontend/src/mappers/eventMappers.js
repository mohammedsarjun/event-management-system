import formatDate from "../lib/date";

export function toCreateEventRequest(formData) {
  return {
    title: formData.title,
    participants: formData.participants.map((p) => p.value),
    timezone: formData.profiles[0],
    startDate: formatDate(formData.startDate),
    endDate: formatDate(formatDate.endDate),
    startHour:startTime.hour,
    startMinute:startTime.minute,
    startMeridiem:startTime.meridiem,
    endHour:endtime.hour,
    endMinute:endtime.minute,
    endMeridiem:endtime.meridiem
  };
}