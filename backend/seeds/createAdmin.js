const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const { connectDatabase, disconnectDatabase } = require('../config/db');
const Admin = require('../models/Admin');
const { ROLES } = require('../config/constants');

const createInitialAdmin = async () => {
  const name = process.env.SEED_ADMIN_NAME || 'Super Admin';
  const email = (process.env.SEED_ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD || '';

  if (!email || !password) {
    throw new Error(
      'SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set in your .env file before running seed:admin'
    );
  }

  await connectDatabase();

  const existing = await Admin.findOne({ email });
  if (existing) {
    // eslint-disable-next-line no-console
    console.log(`[Seed Admin] Admin with email "${email}" already exists.`);
    await disconnectDatabase();
    return;
  }

  const admin = await Admin.create({
    name,
    email,
    password,
    role: ROLES.SUPER_ADMIN,
    isActive: true,
  });

  // eslint-disable-next-line no-console
  console.log(
    `[Seed Admin] Created Super Admin "${admin.name}" (${admin.email}) successfully.`
  );
  await disconnectDatabase();
};

createInitialAdmin().catch(async (err) => {
  // eslint-disable-next-line no-console
  console.error('[Seed Admin Error]', err.message);
  await disconnectDatabase();
  process.exit(1);
});
