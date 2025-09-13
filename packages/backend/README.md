# Quotes Management System - Backend

This is the backend API for the Quotes Management System, built with Node.js, Express, TypeScript, and PostgreSQL.

## Features

- **Authentication**: JWT-based user authentication with role-based access control
- **Quote Management**: Create, read, update, delete quotes
- **Favorites**: Users can mark quotes as favorites
- **Search & Filter**: Search quotes by text, author, and tags
- **Data Validation**: Request validation using Zod
- **Error Handling**: Centralized error handling with detailed error responses
- **Database**: PostgreSQL with raw SQL queries for data access

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Installation

1. Clone the repository and navigate to the backend directory:

```bash
cd quotes-management-system/packages/backend
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Create a `.env` file in the root directory using the `.env.example` template:

```
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=quotes_db
DB_USER=postgres
DB_PASSWORD=postgres

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:5173
```

4. Create a PostgreSQL database:

```bash
createdb quotes_db
```

5. Run database migrations:

```bash
npm run migrate
# or
yarn migrate
```

### Running the API

```bash
# Development mode
npm run dev
# or
yarn dev

# Production mode
npm run build && npm start
# or
yarn build && yarn start
```

The API will be available at `http://localhost:5000/api`

## API Endpoints

### Authentication

- **Register User**: `POST /api/auth/register`
  ```json
  {
    "username": "johndoe",
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- **Login User**: `POST /api/auth/login`
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```

- **Get User Profile**: `GET /api/auth/profile`
  - Requires: Authentication

- **Update User Profile**: `PUT /api/auth/profile`
  - Requires: Authentication
  ```json
  {
    "username": "newusername",
    "email": "newemail@example.com",
    "password": "newpassword123"
  }
  ```

### Quotes

- **Get All Quotes**: `GET /api/quotes`
  - Query parameters:
    - `search`: Search in text, author, source, and tags
    - `author`: Filter by author
    - `tags`: Filter by tags (comma-separated)
    - `favorites`: Show only favorites (requires authentication)

- **Get Quote by ID**: `GET /api/quotes/:id`

- **Create Quote**: `POST /api/quotes`
  - Requires: Authentication
  ```json
  {
    "text": "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    "author": "Nelson Mandela",
    "source": "Long Walk to Freedom",
    "tags": ["inspiration", "life"]
  }
  ```

- **Update Quote**: `PUT /api/quotes/:id`
  - Requires: Authentication (owner or admin)
  ```json
  {
    "text": "Updated quote text",
    "author": "Updated Author",
    "source": "Updated Source",
    "tags": ["updated", "tags"]
  }
  ```

- **Delete Quote**: `DELETE /api/quotes/:id`
  - Requires: Authentication (owner or admin)

- **Toggle Favorite**: `POST /api/quotes/:id/favorite`
  - Requires: Authentication

- **Get All Tags**: `GET /api/quotes/tags`

## Authentication

This API uses JWT (JSON Web Token) for authentication. To access protected endpoints, you must include the JWT token in the `Authorization` header:

```
Authorization: Bearer <your_jwt_token>
```

## Role-Based Access

The API supports two user roles:

- **User**: Can manage their own quotes
- **Admin**: Can manage all quotes

## Error Handling

The API uses standardized error responses:

```json
{
  "status": "error",
  "code": "NOT_FOUND",
  "message": "Quote not found",
  "errors": []
}
```

## Testing

```bash
npm run test
# or
yarn test
```

## Postman Collection

A Postman collection is available in the `docs` directory for testing the API endpoints.

## License

MIT