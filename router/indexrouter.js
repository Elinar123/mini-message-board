const express = require('express');
const router = express.Router();
const {displayMessage, newMessage, renderMessagePage, showIndiMessage} = require('../controller/messageController');

router.get('/', displayMessage);
router.get('/new', renderMessagePage);
router.post('/new', newMessage);
router.get('/message/:id', showIndiMessage);

module.exports = router;