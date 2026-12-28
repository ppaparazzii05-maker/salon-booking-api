const { providerIdSchema } = require("../validations/serviceValidation");
const { User } = require("../models");
const { z } = require("zod");
const { serviceSchema, updateServiceSchema } = require("../validations/serviceValidation");
const serviceService = require("../services/serviceService");

const getServices = async (req, res) => {
  const services = await serviceService.getAllServices();
  res.json(services);
};

const createService = async (req, res) => {
  const result = serviceSchema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ message: result.error.issues[0].message });
  }

  let providerId = req.user.id;

  if (req.user.role === "admin") {
    const id = providerIdSchema.safeParse(req.body.providerId);
    const provider = id.success ? await User.findByPk(id.data) : null;
    if (!provider || provider.role !== "provider") {
      return res.status(400).json({ message: "Send a valid providerId" });
    }
    providerId = provider.id;
  }

  const service = await serviceService.createService(result.data, providerId);
  res.status(201).json(service);
};

const updateService = async (req, res) => {
  const id = z.coerce.number().int().positive().safeParse(req.params.id);
  const result = updateServiceSchema.safeParse(req.body);
  if (!id.success || !result.success) {
    return res.status(400).json({ message: "Invalid input" });
  }

  const service = await serviceService.findService(id.data);
  if (!service) {
    return res.status(404).json({ message: "Service not found" });
  }

  if (req.user.role !== "admin" && service.providerId !== req.user.id) {
    return res.status(403).json({ message: "Not your service" });
  }

  const updated = await serviceService.updateService(service, result.data);
  res.json(updated);
};


const deleteService = async (req, res) => {
  const service = await serviceService.findService(Number(req.params.id) || 0);
  if (!service) {
    return res.status(404).json({ message: "Service not found" });
  }

  if (req.user.role !== "admin" && service.providerId !== req.user.id) {
    return res.status(403).json({ message: "Not your service" });
  }

  await service.destroy();
  res.json({ message: "Service deleted" });
};

module.exports = { getServices, createService,updateService,deleteService};