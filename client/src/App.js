import React, { useState, useEffect } from 'react';
import './App.css';
import MovieList from './components/MovieList';
import BookingForm from './components/BookingForm';
import BookingConfirmation from './components/BookingConfirmation';

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingConfirmation, setBookingConfirmation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/movies');
      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }
      const data = await response.json();
      setMovies(data);
      setError(null);
    } catch (err) {
      setError('Unable to load movies. Please try again later.');
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (movie, showtime) => {
    setSelectedMovie(movie);
    setSelectedShowtime(showtime);
    setShowBookingForm(true);
  };

  const handleBookingSubmit = async (bookingData) => {
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create booking');
      }

      setBookingConfirmation(data.booking);
      setShowBookingForm(false);

      // Refresh movies to update available seats
      fetchMovies();
    } catch (err) {
      throw err;
    }
  };

  const handleCloseBooking = () => {
    setShowBookingForm(false);
    setSelectedMovie(null);
    setSelectedShowtime(null);
  };

  const handleCloseConfirmation = () => {
    setBookingConfirmation(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎬 Cinema Presidenta</h1>
        <p>Your premier destination for movies</p>
      </header>

      <main className="App-main">
        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading movies...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchMovies}>Try Again</button>
          </div>
        )}

        {!loading && !error && (
          <MovieList
            movies={movies}
            onBookNow={handleBookNow}
          />
        )}
      </main>

      {showBookingForm && (
        <BookingForm
          movie={selectedMovie}
          showtime={selectedShowtime}
          onSubmit={handleBookingSubmit}
          onClose={handleCloseBooking}
        />
      )}

      {bookingConfirmation && (
        <BookingConfirmation
          booking={bookingConfirmation}
          onClose={handleCloseConfirmation}
        />
      )}

      <footer className="App-footer">
        <p>&copy; 2024 Cinema Presidenta. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
