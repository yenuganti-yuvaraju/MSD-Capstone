const router = require('express').Router();
const auth = require('../middleware/auth');
const District = require('../models/District');

// Public list of districts' basic info could be protected per requirements; using auth per spec
router.get('/', auth, async (_req, res) => {
  const districts = await District.find({}).sort({ name: 1 });
  res.json(districts);
});

router.get('/:id', auth, async (req, res) => {
  const d = await District.findById(req.params.id);
  if (!d) return res.status(404).json({ message: 'District not found' });
  res.json(d);
});

module.exports = router;


