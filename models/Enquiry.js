const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  subject: String,
  message: String,
  type: { type: String, enum: ['contact', 'professional', 'corporate'], default: 'contact' },
  org: String, // for professional
  
  // Corporate Plan specific fields
  companyName: String,
  contactPerson: String,
  companySize: String,
  industry: String,
  requirements: String,
  timeline: String,
  budget: String,
  
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Enquiry', enquirySchema);
