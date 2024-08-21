
const express = require('express');
const msg = require('../controllers/messageContr');



const router = express.Router();

router.post('/', msg.createMessage);
router.get('/:chatId',msg.getMessages);

module.exports = router;