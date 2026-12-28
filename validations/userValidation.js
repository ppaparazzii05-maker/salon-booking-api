const { z } = require("zod");

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.email(),
  password: z.string().min(8),
  role: z.enum(["customer", "provider"]).optional(),
});

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

module.exports = { registerSchema, loginSchema };