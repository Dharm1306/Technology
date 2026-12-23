const FAQ = require('../models/FAQ');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: FAQ,
  moduleName: 'faqs',
  resourceLabel: 'FAQ',
  searchFields: ['question', 'answer', 'category'],
  allowedFilters: ['category'],
  booleanFilters: ['isActive'],
  defaultSort: 'displayOrder -createdAt',
  publicFilter: { isActive: true },
  summaryField: 'question',
});
