const express = require('express');
const router = express.Router();
const {displayMessage, newMessage, renderMessagePage, showIndiMessage} = require('../controller/messageController');
const {validateInput} = require('../middleware/validation');

router.get('/', displayMessage);
router.get('/new', renderMessagePage);
router.post('/new', validateInput,  newMessage);
router.get('/message/:id', showIndiMessage);

module.exports = router;