const HomepageSection = require('../models/HomepageSection');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: HomepageSection,
  moduleName: 'sections',
  resourceLabel: 'Homepage section',
  searchFields: ['sectionKey', 'heading', 'subtitle'],
  allowedFilters: ['status', 'sectionKey'],
  booleanFilters: ['isVisible'],
  defaultSort: 'displayOrder sectionKey',
  publicFilter: { isVisible: true, status: 'published' },
  summaryField: 'sectionKey',
});
