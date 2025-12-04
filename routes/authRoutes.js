const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { registerValidators, loginValidators, handleValidationErrors } = require('../middleware/validators');

// Register
router.get('/register', authController.getRegister);
router.post('/register', registerValidators, handleValidationErrors('auth/register'), authController.postRegister);

// Login
router.get('/login', authController.getLogin);
router.post('/login', loginValidators, handleValidationErrors('auth/login'), authController.postLogin);

// Logout
router.get('/logout', authController.logout);

module.exports = router;