const {body} = require('express-validator');

const validateInput = [
    body('text').trim().notEmpty().withMessage('Message must not be empty'),
]

module.exports = {validateInput}