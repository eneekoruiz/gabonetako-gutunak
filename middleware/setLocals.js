module.exports = (req, res, next) => {
    // Bistetan 'user' aldagaia beti eskuragarri egotea (nahiz eta null izan)
    res.locals.user = req.session && req.session.user ? req.session.user : null;
    // Erroreak eta form-eko datu zaharrak hasieratu
    res.locals.errors = [];
    res.locals.old = {};
    next();
};