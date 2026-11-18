const mongoose = require('mongoose');

const AuthorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide author name'],
    trim: true
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  role: {
    type: String,
    default: 'Staff Systems Architect'
  },
  company: {
    type: String,
    default: 'TechPulse Research'
  },
  bio: {
    type: String,
    default: 'Specializes in distributed systems, kernel telemetry, and AI systems engineering.'
  },
  avatar: {
    type: String,
    default: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYE6Coi2qHlGUCesLBQusm7rs1N11EJjatNPgsIq-X8OQ7P_H2mdSbLixVzWnPdt2125qFBBnJlY3LsQ2GKFJ7PjGRk_NO_KymcBRTx-Mj_ZSdk8x_drU7ImWSbCmcrFErjlXgYivPbUIYyK7xJKdQzS-n8euVZOXpkNt6UicBe-xBbtyRzXYMvUf4CL7x-DEZ2AVsbrBWXxC1kZBLpi43fhEgLHIKRgIAwODNNys'
  },
  email: {
    type: String,
    trim: true
  },
  website: {
    type: String,
    trim: true
  },
  paperCount: {
    type: Number,
    default: 1
  },
  socialLinks: {
    twitter: String,
    linkedin: String,
    github: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Author', AuthorSchema);
