// middleware/auth.js
function isAuthenticated (req, res, next) {
    console.log('Checking session... userId:', req.session.userId);
    if (req.session && req.session.userId) {
        console.log('User is authenticated, proceeding');
        return next();
    }
    console.log('No user logged in, redirecting to /auth/login');

    res.redirect('/auth/login'); // Loginera bidali saioa hasi ez badu
};


// userId bista guztietan atzigarri egoteko middlewarea
function setUserLocals(req, res, next) {
    res.locals.userId = req.session.userId || null;
    next();
}

module.exports = {
    isAuthenticated,
    setUserLocals
};