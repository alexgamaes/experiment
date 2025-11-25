import React, { useState } from 'react';
import './BookingForm.css';

function BookingForm({ movie, showtime, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    numberOfSeats: 1,
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'numberOfSeats' ? parseInt(value) : value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Name is required';
    }

    if (!formData.customerEmail.trim()) {
      newErrors.customerEmail = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.customerEmail)) {
      newErrors.customerEmail = 'Email is invalid';
    }

    if (formData.numberOfSeats < 1) {
      newErrors.numberOfSeats = 'At least 1 seat is required';
    } else if (formData.numberOfSeats > showtime.availableSeats) {
      newErrors.numberOfSeats = `Only ${showtime.availableSeats} seats available`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit({
        movieId: movie.id,
        showtimeId: showtime.id,
        ...formData,
      });
    } catch (error) {
      setSubmitError(error.message || 'Failed to create booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="booking-form-container" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>

        <h2>Book Your Tickets</h2>

        <div className="booking-summary">
          <h3>{movie.title}</h3>
          <p><strong>Showtime:</strong> {showtime.time}</p>
          <p><strong>Available Seats:</strong> {showtime.availableSeats}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="customerName">Full Name *</label>
            <input
              type="text"
              id="customerName"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              className={errors.customerName ? 'error' : ''}
              disabled={isSubmitting}
            />
            {errors.customerName && (
              <span className="error-message">{errors.customerName}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="customerEmail">Email Address *</label>
            <input
              type="email"
              id="customerEmail"
              name="customerEmail"
              value={formData.customerEmail}
              onChange={handleChange}
              className={errors.customerEmail ? 'error' : ''}
              disabled={isSubmitting}
            />
            {errors.customerEmail && (
              <span className="error-message">{errors.customerEmail}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="numberOfSeats">Number of Seats *</label>
            <input
              type="number"
              id="numberOfSeats"
              name="numberOfSeats"
              min="1"
              max={showtime.availableSeats}
              value={formData.numberOfSeats}
              onChange={handleChange}
              className={errors.numberOfSeats ? 'error' : ''}
              disabled={isSubmitting}
            />
            {errors.numberOfSeats && (
              <span className="error-message">{errors.numberOfSeats}</span>
            )}
          </div>

          {submitError && (
            <div className="submit-error">
              {submitError}
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookingForm;
