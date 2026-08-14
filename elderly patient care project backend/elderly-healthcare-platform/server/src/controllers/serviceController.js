const Service = require("../models/Service");


// Create Service
const createService = async (req, res) => {
  try {

    const service = await Service.create({
      ...req.body,
      active: true
    });

    res.status(201).json(service);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// Get Active Services
const getServices = async (req, res) => {
  try {

    const services = await Service.find({
      active: true
    });

    res.status(200).json(services);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// Get Service By ID
const getServiceById = async (req, res) => {
  try {

    const service = await Service.findById(req.params.id);

    if (!service) {

      return res.status(404).json({
        message: "Service not found",
      });

    }

    res.status(200).json(service);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// Update Service
const updateService = async (req, res) => {
  try {

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );


    if (!service) {

      return res.status(404).json({
        message: "Service not found",
      });

    }


    res.status(200).json(service);


  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


// Deactivate Service
const deleteService = async (req, res) => {
  try {

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      {
        active: false,
      },
      {
        new: true,
      }
    );


    if (!service) {

      return res.status(404).json({
        message: "Service not found",
      });

    }


    res.status(200).json({

      message: "Service deactivated",

      service,

    });


  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


module.exports = {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService,
};