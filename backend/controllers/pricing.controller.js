const PricingPackage = require('../models/PricingPackage');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: PricingPackage,
  moduleName: 'pricing',
  resourceLabel: 'Pricing package',
  searchFields: ['packageName', 'description', 'features'],
  booleanFilters: ['isPopular', 'isActive'],
  defaultSort: 'displayOrder price',
  publicFilter: { isActive: true },
  summaryField: 'packageName',
});
