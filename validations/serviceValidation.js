const { z } = require("zod");

const serviceSchema = z.object({
  name: z.string().min(2),
  durationMinutes: z.number().int().min(1),
  price: z.number().int().min(0),
});
const updateServiceSchema = serviceSchema.partial();
module.exports = { serviceSchema,updateServiceSchema };
module.exports.providerIdSchema = z.number().int().positive();