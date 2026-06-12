require('dotenv').config();

const app = require('./app');
const config = require('./config');

app.listen(config.port, () => {
  console.log(`Hostex Miniapp Backend is running on port ${config.port}`);
});
