import { z } from "zod";

function to24Hour(hour, meridiem) {
  if (meridiem === "AM") {
    return hour === 12 ? 0 : hour;
  }
  return hour === 12 ? 12 : hour + 12;
}

function combineDateAndTime(date, time) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    to24Hour(time.hour, time.meridiem),
    time.minute,
  );
}

const timeFieldSchema = z
  .object({
    hour: z.number().min(1).max(12),
    minute: z.number().min(0).max(59),
    meridiem: z.enum(["AM", "PM"]),
  })
  .nullable()
  .refine((time) => time !== null, { message: "Please select a time" });

const eventSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, "Event title is required")
      .max(20, "Event title cannot be more than 20 letters"),
    profiles: z
      .array(z.object({ value: z.string(), itemId: z.string() }))
      .min(1, "Please select a profile"),
    timezone: z.string().min(1, "Please select a timezone"),
    startDate: z.date({ error: "Please select a start date" }),
    startTime: timeFieldSchema,
    endDate: z.date({ error: "Please select an end date" }),
    endTime: timeFieldSchema,
  })
  .refine(
    (form) => {
      const startsAt = combineDateAndTime(form.startDate, form.startTime);
      const endsAt = combineDateAndTime(form.endDate, form.endTime);
      return endsAt >= startsAt;
    },
    {
      message: "End date & time cannot be before the start date & time",
      path: ["endDate"],
    },
  );

export default eventSchema;
