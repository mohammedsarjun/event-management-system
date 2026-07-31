import formatDate from "../lib/date";

export function toEventRequest(formData, userId) {
  return {
    userId,
    title: formData.title,
    participants: formData.profiles.map((p) => p.itemId),
    timezone: formData.timezone,
    startDate: formatDate(formData.startDate),
    endDate: formatDate(formData.endDate),
    startHour: formData.startTime.hour,
    startMinute: formData.startTime.minute,
    startMeridiem: formData.startTime.meridiem,
    endHour: formData.endTime.hour,
    endMinute: formData.endTime.minute,
    endMeridiem: formData.endTime.meridiem,
  };
}
