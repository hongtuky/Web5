# Login System Documentation

## Overview
A complete authentication system with user registration and login functionality using Node.js/Express backend and React frontend.

## Backend Setup

### Features Implemented:
1. **User Model** (`src/models/user.js`) - Mongoose schema with name, email, password, and role
2. **User Controller** (`src/controllers/userController.js`) - Auth logic with:
   - `registerUser()` - Register new users with password hashing
   - `loginUser()` - Authenticate users with email/password verification
   - `getAllUsers()` - Fetch all users (without passwords)
3. **API Routes** (`src/routes/api.js`) - New endpoints:
   - `POST /v1/api/register` - User registration
   - `POST /v1/api/login` - User login
   - `GET /v1/api/users` - Get all users

### Dependencies:
- **bcryptjs** - Password hashing and comparison (installed)
- **mongoose** - MongoDB ODM
- **express** - Web framework

### Password Security:
- Passwords are hashed with bcryptjs (salt rounds: 10) before storing
- Original passwords are never stored in database
- Password comparison uses secure bcrypt verify method

## Frontend Setup

### Auth Component (`src/components/Auth.jsx`)
Complete authentication interface with:
- **Login Form** - Email & password input
- **Register Form** - Name, email & password input
- **Form Switching** - Toggle between login and register modes
- **User Session** - Display logged-in user info
- **Logout** - Clear session and localStorage
- **Error Handling** - Display API errors to users
- **LocalStorage** - Persist user data on client side

### Styling (`src/components/Auth.css`)
Modern, responsive design with:
- Gradient background
- Card-based layout
- Form validation styling
- Success/error message display
- Hover effects and transitions

### Dependencies:
- **axios** - HTTP client for API requests
- **react** - UI framework

## Usage

### 1. Start Backend Server
```bash
cd BE/01-nodejs-javascript
npm install  # if not done
npm run dev  # or npm start
```
The server will run on `http://localhost:8888`

### 2. Start Frontend Server
```bash
cd FE/00-react-javascript
npm install  # if not done
npm run dev  # or npm start
```

### 3. Integrate Auth Component in React App
Add to your `src/App.jsx`:
```jsx
import Auth from './components/Auth';

function App() {
  return (
    <div>
      <Auth />
    </div>
  );
}

export default App;
```

### 4. API Endpoints

#### Register User
```bash
POST /v1/api/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "status": "success",
  "message": "User registered successfully",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Login User
```bash
POST /v1/api/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Get All Users
```bash
GET /v1/api/users
```

**Response:**
```json
{
  "status": "success",
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    }
  ]
}
```

## Error Handling

### Common Error Responses:

**Missing Fields:**
```json
{
  "status": "error",
  "message": "Name, email and password are required"
}
```

**Email Already Registered:**
```json
{
  "status": "error",
  "message": "Email already registered"
}
```

**Invalid Credentials:**
```json
{
  "status": "error",
  "message": "Invalid email or password"
}
```

## Next Steps (Optional Enhancements)

1. **JWT Tokens** - Add JWT authentication for stateless auth
2. **Email Verification** - Send verification email during registration
3. **Password Reset** - Implement forgot password functionality
4. **Role-based Access Control** - Add middleware for admin/user routes
5. **Refresh Tokens** - Implement token refresh mechanism
6. **2FA** - Two-factor authentication

## File Structure

```
BE/
  01-nodejs-javascript/
    src/
      controllers/
        userController.js (NEW)
      models/
        user.js (UPDATED)
      routes/
        api.js (UPDATED)

FE/
  00-react-javascript/
    src/
      components/
        Auth.jsx (NEW)
        Auth.css (NEW)
```

## Testing

### Using Postman or cURL:

**Register:**
```bash
curl -X POST http://localhost:8888/v1/api/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'
```

**Login:**
```bash
curl -X POST http://localhost:8888/v1/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```
