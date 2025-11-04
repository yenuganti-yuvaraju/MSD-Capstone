const router = require('express').Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Attraction = require('../models/Attraction');

// Favorites list
router.get('/favorites', auth, async (req, res) => {
  const user = await User.findById(req.userId).populate({ path: 'favorites', populate: 'district' });
  res.json(user?.favorites || []);
});

router.get('/favorites/:attractionId', auth, async (req, res) => {
  const user = await User.findById(req.userId);
  const isFav = user.favorites.some((id) => String(id) === req.params.attractionId);
  res.json({ favorite: isFav });
});

router.post('/favorites/:attractionId/toggle', auth, async (req, res) => {
  const { attractionId } = req.params;
  const user = await User.findById(req.userId);
  const index = user.favorites.findIndex((id) => String(id) === attractionId);
  if (index >= 0) {
    user.favorites.splice(index, 1);
  } else {
    // ensure attraction exists
    const exists = await Attraction.findById(attractionId);
    if (!exists) return res.status(404).json({ message: 'Attraction not found' });
    user.favorites.push(attractionId);
  }
  await user.save();
  const isFav = user.favorites.some((id) => String(id) === attractionId);
  res.json({ favorite: isFav });
});

// Visited list
router.get('/visited', auth, async (req, res) => {
  const user = await User.findById(req.userId).populate({ path: 'visited', populate: 'district' });
  res.json(user?.visited || []);
});

router.get('/visited/:attractionId', auth, async (req, res) => {
  const user = await User.findById(req.userId);
  const isVisited = user.visited.some((id) => String(id) === req.params.attractionId);
  res.json({ visited: isVisited });
});

router.post('/visited/:attractionId/toggle', auth, async (req, res) => {
  const { attractionId } = req.params;
  const user = await User.findById(req.userId);
  const index = user.visited.findIndex((id) => String(id) === attractionId);
  if (index >= 0) {
    user.visited.splice(index, 1);
  } else {
    const exists = await Attraction.findById(attractionId);
    if (!exists) return res.status(404).json({ message: 'Attraction not found' });
    user.visited.push(attractionId);
  }
  await user.save();
  const isVisited = user.visited.some((id) => String(id) === attractionId);
  res.json({ visited: isVisited });
});

module.exports = router;


