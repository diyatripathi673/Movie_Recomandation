const mongoose = require('mongoose');

const RecommendationSchema = new mongoose.Schema({
	user_input: { type: String, required: true },
	recommended_movies: { type: [String], required: true }, // array of strings
	createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Recommendation', RecommendationSchema);
