const { body, validationResult } = require('express-validator');

// ---------------------------
// REGISTER VALIDATION RULES
// ---------------------------
exports.registerValidators = [
    body('name')
        .trim()
        .isLength({ min: 2 })
        .withMessage('Name must have at least 2 characters'),
    body('email') // Emaileko validazioa falta zen Register-en, gehitzea gomendagarria da
        .isEmail()
        .withMessage('Please provide a valid email')
        .normalizeEmail(),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters')
        .matches(/\d/)
        .withMessage('Password must contain at least one number'),
    body('confirmPassword')
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error('Passwords do not match');
            }
            return true;
        })
];

// ---------------------------
// LOGIN VALIDATION RULES
// ---------------------------
exports.loginValidators = [
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email')
        .normalizeEmail(),
    body('password')
        .notEmpty()
        .withMessage('Password cannot be empty')
];

// ---------------------------
// GENERIC ERROR HANDLER
// ---------------------------
exports.handleValidationErrors = (view) => {
    return (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            // HEMEN ZEGOEN ERROREA: Koma bat falta zen 'errors.array()' eta 'old: req.body'-ren artean
            return res.status(400).render(view, {
                errors: errors.array(),
                old: req.body
            });
        }
        next();
    };
};