const config = require('../config');

class HostexApiError extends Error {
  constructor(message, statusCode, details) {
    super(message);
    this.name = 'HostexApiError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

function buildUrl(path, query) {
  const url = new URL(`${config.hostex.baseUrl}${path}`);

  Object.entries(query || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, String(value));
    }
  });

  return url;
}

async function request(path, options = {}) {
  const method = options.method || 'GET';
  const url = buildUrl(path, options.query);
  const headers = {
    'Hostex-Operator-Id': config.hostex.operatorId(),
    'Hostex-Access-Token': config.hostex.accessToken(),
    Accept: 'application/json',
    ...options.headers
  };

  const init = { method, headers };

  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(options.body);
  }

  const response = await fetch(url, init);
  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    throw new HostexApiError('Hostex API request failed', response.status, data);
  }

  return data;
}

function queryReservations(query) {
  return request('/reservation/query', { query });
}

function getReservationDetail(query) {
  return request('/reservation/detail', { query });
}

function createReservation(payload) {
  return request('/reservation/create', {
    method: 'POST',
    body: payload
  });
}

function approveReservation(payload) {
  return request('/reservation/approve', {
    method: 'POST',
    body: payload
  });
}

function declineReservation(payload) {
  return request('/reservation/decline', {
    method: 'POST',
    body: payload
  });
}

function cancelReservation(payload) {
  return request('/reservation/cancel', {
    method: 'POST',
    body: payload
  });
}

module.exports = {
  request,
  queryReservations,
  getReservationDetail,
  createReservation,
  approveReservation,
  declineReservation,
  cancelReservation,
  HostexApiError
};
