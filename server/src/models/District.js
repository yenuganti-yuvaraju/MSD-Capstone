const mongoose = require('mongoose');

const districtSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String },
    coverImageUrl: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('District', districtSchema);


