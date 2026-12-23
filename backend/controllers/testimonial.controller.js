const Testimonial = require('../models/Testimonial');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const { createCrudController } = require('../utils/crudFactory');
const { createNotification } = require('../services/notification.service');

const baseCrud = createCrudController({
  Model: Testimonial,
  moduleName: 'testimonials',
  resourceLabel: 'Testimonial',
  searchFields: ['clientName', 'companyName', 'review'],
  allowedFilters: ['approvalStatus'],
  booleanFilters: ['isFeatured', 'isActive'],
  defaultSort: 'displayOrder -createdAt',
  publicFilter: { approvalStatus: 'approved', isActive: { $ne: false } },
  summaryField: 'clientName',
});

const submitPublicTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.create({
    ...req.body,
    approvalStatus: 'pending',
    isFeatured: false,
  });

  await createNotification({
    type: 'new_testimonial',
    title: 'New Testimonial Pending Review',
    message: `${testimonial.clientName} submitted a ${testimonial.rating}-star review.`,
    relatedModel: 'Testimonial',
    relatedId: testimonial._id,
  }).catch(() => {});

  return sendSuccess(res, {
    statusCode: 201,
    message:
      'Thank you for your feedback! Your testimonial has been submitted for approval.',
    data: {
      id: testimonial._id,
      approvalStatus: testimonial.approvalStatus,
    },
  });
});

module.exports = {
  ...baseCrud,
  submitPublicTestimonial,
};
