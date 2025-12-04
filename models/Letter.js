const mongoose = require('mongoose');

const LetterSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ChristmasUser', // Erabiltzaile ereduarekin lotura
        required: true
    },
    message: {
        type: String,
        required: true,
        minlength: 10,
        maxlength: 300
    },
    behaviour: {
        type: String,
        enum: ['ona', 'tartekoa', 'bihurria'], // Bakarrik balio hauek onartzen ditu
        default: 'ona'
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Letter', LetterSchema);