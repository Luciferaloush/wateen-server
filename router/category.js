const express = require('express');
const router = express.Router();
const categoryController = require('../controller/category');
const admin = require('../middleware/admin');
const upload = require('../utils/multer');
const auth = require("../middleware/auth");

router.post("/add", admin, upload.single('icon'), categoryController.addCategory);
router.get("/admin-category", admin, upload.single('icon'), categoryController.getAllCategory);
router.delete("/admin-delete", admin, categoryController.deleteCategory);
router.post("/update", admin, upload.single('icon'), categoryController.updateCategory);




router.get("/all", auth, upload.single('icon'), categoryController.getAllCategory);

module.exports = router;