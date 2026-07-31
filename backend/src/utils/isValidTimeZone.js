import { IANAZone } from "luxon";

function isValidTimeZone(timeZone) {
  return IANAZone.isValidZone(timeZone);
}

export default isValidTimeZone;
