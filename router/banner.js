const express = require('express');
const router = express.Router();
const bannerController = require('../controller/banner');
const admin = require('../middleware/admin');
const auth = require('../middleware/auth');
const upload = require('../utils/multer');

router.post("/add", admin, upload.single('photo'), bannerController.add);
router.get("/all-banner", admin, bannerController.allBanner);
router.post("/update", admin, upload.single('photo'), bannerController.updateBanners);
router.delete("/delete/:id", admin, bannerController.deleteBanner);

router.get("/banner", auth, bannerController.allBanner);

module.exports = router;