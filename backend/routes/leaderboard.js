const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Leaderboard = require('../models/Leaderboard');

router.get('/', async (req, res) => {
  try {
    const players = await Leaderboard.find().sort({ points: -1 });
    const ranked = players.map((p, i) => ({ ...p.toObject(), rank: i + 1 }));
    res.json(ranked);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

router.post('/', auth, async (req, res) => {
  try {
    const player = new Leaderboard(req.body);
    await player.save();
    res.json(player);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const player = await Leaderboard.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(player);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await Leaderboard.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Deleted' });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

module.exports = router;
