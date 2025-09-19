const express = require('express');
const router = express.Router();
const packageController = require('../controller/package');
const admin = require('../middleware/admin');
const upload = require('../utils/multer');
const auth = require("../middleware/auth");

router.post("/add", admin,packageController.addPackage);
router.get("/all-packages", admin,packageController.getAllPackages);
router.delete("/delete", admin, packageController.deletePackage);
router.post("/update", admin, packageController.updatePackage);
router.get("/:id", auth, packageController.packages);

module.exports = router;