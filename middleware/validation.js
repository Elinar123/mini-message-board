const {body} = require('express-validator');

const validateInput = [
    body('user').trim().notEmpty().withMessage('Your name is required'),
    body('text').trim().notEmpty().withMessage('Message must not be empty'),
]

module.exports = {validateInput}