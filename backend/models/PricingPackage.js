const mongoose = require('mongoose');

const pricingPackageSchema = new mongoose.Schema(
  {
    packageName: {
      type: String,
      required: [true, 'Package name is required'],
      trim: true,
      maxlength: 120,
    },
    service: {
      type: String,
      default: '',
      trim: true,
      maxlength: 150,
    },
    description: {
      type: String,
      default: '',
      trim: true,
      maxlength: 500,
    },
    price: {
      type: Number,
      required: [true, 'Package price is required'],
      min: 0,
    },
    currency: {
      type: String,
      default: 'USD',
      uppercase: true,
      trim: true,
    },
    billingCycle: {
      type: String,
      default: 'one-time',
      trim: true,
    },
    features: {
      type: [String],
      default: [],
    },
    deliveryTime: {
      type: String,
      required: [true, 'Delivery time is required'],
      trim: true,
      maxlength: 100,
    },
    revisions: {
      type: String,
      default: 'Unlimited',
      trim: true,
      maxlength: 100,
    },
    isPopular: {
      type: Boolean,
      default: false,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

pricingPackageSchema.index({ isActive: 1, displayOrder: 1 });

module.exports = mongoose.model('PricingPackage', pricingPackageSchema);
