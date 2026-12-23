const app = require('./app');
const { env, validateEnv } = require('./config/env');
const { connectDatabase, disconnectDatabase } = require('./config/db');

let server;

const startServer = async () => {
  try {
    validateEnv();
    await connectDatabase();

    server = app.listen(env.port, () => {
      // eslint-disable-next-line no-console
      console.log(
        `[Server] Running in ${env.nodeEnv} mode on port ${env.port} (${env.apiPrefix})`
      );
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('[Startup Error]', err);
    process.exit(1);
  }
};

const gracefulShutdown = async (signal) => {
  // eslint-disable-next-line no-console
  console.log(`[Server] Received ${signal}. Shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  } else {
    await disconnectDatabase();
    process.exit(0);
  }
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

process.on('unhandledRejection', (reason) => {
  // eslint-disable-next-line no-console
  console.error('[Unhandled Rejection]', reason);
  gracefulShutdown('unhandledRejection');
});

startServer();
