const ChristmasUser = require('../models/ChristmasUser');

// GET: Erregistro formularioa erakutsi
exports.getRegister = (req, res) => {
    res.render('auth/register'); // 'views/auth/register.ejs' egon behar da
};

// POST: Erregistroa prozesatu
exports.postRegister = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        // Begiratu ea emaila existitzen den
        const userExists = await ChristmasUser.findOne({ email });
        if (userExists) {
            return res.render('auth/register', {
                errors: [{ msg: 'Email hori jada erregistratuta dago' }],
                old: req.body
            });
        }
        // Erabiltzaile berria sortu
        const newUser = new ChristmasUser({ name, email, password });
        await newUser.save(); // Hemen .pre('save') exekutatuko da pasahitza hasheatzeko
        res.redirect('/auth/login');
    } catch (err) {
        console.error(err);
        res.render('auth/register', { errors: [{ msg: 'Errorea erregistratzean' }], old: req.body });
    }
};

// GET: Login formularioa erakutsi
exports.getLogin = (req, res) => {
    res.render('auth/login'); // 'views/auth/login.ejs' egon behar da
};

// POST: Logina prozesatu
exports.postLogin = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await ChristmasUser.findOne({ email });
        if (!user) {
            return res.render('auth/login', { errors: [{ msg: 'Erabiltzailea ez da existitzen' }] });
        }

        // Pasahitzak konparatu ereduko metodoarekin
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.render('auth/login', { errors: [{ msg: 'Pasahitza okerra da' }] });
        }

        // SAIOA GORDE
        req.session.userId = user._id;
        res.redirect('/letters/myletters'); // Login egin eta gero gutunetara
    } catch (err) {
        console.error(err);
        res.render('auth/login', { errors: [{ msg: 'Errorea saioa hastean' }] });
    }
};

// GET: Logout
exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
};