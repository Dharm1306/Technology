const Statistic = require('../models/Statistic');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: Statistic,
  moduleName: 'statistics',
  resourceLabel: 'Statistic',
  searchFields: ['label', 'description'],
  booleanFilters: ['isActive'],
  defaultSort: 'displayOrder createdAt',
  publicFilter: { isActive: true },
  summaryField: 'label',
});
