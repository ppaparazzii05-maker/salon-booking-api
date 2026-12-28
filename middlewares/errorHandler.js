const errorHandler = (error, req, res, next) => {
  console.log(error.message);

  if (error.name === "SequelizeForeignKeyConstraintError") {
    return res.status(409).json({ message: "This record is linked to other data" });
  }

  const status = error.status || 500;
  const message = status === 500 ? "Something went wrong" : "Invalid request";
  res.status(status).json({ message });
};

module.exports = errorHandler;