const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Data file paths
const DATA_DIR = path.join(__dirname, 'data');
const MOVIES_FILE = path.join(DATA_DIR, 'movies.json');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

// Initialize data files if they don't exist
if (!fs.existsSync(MOVIES_FILE)) {
  const initialMovies = [
    {
      id: 1,
      title: "The Grand Adventure",
      genre: "Action",
      duration: 120,
      rating: "PG-13",
      description: "An epic journey across uncharted territories",
      poster: "https://via.placeholder.com/300x450/FF6B6B/FFFFFF?text=The+Grand+Adventure",
      showtimes: [
        { id: 1, time: "14:00", availableSeats: 50 },
        { id: 2, time: "17:30", availableSeats: 50 },
        { id: 3, time: "20:00", availableSeats: 50 }
      ]
    },
    {
      id: 2,
      title: "Love in Paris",
      genre: "Romance",
      duration: 105,
      rating: "PG",
      description: "A heartwarming tale of love in the city of lights",
      poster: "https://via.placeholder.com/300x450/FF69B4/FFFFFF?text=Love+in+Paris",
      showtimes: [
        { id: 4, time: "15:00", availableSeats: 40 },
        { id: 5, time: "18:00", availableSeats: 40 },
        { id: 6, time: "21:00", availableSeats: 40 }
      ]
    },
    {
      id: 3,
      title: "Mystery of the Night",
      genre: "Thriller",
      duration: 115,
      rating: "R",
      description: "A gripping thriller that will keep you on the edge of your seat",
      poster: "https://via.placeholder.com/300x450/4A4A4A/FFFFFF?text=Mystery+of+the+Night",
      showtimes: [
        { id: 7, time: "16:00", availableSeats: 45 },
        { id: 8, time: "19:00", availableSeats: 45 },
        { id: 9, time: "22:00", availableSeats: 45 }
      ]
    },
    {
      id: 4,
      title: "Cosmic Journey",
      genre: "Sci-Fi",
      duration: 140,
      rating: "PG-13",
      description: "Explore the universe in this stunning space adventure",
      poster: "https://via.placeholder.com/300x450/4169E1/FFFFFF?text=Cosmic+Journey",
      showtimes: [
        { id: 10, time: "13:00", availableSeats: 60 },
        { id: 11, time: "16:30", availableSeats: 60 },
        { id: 12, time: "20:30", availableSeats: 60 }
      ]
    }
  ];
  fs.writeFileSync(MOVIES_FILE, JSON.stringify(initialMovies, null, 2));
}

if (!fs.existsSync(BOOKINGS_FILE)) {
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify([], null, 2));
}

// Helper functions
const readMovies = () => {
  const data = fs.readFileSync(MOVIES_FILE, 'utf8');
  return JSON.parse(data);
};

const writeMovies = (movies) => {
  fs.writeFileSync(MOVIES_FILE, JSON.stringify(movies, null, 2));
};

const readBookings = () => {
  const data = fs.readFileSync(BOOKINGS_FILE, 'utf8');
  return JSON.parse(data);
};

const writeBookings = (bookings) => {
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
};

// API Routes

// Get all movies with showtimes
app.get('/api/movies', (req, res) => {
  try {
    const movies = readMovies();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
});

// Get a specific movie
app.get('/api/movies/:id', (req, res) => {
  try {
    const movies = readMovies();
    const movie = movies.find(m => m.id === parseInt(req.params.id));
    if (movie) {
      res.json(movie);
    } else {
      res.status(404).json({ error: 'Movie not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch movie' });
  }
});

// Create a booking
app.post('/api/bookings', (req, res) => {
  try {
    const { movieId, showtimeId, customerName, customerEmail, numberOfSeats } = req.body;

    // Validation
    if (!movieId || !showtimeId || !customerName || !customerEmail || !numberOfSeats) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (numberOfSeats < 1) {
      return res.status(400).json({ error: 'Number of seats must be at least 1' });
    }

    // Get movies and check availability
    const movies = readMovies();
    const movie = movies.find(m => m.id === parseInt(movieId));

    if (!movie) {
      return res.status(404).json({ error: 'Movie not found' });
    }

    const showtime = movie.showtimes.find(s => s.id === parseInt(showtimeId));

    if (!showtime) {
      return res.status(404).json({ error: 'Showtime not found' });
    }

    if (showtime.availableSeats < numberOfSeats) {
      return res.status(400).json({
        error: `Not enough seats available. Only ${showtime.availableSeats} seats remaining`
      });
    }

    // Create booking
    const bookings = readBookings();
    const newBooking = {
      id: bookings.length + 1,
      movieId: parseInt(movieId),
      movieTitle: movie.title,
      showtimeId: parseInt(showtimeId),
      showtime: showtime.time,
      customerName,
      customerEmail,
      numberOfSeats,
      bookingDate: new Date().toISOString(),
      confirmationCode: `CP${Date.now().toString().slice(-8)}`
    };

    bookings.push(newBooking);
    writeBookings(bookings);

    // Update available seats
    showtime.availableSeats -= numberOfSeats;
    writeMovies(movies);

    res.status(201).json({
      message: 'Booking created successfully',
      booking: newBooking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// Get all bookings (optional - for admin purposes)
app.get('/api/bookings', (req, res) => {
  try {
    const bookings = readBookings();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Cinema Presidenta API is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Cinema Presidenta server is running on port ${PORT}`);
});
