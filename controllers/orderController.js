const hostexClient = require('../services/hostexClient');
const orderModel = require('../models/orderModel');

async function listOrders(req, res, next) {
  try {
    const data = await hostexClient.queryReservations(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
}

async function getOrder(req, res, next) {
  try {
    const data = await hostexClient.getReservationDetail({
      ...req.query,
      id: req.params.id
    });
    res.json(data);
  } catch (err) {
    next(err);
  }
}

async function createOrder(req, res, next) {
  try {
    const data = await hostexClient.createReservation(req.body);

    try {
      await orderModel.saveCreatedOrder({
        hostexOrderId: data.id || data.order_id || data.reservation_id || null,
        rawPayload: req.body,
        rawResponse: data
      });
    } catch (saveError) {
      console.error('Failed to persist created order', saveError);
    }

    res.status(201).json(data);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listOrders,
  getOrder,
  createOrder
};
