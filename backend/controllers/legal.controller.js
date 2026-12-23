const LegalPage = require('../models/LegalPage');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: LegalPage,
  moduleName: 'legal',
  resourceLabel: 'Legal page',
  searchFields: ['title', 'pageType', 'content'],
  allowedFilters: ['pageType'],
  booleanFilters: ['isPublished'],
  defaultSort: 'pageType -updatedAt',
  slugSourceField: 'title',
  publicFilter: { isPublished: true },
  summaryField: 'title',
});
