const express = require('express');
const router = express.Router();
const authController = require('../controller/auth');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/profile', auth, authController.profile);
router.post('/edit-profile', auth, authController.editProfile);
router.get('/admin', auth, authController.getAdmin);
router.get('/user-profile/:userId', admin, authController.getUserProfile);
router.delete("/admin/:id", authController.deleteAdmin);

module.exports = router;