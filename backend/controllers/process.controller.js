const ProcessStep = require('../models/ProcessStep');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: ProcessStep,
  moduleName: 'process',
  resourceLabel: 'Process step',
  searchFields: ['stepNumber', 'title', 'description'],
  booleanFilters: ['isActive'],
  defaultSort: 'displayOrder stepNumber',
  publicFilter: { isActive: true },
  summaryField: 'title',
});
