const { z } = require("zod");

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

const availabilitySchema = z.object({
  dayOfWeek: z.number().int().min(0).max(6),
  startTime: time,
  endTime: time,
}).refine((data) => data.startTime < data.endTime, {
  message: "End time must be after start time",
});

const slotSchema =z.object({
  data:z.iso.date(),
})

module.exports = { availabilitySchema,slotSchema };