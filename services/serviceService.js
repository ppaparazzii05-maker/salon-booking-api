const { Service } = require("../models");

const createService = async (data, providerId) => {

  return Service.create({
    name: data.name,
    durationMinutes: data.durationMinutes,
    price: data.price,
    providerId: providerId,
  });
};

const getAllServices = async () => {
  return Service.findAll();
};
const findService = async (id) => {
  return Service.findByPk(id);
};

const updateService = async (service, data) => {
  return service.update(data);
};

module.exports = { createService, getAllServices,findService,updateService };