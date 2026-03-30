const express = require('express');
const router = express.Router();
const Internship = require('../models/internship');

// ❌ protect हटाया अभी

// POST /internship/apply
router.post('/apply', async (req, res) => {
  try {
    const existingApplication = await Internship.findOne({
      email: req.body.email,
      internship_domain: req.body.internship_domain
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this internship domain'
      });
    }

    const internship = await Internship.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully!',
      data: internship
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// GET /api/internship/applications
router.get('/applications', async (req, res) => {
  const applications = await Internship.find();
  res.json({ success: true, data: applications });
});

module.exports = router;
