const Benefit = require('../models/Benefit');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: Benefit,
  moduleName: 'benefits',
  resourceLabel: 'Benefit',
  searchFields: ['title', 'description'],
  booleanFilters: ['isActive'],
  defaultSort: 'displayOrder createdAt',
  publicFilter: { isActive: true },
  summaryField: 'title',
});
