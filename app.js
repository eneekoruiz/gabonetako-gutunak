// 1. INPORTAZIOAK
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');

// Middlewareak inportatu
const setLocals = require('./middleware/setLocals'); // Erroreak eta form zaharrak
const { setUserLocals } = require('./middleware/auth'); // userId bistan jartzeko

// Ibilbideak inportatu
const authRoutes = require('./routes/authRoutes');
const letterRoutes = require('./routes/letterRoutes');

// 2. APLIKAZIOA ETA DATU-BASEA
const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB Konexioa
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB konektatuta'))
    .catch((err) => console.error('MongoDB konexio errorea:', err));

// 3. KONFIGURAZIO OROKORRAK
// EJS bista motorra
app.set('view engine', 'ejs');
app.set('views', 'views'); // 'views' karpetan bilatu

// Formularioetako datuak irakurtzeko (REQ.BODY ondo ibiltzeko)
app.use(express.urlencoded({ extended: true }));
// Fitxategi estatikoak (css, irudiak)
app.use(express.static('public'));

// 4. SAIOA (SESSION) KONFIGURATU
// Hau BESTE MIDDLEWARE GUZTIEN AURRETIK joan behar da (ezarpenen ondoren)
app.use(session({
    secret: process.env.SESSION_SECRET || 'sekretu_lehenetsia',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // https erabiltzean true jarri
        maxAge: 1000 * 60 * 60 * 24 // 24 ordu
    }
}));

// 5. CUSTOM MIDDLEWAREAK (Saioaren ondoren!)
app.use(setUserLocals); // userId bistan jartzeko
app.use(setLocals);     // Erroreak eta form datuak kudeatzeko

// 6. IBILBIDEAK (ROUTES)
app.use('/auth', authRoutes);
app.use('/letters', letterRoutes);

// Hasierako orria
app.get('/', (req, res) => {
    // Ongi etorri mezu sinplea edo loginera birbideratu
    res.render('index', { pageTitle: 'Hasiera' });
    // OHARRA: 'index.ejs' ez baduzu, erabili: res.send('Ongi etorri!');
});

// 7. ZERBITZARIA ABIARAZI
app.listen(PORT, () => {
    console.log(`🚀 Zerbitzaria martxan: http://localhost:${PORT}`);
});