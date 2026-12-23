const dns = require('dns');
const mongoose = require('mongoose');
const { env } = require('./env');

const LOOPBACK_DNS = new Set(['127.0.0.1', '::1', '::ffff:127.0.0.1']);

const ensureSrvDnsServers = (uri) => {
  if (!uri || !uri.startsWith('mongodb+srv://')) return;

  const configured = process.env.DNS_SERVERS
    ? process.env.DNS_SERVERS.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

  if (configured.length > 0) {
    dns.setServers(configured);
    return;
  }

  // On Windows, Node.js c-ares can default to loopback DNS (127.0.0.1) where
  // no DNS stub is listening, causing querySrv ECONNREFUSED for Atlas URIs.
  const current = dns.getServers();
  if (current.length > 0 && current.every((addr) => LOOPBACK_DNS.has(addr))) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }
};

const connectDatabase = async (uri = env.mongoUri) => {
  mongoose.set('strictQuery', true);
  ensureSrvDnsServers(uri);

  const connection = await mongoose.connect(uri, {
    autoIndex: !env.isProduction,
    serverSelectionTimeoutMS: 10000,
    socketTimeoutMS: 45000,
  });

  if (!env.isTest) {
    // eslint-disable-next-line no-console
    console.log(
      `[MongoDB] Connected to host: ${connection.connection.host}/${connection.connection.name}`
    );
  }

  return connection;
};

const disconnectDatabase = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
};

module.exports = {
  connectDatabase,
  disconnectDatabase,
};
