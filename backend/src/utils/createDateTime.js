import { DateTime } from "luxon";

function createDateTime(date, hour, minute, meridiem, timezone) {
  const [day, month, year] = date.split("-").map(Number);

  let h = Number(hour);

  if (meridiem == "PM" && h != 12) {
    h += 12;
  }

  if (meridiem == "AM" && h == 12) {
    h = 0;
  }

  return DateTime.fromObject(
    {
      year,
      month,
      day,
      hour: h,
      minute: Number(minute),
    },
    {
      zone: timezone,
    },
  ).toUTC();
}

export default createDateTime;
