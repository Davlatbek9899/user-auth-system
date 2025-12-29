# User Authentication System

A full-stack authentication system built with FastAPI and vanilla JavaScript. This project implements secure user registration, login, and session management using JWT tokens.

## Screenshots

![Login Screen](/home/davlatbek/Pictures/Login_screenshot.png)
![Dashboard](/home/davlatbek/Pictures/Register_screenshot.png)

## Features

- User registration with email validation
- Secure login with JWT authentication
- Password hashing using bcrypt
- Session management with localStorage
- Responsive design with modern UI
- Real-time form validation
- Protected API endpoints
- SQLite database integration

## Tech Stack

**Backend:**
- FastAPI - Modern Python web framework
- SQLAlchemy - SQL toolkit and ORM
- SQLite - Lightweight database
- python-jose - JWT implementation
- bcrypt - Password hashing
- Pydantic - Data validation

**Frontend:**
- Vanilla JavaScript (ES6+)
- HTML5 & CSS3
- Fetch API for HTTP requests
- No external frameworks required

## Project Structure

```
auth-api/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── auth.py              # Authentication logic
│   ├── models.py            # Database models
│   ├── schemas.py           # Pydantic schemas
│   ├── database.py          # Database configuration
│   └── requirements.txt     # Python dependencies
└── frontend/
    ├── index.html           # Main HTML file
    ├── css/
    │   └── style.css        # Stylesheet
    └── js/
        ├── main.js          # Main application logic
        ├── config.js        # Configuration (deprecated)
        ├── auth.js          # Auth module (deprecated)
        └── app.js           # UI module (deprecated)
```

## Getting Started

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- A modern web browser

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/auth-api.git
cd auth-api
```

2. **Set up Python virtual environment**
```bash
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
```

3. **Install dependencies**
```bash
cd backend
pip install -r requirements.txt
```

### Running the Application

1. **Start the backend server**
```bash
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

2. **Start the frontend server** (in a new terminal)
```bash
cd frontend
python -m http.server 5500
```

The frontend will be available at `http://localhost:5500`

3. **Access the application**
- Open your browser and navigate to `http://localhost:5500`
- Try registering a new account and logging in

## API Documentation

Once the backend is running, visit `http://localhost:8000/docs` for interactive API documentation powered by Swagger UI.

### Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/` | Health check | No |
| POST | `/register` | Register new user | No |
| POST | `/login` | Login user | No |
| GET | `/users/me` | Get current user | Yes |
| POST | `/logout` | Logout user | Yes |

### Example Usage

**Register a new user:**
```bash
curl -X POST "http://localhost:8000/register" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "username": "johndoe",
    "password": "securepass123"
  }'
```

**Login:**
```bash
curl -X POST "http://localhost:8000/login" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "password": "securepass123"
  }'
```

## Security Features

- Passwords are hashed using bcrypt before storage
- JWT tokens with 30-minute expiration
- CORS configuration for cross-origin requests
- Input validation on both frontend and backend
- SQL injection prevention through ORM

## Customization

### Changing Token Expiration

Edit `backend/auth.py`:
```python
ACCESS_TOKEN_EXPIRE_MINUTES = 30  # Change to desired minutes
```

### Changing API URL

Edit `frontend/js/main.js`:
```javascript
const CONFIG = {
    API_URL: 'http://localhost:8000',  // Change to your API URL
    // ...
};
```

### Styling

All styles are in `frontend/css/style.css`. The project uses CSS custom properties for easy theming:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    /* ... */
}
```

## Troubleshooting

**Port already in use:**
```bash
# Find process using the port
lsof -i :8000

# Kill the process
kill -9 <PID>
```

**Database errors:**
```bash
# Remove old database
rm backend/auth.db

# Restart the backend server
```

**CORS errors:**
Make sure both backend and frontend are running on the specified ports.

## Development Notes

This project was developed as a learning exercise to understand:
- RESTful API design
- JWT authentication flow
- Modern JavaScript patterns
- Backend-frontend integration

The code is intentionally kept simple and well-commented for educational purposes.

## Future Improvements

- [ ] Add refresh token mechanism
- [ ] Implement password reset via email
- [ ] Add user profile editing
- [ ] Implement role-based access control
- [ ] Add rate limiting
- [ ] Support for social login (OAuth)
- [ ] Two-factor authentication
- [ ] PostgreSQL support

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/auth-api/issues).

## Author

**Davlatbek**
- GitHub: [@davlatbek](https://github.com/davlatbek)
