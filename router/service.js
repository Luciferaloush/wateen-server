const express = require('express');
const router = express.Router();
const serviceController = require('../controller/service');
const admin = require('../middleware/admin');
const upload = require('../utils/multer');
const auth = require("../middleware/auth");

router.post("/add", admin, upload.single('icon'), serviceController.add);
router.get("/all", admin, serviceController.allService);
router.post("/update", admin, upload.single('icon'), serviceController.updateServices);
router.delete("/delete/:id", admin, serviceController.deleteService);

router.get("/:id", auth, serviceController.services);

module.exports = router;