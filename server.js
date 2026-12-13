// Import express
const express = require('express')

// Create the app
const app = express()

// Set EJS as the view engine
app.set('view engine', 'ejs')

// Middleware to read form data
app.use(express.urlencoded({ extended: false }))
// Serve static files
app.use(express.static('public'))

// Test route
app.get('/test', (req, res) => {
  res.send('The Movies App is working!')
})

// Home page route
app.get('/', (req, res) => {
  res.render('home.ejs')
})


// Start the server
app.listen(3000, () => {
  console.log('Listening on port 3000')
})