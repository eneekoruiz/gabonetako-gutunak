const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// 1. Eskema definitu
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 2
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    registerDate: {
        type: Date,
        default: Date.now
    }
});

// 2. Middleware: Gorde aurretik pasahitza hasheatu
UserSchema.pre('save', async function() {
    // Pasahitza aldatu ez bada, ez egin ezer eta atera
    if (!this.isModified('password')) return;

    // Pasahitza hasheatu
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    // Ez dugu next() deitu behar, async delako automatikoki jarraitzen du
});

// 3. Metodoa: Pasahitzak konparatu
UserSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

// 4. Eredua esportatu
module.exports = mongoose.model('ChristmasUser', UserSchema);