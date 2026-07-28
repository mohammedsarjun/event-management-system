import { format } from "date-fns";

export default function formatDate(date) {
  return format(date, "dd-MM-yyyy");
}

export function formatDateForDisplay(date) {
  if (!date) return "";
  return format(date, "dd MMM yyyy");
}


export function getAllTimezones(){
  const timezone = Intl.supportedValuesOf("timeZone");
  const normalized = timezone.map((timezone)=>({value:timezone,itemId:timezone}))
  return normalized
} 