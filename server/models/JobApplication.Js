const mongoose = require('mongoose');

const JobApplicationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  companyName: { type: String, required: true },
  roleTitle: { type: String, required: true },
  location: { type: String },
  source: { type: String, default: 'LinkedIn' },
  url: { type: String },
  stage: { 
    type: String, 
    enum: ['SAVED', 'APPLIED', 'OA', 'SCREEN', 'TECH', 'HM', 'OFFER', 'REJECT'], 
    default: 'SAVED' 
  },
  notes: { type: String },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('JobApplication', JobApplicationSchema);