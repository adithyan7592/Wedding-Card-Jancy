const mongoose = require('mongoose');

const WishSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    message: { type: String, required: true, trim: true, maxlength: 400 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Wish', WishSchema);
