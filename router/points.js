const express = require('express');
const router = express.Router();
const pointsController = require('../controller/points');
const admin = require('../middleware/admin');
router.post('/add-point/:userId', admin, pointsController.add);
router.post('/reset-points/:userId', admin, pointsController.restPoints);

module.exports = router;