const dotenv = require('dotenv');

function loadEnv() {
  const result = dotenv.config();
  if (result.error) {
    // eslint-disable-next-line no-console
    console.warn('No .env file found or failed to load – using process env only');
  }
}

module.exports = { loadEnv };
