import { format } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";
export default function formatDate(date) {
  return format(date, "dd-MM-yyyy");
}

export function formatDateForDisplay(date) {
  if (!date) return "";
  return format(date, "dd MMM yyyy");
}

export function getAllTimezones() {
  const timezone = Intl.supportedValuesOf("timeZone");
  const normalized = timezone.map((timezone) => ({
    value: timezone,
    itemId: timezone,
  }));
  return normalized;
}

export function IsoToTimezone(date, timezone, reverseDateAndMonth) {
  let formattedDate = "";
  let formattedTime = "";
  if (reverseDateAndMonth) {
    [formattedDate, formattedTime] = formatInTimeZone(
      date,
      timezone,
      "MM-dd-yyyy HH:mm",
    ).split(" ");
  } else {
    [formattedDate, formattedTime] = formatInTimeZone(
      date,
      timezone,
      "dd-MM-yyyy HH:mm",
    ).split(" ");
  }

  formattedTime = formatTo12Hour(formattedTime);

  return { formattedDate, formattedTime };
}

export function formatTo12Hour(time) {
  const [hours, minutes] = time.split(":").map(Number);

  const period = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12;

  return `${formattedHours}:${String(minutes).padStart(2, "0")} ${period}`;
}
