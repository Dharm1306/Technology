const SocialLink = require('../models/SocialLink');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: SocialLink,
  moduleName: 'social_links',
  resourceLabel: 'Social link',
  searchFields: ['platform', 'url'],
  booleanFilters: ['isActive'],
  defaultSort: 'displayOrder platform',
  publicFilter: { isActive: true },
  summaryField: 'platform',
});
