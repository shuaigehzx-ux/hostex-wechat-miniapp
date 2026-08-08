const webhookEventModel = require('../models/webhookEventModel');

function pickHeader(headers, names) {
  for (const name of names) {
    const value = headers[name.toLowerCase()];
    if (value) {
      return value;
    }
  }
  return '';
}

function getEventType(payload) {
  return payload.event_type || payload.event || payload.type || payload.action || 'unknown';
}

function getExternalId(payload) {
  return (
    payload.reservation_id ||
    payload.order_id ||
    payload.id ||
    payload.data?.reservation_id ||
    payload.data?.order_id ||
    payload.data?.id ||
    null
  );
}

async function receiveWebhook(req, res, next) {
  try {
    const expectedSecret = process.env.HOSTEX_WEBHOOK_SECRET;
    if (expectedSecret) {
      const receivedSecret = pickHeader(req.headers, [
        'x-hostex-webhook-secret',
        'x-webhook-secret',
        'hostex-webhook-secret'
      ]);

      if (receivedSecret !== expectedSecret) {
        return res.status(401).json({ error: 'Invalid webhook secret' });
      }
    }

    const payload = req.body || {};
    const event = {
      provider: 'hostex',
      eventType: getEventType(payload),
      externalId: getExternalId(payload),
      headers: {
        'user-agent': req.headers['user-agent'],
        'x-request-id': req.headers['x-request-id'],
        'x-hostex-request-id': req.headers['x-hostex-request-id']
      },
      payload
    };

    await webhookEventModel.saveWebhookEvent(event);

    res.json({
      ok: true,
      received: true
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  receiveWebhook
};
