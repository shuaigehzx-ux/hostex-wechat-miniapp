require('dotenv').config();

function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const hostexBaseUrl = process.env.HOSTEX_API_BASE_URL || 'https://api.myhostex.com';

module.exports = {
  port: Number(process.env.PORT || 3000),
  hostex: {
    baseUrl: hostexBaseUrl.replace(/\/+$/, ''),
    operatorId: () => required('HOSTEX_OPERATOR_ID'),
    accessToken: () => required('HOSTEX_ACCESS_TOKEN')
  },
  mysql: {
    host: process.env.MYSQL_HOST || '127.0.0.1',
    port: Number(process.env.MYSQL_PORT || 3306),
    database: process.env.MYSQL_DATABASE || 'hostex_booking',
    user: process.env.MYSQL_USER || 'hostex_user',
    password: process.env.MYSQL_PASSWORD || '',
    connectionLimit: Number(process.env.MYSQL_CONNECTION_LIMIT || 10)
  }
};
