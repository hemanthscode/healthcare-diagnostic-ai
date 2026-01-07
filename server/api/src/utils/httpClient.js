const axios = require('axios');

const diagnosticClient = axios.create({
  baseURL: process.env.DIAGNOSTIC_SERVICE_URL,
  timeout: 5000,
});

const ragClient = axios.create({
  baseURL: process.env.RAG_SERVICE_URL,
  timeout: 10000,
});

module.exports = {
  diagnosticClient,
  ragClient,
};
