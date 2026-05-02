# Backend API Server

This is the backend API server for the blog application, built with Express.js.

## Features

- **Authentication**: JWT-based authentication for admin users
- **Blog Posts**: Full CRUD operations for blog posts
- **JSON Storage**: Blog posts are stored in a JSON file (can be easily migrated to a database)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory (or copy from `.env.example`):
```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:8080

# Authentication
ADMIN_USERNAME=admin
ADMIN_PASSWORD=password
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
```

3. Start the server:
```bash
npm run dev:server
```

Or run both frontend and backend together:
```bash
npm run dev:all
```

## API Endpoints

### Authentication

- `POST /api/auth/login` - Login with username and password
  - Body: `{ username: string, password: string }`
  - Returns: `{ success: boolean, token: string, user: object }`

- `GET /api/auth/verify` - Verify JWT token
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ success: boolean, user: object }`

### Blog Posts

- `GET /api/blog` - Get all blog posts
  - Returns: `{ success: boolean, data: BlogPost[] }`

- `GET /api/blog/:id` - Get a single blog post
  - Returns: `{ success: boolean, data: BlogPost }`

- `POST /api/blog` - Create a new blog post (Protected)
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ title: string, excerpt?: string, content: string, category: string, readTime: string }`
  - Returns: `{ success: boolean, data: BlogPost }`

- `PUT /api/blog/:id` - Update a blog post (Protected)
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ title?: string, excerpt?: string, content?: string, category?: string, readTime?: string }`
  - Returns: `{ success: boolean, data: BlogPost }`

- `DELETE /api/blog/:id` - Delete a blog post (Protected)
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ success: boolean, message: string }`

## Data Storage

Blog posts are stored in `server/data/blogPosts.json`. In production, you should migrate to a proper database (MongoDB, PostgreSQL, etc.).

## Security Notes

- Change `JWT_SECRET` to a strong random string in production
- Change default `ADMIN_USERNAME` and `ADMIN_PASSWORD` in production
- Consider implementing password hashing with bcrypt (currently using plain text comparison for simplicity)
- Add rate limiting for production
- Add input validation and sanitization
- Use HTTPS in production

