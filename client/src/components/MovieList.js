import React from 'react';
import './MovieList.css';

function MovieList({ movies, onBookNow }) {
  if (!movies || movies.length === 0) {
    return (
      <div className="no-movies">
        <p>No movies available at the moment.</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      <h2 className="section-title">Now Showing</h2>
      <div className="movies-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <div className="movie-poster">
              <img src={movie.poster} alt={movie.title} />
              <div className="movie-rating">{movie.rating}</div>
            </div>
            <div className="movie-details">
              <h3 className="movie-title">{movie.title}</h3>
              <p className="movie-genre">{movie.genre}</p>
              <p className="movie-description">{movie.description}</p>
              <p className="movie-duration">Duration: {movie.duration} min</p>

              <div className="showtimes-section">
                <h4>Showtimes</h4>
                <div className="showtimes-grid">
                  {movie.showtimes.map((showtime) => (
                    <div key={showtime.id} className="showtime-card">
                      <div className="showtime-time">{showtime.time}</div>
                      <div className="showtime-seats">
                        {showtime.availableSeats} seats left
                      </div>
                      <button
                        className="book-btn"
                        onClick={() => onBookNow(movie, showtime)}
                        disabled={showtime.availableSeats === 0}
                      >
                        {showtime.availableSeats === 0 ? 'Sold Out' : 'Book Now'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;
