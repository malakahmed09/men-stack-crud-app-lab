const mongoose = require('mongoose')

// Create the movie schema
const movieSchema = new mongoose.Schema({
  // Movie title
  title: {
    type: String,
    required: true
  },

  // Movie director
  director: {
    type: String,
    required: true
  },

  // Movie genre
  genre: {
    type: String,
    required: true
  },

  // Movie image URL
  image: {
    type: String
  },

  // Movie rating
  rating: {
    type: Number,
    min: 0,
    max: 10
  },

  // Check if the movie has been watched
  isWatched: {
    type: Boolean,
    default: false
  }
})

// Create the Movie model
const Movie = mongoose.model('Movie', movieSchema)

// Export the model
module.exports = Movie
