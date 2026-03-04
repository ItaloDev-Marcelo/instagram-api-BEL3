const express = require('express');
const router = express.Router();
const {authController, loginController} = require('../controllers/auth-controller.js')
router.post('/register',authController);
router.post('/login',loginController);

module.exports = router