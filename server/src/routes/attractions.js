const router = require('express').Router();
const auth = require('../middleware/auth');
const Attraction = require('../models/Attraction');

router.get('/', auth, async (req, res) => {
  const { district, sort } = req.query;
  const filter = {};
  if (district) filter.district = district;
  let sortBy = { avgRating: -1 };
  if (sort === 'budgetLow') sortBy = { budgetMin: 1 };
  if (sort === 'budgetHigh') sortBy = { budgetMax: -1 };
  const items = await Attraction.find(filter).populate('district').sort(sortBy);
  res.json(items);
});

router.get('/:id', auth, async (req, res) => {
  const a = await Attraction.findById(req.params.id).populate('district');
  if (!a) return res.status(404).json({ message: 'Attraction not found' });
  res.json(a);
});

module.exports = router;


