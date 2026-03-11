const mongoose = require('mongoose');

const LeaderboardSchema = new mongoose.Schema({
  playerName: { type: String, required: true },
  clanTag: { type: String, default: '几弓×' },
  points: { type: Number, default: 0 },
  kills: { type: Number, default: 0 },
  wins: { type: Number, default: 0 },
  rank: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Leaderboard', LeaderboardSchema);
