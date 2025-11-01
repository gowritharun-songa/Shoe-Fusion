const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/serviceController.js');

// Route to get all services
router.get('/', serviceController.getAllServices);

// Route to create a new service request
router.post('/', serviceController.createServiceRequest);

module.exports = router;