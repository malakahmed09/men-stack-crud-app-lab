const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')

const methodOverride = require('method-override')

// server.js
const express = require('express')
const morgan = require('morgan')
const app = express()

// Set EJS as the view engine
app.set('view engine', 'ejs')

const Movie = require('./models/movie.js')

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI).catch((error) => {
  console.log('MongoDB connection error:', error.message)
})

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}`)
})

app.use(morgan('dev'))
app.use(express.urlencoded({ extended: false }))

// Send the files to the browser
app.use(express.static('public'))

app.use(methodOverride('_method'))

// Test route
app.get('/test', (req, res) => {
  res.send('The Movies App is working!')
})

// Home page route
app.get('/', (req, res) => {
  res.render('home.ejs')
})

// Render the new movie page
app.get('/movies/new', (req, res) => {
  res.render('movies/new.ejs')
})


// Create a new movie
app.post('/movies', async (req, res) => {

  // Check if the movie has been watched
  if (req.body.isWatched === 'on') {
    req.body.isWatched = true
  } else {
    req.body.isWatched = false
  }

  // Save the movie in MongoDB
  const createdMovie = await Movie.create(req.body)
  console.log(createdMovie)

  res.redirect('/movies')
})

// Display all movies
app.get('/movies', async (req, res) => {

  // Find all movies in MongoDB
  const allMovies = await Movie.find({})
  console.log(allMovies)

  res.render('movies/index.ejs', {
    movies: allMovies
  })
})

// Display the edit page
app.get('/movies/:movieId/edit', async (req, res) => {
  const foundMovie = await Movie.findById(req.params.movieId)

  res.render('movies/edit.ejs', {
    movie: foundMovie
  })
})


// Display one movie
app.get('/movies/:movieId', async (req, res) => {
  const foundMovie = await Movie.findById(req.params.movieId)
  console.log(foundMovie)

  res.render('movies/show.ejs', {
    movie: foundMovie
  })
})


// Update a movie
app.put('/movies/:movieId', async (req, res) => {

  // Check if the movie has been watched
  if (req.body.isWatched === 'on') {
    req.body.isWatched = true
  } else {
    req.body.isWatched = false
  }

  // Update the movie in MongoDB
  await Movie.findByIdAndUpdate(req.params.movieId, req.body)

  res.redirect(`/movies/${req.params.movieId}`)
})

// Delete a movie
app.delete('/movies/:movieId', async (req, res) => {

  // Delete the movie from MongoDB
  await Movie.findByIdAndDelete(req.params.movieId)

  res.redirect('/movies')
})

// Start the server
app.listen(3000, () => {
  console.log('Listening on port 3000')
})