const express = require('express');
const hostexWebhookController = require('../controllers/hostexWebhookController');

const router = express.Router();

router.post('/webhook', hostexWebhookController.receiveWebhook);

module.exports = router;
