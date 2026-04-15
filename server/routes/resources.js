const express = require('express');
const router = express.Router();
const resourcesController = require('../controllers/resources');

router.get('/', resourcesController.getResources);
router.post('/', resourcesController.createResource);
router.patch('/:id/status', resourcesController.updateResourceStatus);

module.exports = router;
