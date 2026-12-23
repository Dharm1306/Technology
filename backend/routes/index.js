const express = require('express');
const mongoose = require('mongoose');
const publicRoutes = require('./public.routes');
const adminRoutes = require('./admin.routes');
const homepageController = require('../controllers/homepage.controller');
const { sendSuccess } = require('../utils/apiResponse');

const router = express.Router();

router.get('/health', (req, res) =>
  sendSuccess(res, {
    message: 'API is healthy',
    data: {
      status: 'ok',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      databaseState:
        mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    },
  })
);

// Combined dynamic homepage payload & dynamic SEO sitemap
router.get('/homepage', homepageController.getHomepage);
router.get('/sitemap.xml', homepageController.getSitemapXml);

router.use('/public', publicRoutes);
router.use('/admin', adminRoutes);

module.exports = router;
