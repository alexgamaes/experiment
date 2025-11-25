# Cinema Presidenta

A modern cinema booking application that allows users to view movies, showtimes, and register for shows.

## Features

- **Browse Movies**: View all currently showing movies with details including title, genre, duration, rating, and description
- **View Showtimes**: See available showtimes for each movie with real-time seat availability
- **Book Tickets**: Register for shows by providing your name, email, and number of seats
- **Booking Confirmation**: Receive a unique confirmation code for your booking
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Tech Stack

### Backend
- **Node.js** with Express
- **CORS** for cross-origin resource sharing
- **JSON file storage** for data persistence

### Frontend
- **React** for UI components
- **CSS3** for styling and animations
- **Responsive design** for all screen sizes

## Project Structure

```
cinema-presidenta/
├── server/
│   ├── server.js          # Express server and API endpoints
│   └── data/              # Data storage (auto-generated)
│       ├── movies.json    # Movie and showtime data
│       └── bookings.json  # Customer booking records
├── client/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── MovieList.js
│   │   │   ├── BookingForm.js
│   │   │   └── BookingConfirmation.js
│   │   ├── App.js         # Main application component
│   │   ├── App.css        # Main styles
│   │   └── index.js       # React entry point
│   └── package.json       # Client dependencies
├── package.json           # Server dependencies
└── README.md             # This file
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository** (or navigate to the project directory)

```bash
cd cinema-presidenta
```

2. **Install server dependencies**

```bash
npm install
```

3. **Install client dependencies**

```bash
npm run install-client
```

### Running the Application

You'll need to run both the server and client in separate terminal windows.

#### Terminal 1: Start the Backend Server

```bash
npm run server
```

The server will start on `http://localhost:5000`

#### Terminal 2: Start the Frontend

```bash
npm run client
```

The React app will open automatically in your browser at `http://localhost:3000`

## API Endpoints

### Get All Movies
```
GET /api/movies
```
Returns all movies with their showtimes and available seats.

### Get Single Movie
```
GET /api/movies/:id
```
Returns details for a specific movie.

### Create Booking
```
POST /api/bookings
Content-Type: application/json

{
  "movieId": 1,
  "showtimeId": 1,
  "customerName": "John Doe",
  "customerEmail": "john@example.com",
  "numberOfSeats": 2
}
```
Creates a new booking and returns a confirmation code.

### Get All Bookings
```
GET /api/bookings
```
Returns all bookings (admin/debug endpoint).

## Usage

1. **Browse Movies**: On the home page, you'll see all available movies with their details
2. **Select Showtime**: Each movie displays available showtimes with remaining seats
3. **Book Tickets**: Click "Book Now" on your preferred showtime
4. **Fill Details**: Enter your name, email, and number of seats
5. **Confirm**: Submit the form to receive your booking confirmation
6. **Save Confirmation**: Note your confirmation code for cinema entry

## Features in Detail

### Real-time Seat Availability
- Available seats are updated in real-time after each booking
- "Sold Out" label appears when no seats are available
- Booking form prevents overbooking

### Form Validation
- Required field validation
- Email format validation
- Seat quantity validation
- User-friendly error messages

### Responsive Design
- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly interface

### Modern UI/UX
- Smooth animations and transitions
- Loading states
- Error handling
- Success confirmations

## Sample Data

The application comes pre-loaded with 4 movies:
1. **The Grand Adventure** (Action, PG-13)
2. **Love in Paris** (Romance, PG)
3. **Mystery of the Night** (Thriller, R)
4. **Cosmic Journey** (Sci-Fi, PG-13)

Each movie has 3 showtimes throughout the day.

## Customization

### Adding More Movies

Edit `server/data/movies.json` to add or modify movies. Each movie should have:
- Unique ID
- Title, genre, duration, rating, description
- Poster URL (can use placeholder or real images)
- Array of showtimes with unique IDs and available seats

### Styling

Modify the CSS files in `client/src/` to customize the appearance:
- `App.css` - Main application styles
- `components/MovieList.css` - Movie grid and cards
- `components/BookingForm.css` - Booking form modal
- `components/BookingConfirmation.css` - Confirmation modal

## Future Enhancements

Potential features for future versions:
- User authentication and login
- Booking history for users
- Seat selection (specific seat numbers)
- Payment integration
- Admin panel for managing movies
- Email notifications
- Database integration (MongoDB, PostgreSQL)
- Movie search and filtering
- Trailer previews
- Reviews and ratings

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions, please open an issue on the project repository.

---

**Cinema Presidenta** - Your premier destination for movies! 🎬
