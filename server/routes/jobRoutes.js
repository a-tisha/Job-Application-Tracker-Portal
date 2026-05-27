const express = require('express');
const router = express.Router();
const JobApplication = require('../models/JobApplication');
const auth = require('../middleware/auth');

// Create Application
router.post('/', auth, async (req, res) => {
  try {
    const newApp = new JobApplication({ ...req.body, userId: req.user.sub });
    const savedApp = await newApp.save();
    res.status(201).json(savedApp);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create application.' });
  }
});

// Get User Applications
router.get('/', auth, async (req, res) => {
  try {
    const apps = await JobApplication.find({ userId: req.user.sub }).sort({ updatedAt: -1 });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch applications.' });
  }
});

// Update Stage Mutation
router.patch('/:id/stage', auth, async (req, res) => {
  try {
    const { stage } = req.body;
    const updatedApp = await JobApplication.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.sub },
      { stage, updatedAt: Date.now() },
      { new: true }
    );
    res.json(updatedApp);
  } catch (err) {
    res.status(400).json({ error: 'Stage mutation failed.' });
  }
});

module.exports = router;