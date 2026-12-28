const bcrypt = require("bcrypt");
const { User } = require("../models");
const jwt = require("jsonwebtoken")

const register = async ({ name, email, password, role }) => {
  const existing = await User.findOne({ where: { email } });
  if (existing) return null;

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, passwordHash, role : role || 'customer'});

  return { id: user.id, name: user.name, email: user.email, role: user.role };
};
const login = async ({ email, password }) => {
  const user = await User.findOne({ where: { email } });
  if (!user) return null;

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) return null;

  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

module.exports = { register,login};