const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Attraction' }],
    visited: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Attraction' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);


