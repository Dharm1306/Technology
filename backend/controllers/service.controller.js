const Service = require('../models/Service');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: Service,
  moduleName: 'services',
  resourceLabel: 'Service',
  searchFields: ['name', 'shortDescription', 'description', 'technologies'],
  booleanFilters: ['isActive'],
  defaultSort: 'displayOrder -createdAt',
  slugSourceField: 'name',
  publicFilter: { isActive: true },
  summaryField: 'name',
});
