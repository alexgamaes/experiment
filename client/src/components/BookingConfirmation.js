import React from 'react';
import './BookingConfirmation.css';

function BookingConfirmation({ booking, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="confirmation-container" onClick={(e) => e.stopPropagation()}>
        <div className="success-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h2>Booking Confirmed!</h2>
        <p className="success-message">
          Your tickets have been successfully booked.
        </p>

        <div className="confirmation-details">
          <div className="detail-row">
            <span className="detail-label">Confirmation Code:</span>
            <span className="detail-value confirmation-code">{booking.confirmationCode}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Movie:</span>
            <span className="detail-value">{booking.movieTitle}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Showtime:</span>
            <span className="detail-value">{booking.showtime}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Name:</span>
            <span className="detail-value">{booking.customerName}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{booking.customerEmail}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Number of Seats:</span>
            <span className="detail-value">{booking.numberOfSeats}</span>
          </div>
        </div>

        <div className="info-message">
          <p>
            A confirmation email has been sent to <strong>{booking.customerEmail}</strong>.
            Please present your confirmation code at the cinema.
          </p>
        </div>

        <button className="close-confirmation-btn" onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
}

export default BookingConfirmation;
