const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Deal title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Deal description is required']
  },
  partner: {
    name: {
      type: String,
      required: [true, 'Partner name is required']
    },
    logo: {
      type: String
    },
    website: {
      type: String
    }
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['cloud', 'marketing', 'analytics', 'productivity', 'design', 'development', 'other']
  },
  discount: {
    type: String,
    required: [true, 'Discount information is required']
  },
  value: {
    type: String
  },
  isLocked: {
    type: Boolean,
    default: false
  },
  eligibilityCriteria: {
    type: String,
    required: function() {
      return this.isLocked;
    }
  },
  validUntil: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

dealSchema.index({ category: 1, isLocked: 1 });
dealSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Deal', dealSchema);
