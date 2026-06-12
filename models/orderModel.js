const db = require('../config/db');

async function saveCreatedOrder(order) {
  const sql = `
    INSERT INTO orders (
      hostex_order_id,
      raw_payload,
      raw_response,
      status,
      created_at,
      updated_at
    ) VALUES (
      :hostexOrderId,
      :rawPayload,
      :rawResponse,
      'created',
      NOW(),
      NOW()
    )
  `;

  return db.query(sql, {
    hostexOrderId: order.hostexOrderId,
    rawPayload: JSON.stringify(order.rawPayload),
    rawResponse: JSON.stringify(order.rawResponse)
  });
}

module.exports = {
  saveCreatedOrder
};
