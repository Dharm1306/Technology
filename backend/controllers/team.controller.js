const TeamMember = require('../models/TeamMember');
const { createCrudController } = require('../utils/crudFactory');

module.exports = createCrudController({
  Model: TeamMember,
  moduleName: 'team',
  resourceLabel: 'Team member',
  searchFields: ['name', 'designation', 'biography', 'skills'],
  booleanFilters: ['isActive'],
  defaultSort: 'displayOrder name',
  publicFilter: { isActive: true },
  summaryField: 'name',
});
