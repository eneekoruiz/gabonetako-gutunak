const express = require('express');
const router = express.Router();
const letterController = require('../controllers/letterController');
const { isAuthenticated } = require('../middleware/auth');
const { body } = require('express-validator'); // Hemen balidazio sinplea gehi dezakegu zuzenean edo validators.js erabili

// Ibilbide GUZTIAK babestuta daude 'isAuthenticated' middlewarearekin
router.use(isAuthenticated);

router.get('/new', letterController.getNewLetter);

router.post('/new', [
    body('message').trim().isLength({ min: 10, max: 300 }).withMessage('Mezuak 10-300 karaktere izan behar ditu')
], letterController.postNewLetter);

router.get('/myletters', letterController.getMyLetters);

module.exports = router;