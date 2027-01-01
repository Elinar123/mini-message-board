const express = require('express');
const router = express.Router();
const {displayMessage, newMessage, showIndiMessage} = require('../controller/messageController');
const {validateInput} = require('../middleware/validation');

router.get('/', displayMessage);
router.post('/new', validateInput,  newMessage);
router.get('/message/:id', showIndiMessage);

module.exports = router;