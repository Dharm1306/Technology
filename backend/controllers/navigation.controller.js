const Navigation = require('../models/Navigation');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: Navigation,
  moduleName: 'navigation',
  resourceLabel: 'Navigation item',
  searchFields: ['label', 'url'],
  allowedFilters: ['location'],
  booleanFilters: ['isVisible', 'isExternal', 'isButton'],
  defaultSort: 'displayOrder createdAt',
  publicFilter: { isVisible: true },
  summaryField: 'label',
});
