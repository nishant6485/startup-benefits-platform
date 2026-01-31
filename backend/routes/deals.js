const express = require('express');
const Deal = require('../models/Deal');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { category, isLocked, search } = req.query;
    
    let query = {};
    
    if (category) {
      query.category = category;
    }
    
    if (isLocked !== undefined) {
      query.isLocked = isLocked === 'true';
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'partner.name': { $regex: search, $options: 'i' } }
      ];
    }

    const deals = await Deal.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: deals,
      count: deals.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching deals',
      error: error.message
    });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const deal = await Deal.findById(req.params.id);

    if (!deal) {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }

    res.status(200).json({
      success: true,
      data: deal
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Deal not found'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Error fetching deal',
      error: error.message
    });
  }
});

module.exports = router;
