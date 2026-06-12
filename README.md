# Krishna Kalluraya Portfolio

Canonical website: https://krishnakalluraya.in

This repository contains the portfolio website for Krishna Kalluraya, a full-stack MERN developer building responsive React, Node.js, Express, and MongoDB applications.

## Tech Stack

**Frontend:**
- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

**Backend:**
- Node.js
- Express.js
- JWT Authentication
- JSON file storage

## Local Development

```sh
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
npm i
npm run dev
```

## Backend API

This project includes a backend API server for authentication and blog post management.

### Setup Backend

Create a `.env` file in the root directory:

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:8080
ADMIN_USERNAME=admin
ADMIN_PASSWORD=password
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
```

Start the backend server:

```bash
npm run dev:server
```

Or run both frontend and backend together:

```bash
npm run dev:all
```

### API Endpoints

- Authentication: `/api/auth/login`, `/api/auth/verify`
- Blog Posts: `/api/blog` (GET, POST), `/api/blog/:id` (GET, PUT, DELETE)

See `server/README.md` for detailed API documentation.

## SEO Files

- `public/sitemap.xml`
- `public/robots.txt`
- `public/llms.txt`
- route-aware metadata in `src/components/SeoManager.tsx`
