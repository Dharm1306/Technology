const Technology = require('../models/Technology');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: Technology,
  moduleName: 'technologies',
  resourceLabel: 'Technology',
  searchFields: ['name', 'category', 'experience'],
  allowedFilters: ['category'],
  booleanFilters: ['isActive'],
  defaultSort: 'displayOrder name',
  publicFilter: { isActive: true },
  summaryField: 'name',
});
