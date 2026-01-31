const express = require('express');
const { body, validationResult } = require('express-validator');
const Claim = require('../models/Claim');
const Deal = require('../models/Deal');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post(
  '/',
  authMiddleware,
  [
    body('dealId').notEmpty().withMessage('Deal ID is required')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { dealId } = req.body;
      const userId = req.user._id;

      const deal = await Deal.findById(dealId);
      if (!deal) {
        return res.status(404).json({
          success: false,
          message: 'Deal not found'
        });
      }

      if (deal.isLocked && !req.user.isVerified) {
        return res.status(403).json({
          success: false,
          message: 'This deal is locked. Only verified users can claim it.',
          requiresVerification: true
        });
      }

      const existingClaim = await Claim.findOne({
        user: userId,
        deal: dealId
      });

      if (existingClaim) {
        return res.status(400).json({
          success: false,
          message: 'You have already claimed this deal',
          data: existingClaim
        });
      }

      const claim = new Claim({
        user: userId,
        deal: dealId,
        status: deal.isLocked ? 'pending' : 'approved',
        approvedAt: deal.isLocked ? null : new Date()
      });

      await claim.save();

      const populatedClaim = await Claim.findById(claim._id)
        .populate('deal')
        .populate('user', '-password');

      res.status(201).json({
        success: true,
        message: 'Deal claimed successfully',
        data: populatedClaim
      });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({
          success: false,
          message: 'You have already claimed this deal'
        });
      }

      res.status(500).json({
        success: false,
        message: 'Error claiming deal',
        error: error.message
      });
    }
  }
);

router.get('/my-claims', authMiddleware, async (req, res) => {
  try {
    const claims = await Claim.find({ user: req.user._id })
      .populate('deal')
      .sort({ claimedAt: -1 });

    res.status(200).json({
      success: true,
      data: claims,
      count: claims.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching claims',
      error: error.message
    });
  }
});

module.exports = router;
