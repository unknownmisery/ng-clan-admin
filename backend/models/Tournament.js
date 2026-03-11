const mongoose = require('mongoose');

const TournamentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  game: { type: String, required: true },
  date: { type: Date, required: true },
  prizePool: { type: String, required: true },
  maxPlayers: { type: Number, required: true },
  status: { type: String, enum: ['Upcoming', 'Live', 'Finished'], default: 'Upcoming' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Tournament', TournamentSchema);
