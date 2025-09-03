# 📘 Book Catalog API

A RESTful API for managing a book catalog with JWT-based authentication. Built with Node.js, Express, and MongoDB.

## 🚀 Features

- **User Authentication**: JWT-based registration and login
- **Book Management**: Full CRUD operations for books
- **Security**: Password encryption, input validation, rate limiting
- **Search & Filter**: Advanced search and filtering capabilities
- **Pagination**: Efficient data pagination
- **Error Handling**: Comprehensive error handling and validation
- **API Documentation**: Well-documented endpoints

## 🛠 Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs, express-rate-limit
- **Validation**: express-validator
- **Development**: nodemon

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (running locally or MongoDB Atlas)
- [Git](https://git-scm.com/)

## ⚡ Quick Start

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd book-catalog-api
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Setup
Create a `.env` file in the root directory and add:

```env
# Server Configuration
NODE_ENV=development
PORT=5000

# Database Configuration
MONGO_URI=mongodb://localhost:27017/bookcatalog

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
JWT_EXPIRE=30d
```

**Important**: Change the `JWT_SECRET` to a strong, unique value in production!

### 4. Start the Server

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📚 API Endpoints

### Authentication Endpoints

#### Register User
```http
POST /api/users/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Login User
```http
POST /api/users/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Get User Profile
```http
GET /api/users/profile
Authorization: Bearer <your-jwt-token>
```

### Book Endpoints

#### Get All Books (Public)
```http
GET /api/books
```

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10, max: 50)
- `sort` - Sort field (default: createdAt)
- `order` - Sort order: asc/desc (default: desc)
- `search` - Search in title and author
- `genre` - Filter by genre
- `author` - Filter by author
- `inStock` - Filter by stock status (true/false)

**Example:**
```http
GET /api/books?page=1&limit=5&genre=Fiction&search=atomic&inStock=true
```

#### Get Book by ID (Public)
```http
GET /api/books/:id
```

#### Create Book (Protected)
```http
POST /api/books
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "title": "Atomic Habits",
  "author": "James Clear",
  "genre": "Self-Help",
  "price": 499,
  "inStock": true,
  "description": "An Easy & Proven Way to Build Good Habits & Break Bad Ones",
  "publishedYear": 2018,
  "isbn": "9780735211292"
}
```

#### Update Book (Protected)
```http
PUT /api/books/:id
Authorization: Bearer <your-jwt-token>
Content-Type: application/json

{
  "price": 550,
  "inStock": false
}
```

#### Delete Book (Protected)
```http
DELETE /api/books/:id
Authorization: Bearer <your-jwt-token>
```

## 📝 Book Genres

Valid genres for books:
- Fiction
- Non-Fiction
- Mystery
- Romance
- Thriller
- Science Fiction
- Fantasy
- Biography
- History
- Self-Help
- Business
- Technology
- Health
- Travel
- Children
- Other

## 🔒 Authentication

This API uses JWT (JSON Web Tokens) for authentication. After successful login/registration, you'll receive a token that must be included in the `Authorization` header for protected routes:

```http
Authorization: Bearer <your-jwt-token>
```

Tokens expire in 30 days by default.

## 📊 Response Format

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data here
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description"
}
```

## 🧪 Testing with Postman

1. Import the provided Postman collection: `Book_Catalog_API.postman_collection.json`
2. Import the environment file: `BookAPI.postman_environment.json`
3. Set your base URL in the environment (default: `http://localhost:5000`)
4. Test the endpoints in this order:
   - Register a user
   - Login to get JWT token
   - Use the token for protected endpoints

## 🚀 Deployment

### Deploy to Render

1. Push your code to GitHub
2. Create a new Web Service on [Render](https://render.com/)
3. Connect your GitHub repository
4. Set the following:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment Variables**:
     - `NODE_ENV=production`
     - `MONGO_URI=<your-mongodb-atlas-uri>`
     - `JWT_SECRET=<your-strong-jwt-secret>`
     - `PORT=` (leave empty, Render will set this)

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts
4. Set environment variables in the Vercel dashboard

## 📁 Project Structure

```
book-catalog-api/
├── controllers/           # Request handlers
│   ├── bookController.js
│   └── userController.js
├── middleware/           # Custom middleware
│   ├── auth.js
│   ├── errorHandler.js
│   └── validation.js
├── models/              # Database models
│   ├── Book.js
│   └── User.js
├── routes/              # Route definitions
│   ├── bookRoutes.js
│   └── userRoutes.js
├── .env                 # Environment variables
├── .env.example         # Environment variables template
├── package.json         # Dependencies and scripts
├── server.js            # Application entry point
└── README.md           # Project documentation
```

## 🔧 Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `NODE_ENV` | Environment mode | development | No |
| `PORT` | Server port | 5000 | No |
| `MONGO_URI` | MongoDB connection string | mongodb://localhost:27017/bookcatalog | Yes |
| `JWT_SECRET` | JWT signing secret | - | Yes |
| `JWT_EXPIRE` | JWT expiration time | 30d | No |

## 🛡 Security Features

- Password hashing with bcryptjs (cost: 12)
- JWT-based authentication
- Input validation and sanitization
- Rate limiting (100 requests per 15 minutes)
- CORS protection
- Error message sanitization
- MongoDB injection protection

## ❌ Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running locally
- Check your `MONGO_URI` in the `.env` file
- For MongoDB Atlas, ensure IP whitelist is configured

### JWT Token Errors
- Ensure `JWT_SECRET` is set in environment variables
- Check token format: `Bearer <token>`
- Verify token hasn't expired

### Port Already in Use
- Change the `PORT` in `.env` file
- Kill the process using: `npx kill-port 5000`

## 📞 Support

If you encounter any issues:

1. Check the server logs for detailed error messages
2. Verify all environment variables are set correctly
3. Ensure MongoDB is running and accessible
4. Check that all dependencies are installed

## 📄 License

This project is licensed under the MIT License.

---

**Note**: Remember to change default passwords and secrets before deploying to production!
