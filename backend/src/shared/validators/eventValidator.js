import { z } from "zod";

export const createEventSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Event title is required")
    .max(20, "Event title cannot be more than 20 letters"),
  participants: z.array(z.string()).min(1, "Please select a profile"),
  timezone: z.string().min(1, "Please select a timezone"),
  startDate: z
    .string()
    .regex(
      /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-\d{4}$/,
      "Start Date must be in dd-mm-yyyy format",
    ),
  startHour: z
    .number()
    .int()
    .min(0, "Start Hour must be between 0 and 23")
    .max(23, "Start Hour must be between 0 and 23"),

  startMinute: z
    .number()
    .int()
    .min(0, "Start Minute must be between 0 and 59")
    .max(59, "Start Minute must be between 0 and 59"),
  endDate: z
    .string()
    .regex(
      /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-\d{4}$/,
      "End Date must be in dd-mm-yyyy format",
    ),
  endHour: z
    .number()
    .int()
    .min(0, "End Hour must be between 0 and 23")
    .max(23, "End Hour must be between 0 and 23"),

  endMinute: z
    .number()
    .int()
    .min(0, "End Minute must be between 0 and 59")
    .max(59, "End Minute must be between 0 and 59"),
  startMeridiem: z.enum(["AM", "PM"], {
    error: "Please select AM or PM",
  }),
  endMeridiem: z.enum(["AM", "PM"], {
    error: "Please select AM or PM",
  }),
});
