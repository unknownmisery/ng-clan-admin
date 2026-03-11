const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Announcement = require('../models/Announcement');

// GET all announcements (public)
router.get('/', async (req, res) => {
  try {
    const announcements = await Announcement.find({ published: true }).sort({ createdAt: -1 });
    res.json(announcements);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// GET all announcements (admin)
router.get('/all', auth, async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ createdAt: -1 });
    res.json(announcements);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// POST create
router.post('/', auth, async (req, res) => {
  try {
    const announcement = new Announcement(req.body);
    await announcement.save();
    res.json(announcement);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// PUT update
router.put('/:id', auth, async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(announcement);
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

// DELETE
router.delete('/:id', auth, async (req, res) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Deleted' });
  } catch (err) { res.status(500).json({ msg: err.message }); }
});

module.exports = router;
