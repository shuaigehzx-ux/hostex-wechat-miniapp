const db = require('../config/db');

async function saveWebhookEvent(event) {
  const sql = `
    INSERT INTO webhook_events (
      provider,
      event_type,
      external_id,
      headers,
      payload,
      received_at
    ) VALUES (
      :provider,
      :eventType,
      :externalId,
      :headers,
      :payload,
      NOW()
    )
  `;

  return db.query(sql, {
    provider: event.provider,
    eventType: event.eventType,
    externalId: event.externalId,
    headers: JSON.stringify(event.headers),
    payload: JSON.stringify(event.payload)
  });
}

module.exports = {
  saveWebhookEvent
};
