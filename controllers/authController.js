const { registerSchema, loginSchema } = require("../validations/userValidation");
const authService = require("../services/authService");

const register = async (req, res) => {
  const result = registerSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ message: result.error.issues[0].message });
  }

  const user = await authService.register(result.data);
  if (!user) {
    return res.status(409).json({ message: "Email already used" });
  }

  res.status(201).json(user);
};

const login = async (req, res) => {
  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ message: result.error.issues[0].message });
  }

  const token = await authService.login(result.data);
  if (!token) {
    return res.status(401).json({ message: "Wrong email or password" });
  }

  res.json({ token });
};

module.exports = { register, login};