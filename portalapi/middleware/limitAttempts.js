const rateLimit = require('express-rate-limit');

const limitAttempts = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: 'Demasiados intentos de inicio de sesión desde esta IP, intente de nuevo más tarde'
});


module.exports = limitAttempts;