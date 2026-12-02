const mongoose = require('mongoose');

const RsvpSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    phone: { type: String, trim: true, maxlength: 20 },
    guests: { type: Number, min: 1, max: 20, default: 1 },
    attending: { type: String, enum: ['both', 'wedding', 'reception', 'no'], default: 'both' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Rsvp', RsvpSchema);
