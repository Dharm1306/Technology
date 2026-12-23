const HeroSection = require('../models/HeroSection');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: HeroSection,
  moduleName: 'hero',
  resourceLabel: 'Hero section',
  searchFields: ['mainHeading', 'subHeading'],
  booleanFilters: ['isActive'],
  defaultSort: 'displayOrder -createdAt',
  publicFilter: { isActive: true },
  summaryField: 'mainHeading',
});
