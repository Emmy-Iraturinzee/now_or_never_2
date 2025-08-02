const mongoose = require('mongoose');

const SurveySchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  industry: { type: String, required: true },
  address: { type: String, required: true },
  domain: { type: String, required: true },
  webApp: { type: String, required: true },
  contactPerson: { type: String, required: true },
  comments: { type: String },
  submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Survey', SurveySchema);
