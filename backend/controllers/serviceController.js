const Service = require('../models/Service');

// Get all services
exports.getAllServices = async (req, res) => {
    try {
        const services = await Service.find();
        res.status(200).json(services);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new service request
exports.createServiceRequest = async (req, res) => {
    const service = new Service({
        serviceType: req.body.serviceType,
        description: req.body.description,
        price: req.body.price,
    });

    try {
        const savedService = await service.save();
        res.status(201).json(savedService);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};