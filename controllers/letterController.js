const Letter = require('../models/Letter');

// Eskutitz berria sortzeko formularioa
exports.getNewLetter = (req, res) => {
    res.render('letters/new');
};

// Eskutitza gorde
exports.postNewLetter = async (req, res) => {
    const { message, behaviour } = req.body;
    try {
        const newLetter = new Letter({
            userId: req.session.userId, // Saioan dagoen erabiltzailea
            message,
            behaviour
        });
        await newLetter.save();
        res.redirect('/letters/myletters');
    } catch (err) {
        console.error(err);
        res.render('letters/new', { errors: [{ msg: 'Errorea gutuna gordetzean' }], old: req.body });
    }
};

// Erabiltzailearen gutunak zerrendatu
exports.getMyLetters = async (req, res) => {
    try {
        // Bilatu bakarrik logeaturik dagoen erabiltzailearen gutunak
        const letters = await Letter.find({ userId: req.session.userId }).sort({ date: -1 });
        res.render('letters/myletters', { letters });
    } catch (err) {
        console.error(err);
        res.redirect('/');
    }
};