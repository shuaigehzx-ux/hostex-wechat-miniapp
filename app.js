const express = require('express');
const hostexWebhookRoutes = require('./routes/hostexWebhookRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Hostex Miniapp Backend is running');
});

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'hostex-miniapp-backend' });
});

app.use('/api/orders', orderRoutes);
app.use('/api/hostex', hostexWebhookRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

app.use((err, req, res, next) => {
  const status = err.statusCode || err.status || 500;
  const payload = {
    error: err.publicMessage || err.message || 'Internal Server Error'
  };

  if (process.env.NODE_ENV !== 'production' && err.details) {
    payload.details = err.details;
  }

  res.status(status).json(payload);
});

module.exports = app;
