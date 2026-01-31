const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  deal: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Deal',
    required: [true, 'Deal is required']
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  claimedAt: {
    type: Date,
    default: Date.now
  },
  approvedAt: {
    type: Date
  },
  rejectedAt: {
    type: Date
  },
  notes: {
    type: String
  }
}, {
  timestamps: true
});

claimSchema.index({ user: 1, deal: 1 }, { unique: true });
claimSchema.index({ user: 1, status: 1 });
claimSchema.index({ claimedAt: -1 });

module.exports = mongoose.model('Claim', claimSchema);
