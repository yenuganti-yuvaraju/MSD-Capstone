const mongoose = require('mongoose');

const attractionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    district: { type: mongoose.Schema.Types.ObjectId, ref: 'District', required: true, index: true },
    description: { type: String },
    imageUrl: { type: String },
    mapUrl: { type: String },
    budgetMin: { type: Number, default: 0 },
    budgetMax: { type: Number, default: 0 },
    avgRating: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Attraction', attractionSchema);


