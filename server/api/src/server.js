const http = require('http');
const app = require('./app');
const { connectDB } = require('./config/db');
const { loadEnv } = require('./config/env');
const logger = require('./utils/logger');

loadEnv();

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await connectDB();

    const server = http.createServer(app);

    server.listen(PORT, () => {
      logger.info(`API server running on port ${PORT}`);
    });

    server.on('error', (err) => {
      logger.error('Server error', err);
      process.exit(1);
    });
  } catch (err) {
    logger.error('Failed to start server', err);
    process.exit(1);
  }
}

start();
