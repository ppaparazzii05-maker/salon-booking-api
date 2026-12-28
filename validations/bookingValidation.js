const { z } = require("zod");

const bookingSchema = z.object({
  serviceId: z.number().int().positive(),
  startAt: z.iso.datetime(),
});

const statusSchema = z.object({
  status: z.enum(["confirmed", "cancelled", "completed"]),
});

module.exports = { bookingSchema,statusSchema };