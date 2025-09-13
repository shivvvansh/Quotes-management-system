# Quotes Management System

A full-stack application for managing and discovering quotes with user authentication, favorites, and search functionality.

## 📋 Overview

The Quotes Management System is a comprehensive full-stack application that allows users to create, manage, share, and discover quotes. Built as a monorepo with a Node.js/Express backend and React frontend, it demonstrates modern web development practices and architecture.

### Features

- **User Authentication**: Register, login, and profile management
- **Quote Management**: Create, read, update, and delete quotes
- **Favorites**: Mark quotes as favorites for quick access
- **Search & Filter**: Find quotes by text, author, or tags
- **Role-based Access**: Admin and regular user permissions
- **Responsive UI**: Mobile-friendly interface built with TailwindCSS

## 🏗️ Architecture

The project is structured as a monorepo with two main packages:

```
quotes-management-system/
├── packages/
│   ├── backend/         # Node.js, Express, TypeScript, PostgreSQL
│   └── frontend/        # React, TypeScript, Vite, Redux, TailwindCSS
├── docker-compose.yml   # Docker configuration for development
├── package.json         # Root package.json for monorepo management
└── README.md            # Project documentation
```

### Backend Architecture

- **Node.js & Express**: REST API framework
- **TypeScript**: Type safety and improved developer experience
- **PostgreSQL**: Relational database for data storage
- **JWT Authentication**: Secure user authentication
- **Zod**: Request validation
- **Error Handling**: Centralized error management

### Frontend Architecture

- **React**: UI library
- **TypeScript**: Type safety
- **Vite**: Fast development server and build tool
- **Redux Toolkit**: State management
- **React Router**: Client-side routing
- **TailwindCSS**: Utility-first CSS framework
- **Axios**: HTTP client

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### Setup & Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/quotes-management-system.git
cd quotes-management-system
```

2. Install root dependencies:

```bash
npm install
# or
yarn install
```

3. Set up and start the backend:

```bash
cd packages/backend
npm install
# Create and configure .env file from .env.example
npm run migrate  # Run database migrations
npm run dev      # Start development server
```

4. Set up and start the frontend:

```bash
cd packages/frontend
npm install
# Create and configure .env file if needed
npm run dev
```

5. (Optional) Using Docker:

```bash
docker-compose up
```

## 📝 Usage Guide

### Backend API

The backend runs on `http://localhost:5000` and provides the following API endpoints:

- **Authentication**:
  - `POST /api/auth/register`: Register a new user
  - `POST /api/auth/login`: Login a user
  - `GET /api/auth/profile`: Get user profile

- **Quotes**:
  - `GET /api/quotes`: Get all quotes (with filtering)
  - `GET /api/quotes/:id`: Get a quote by ID
  - `POST /api/quotes`: Create a new quote
  - `PUT /api/quotes/:id`: Update a quote
  - `DELETE /api/quotes/:id`: Delete a quote
  - `POST /api/quotes/:id/favorite`: Toggle favorite status

See the backend README for detailed API documentation.

### Frontend Application

The frontend runs on `http://localhost:5173` and includes:

- **Authentication**: Login and registration pages
- **Dashboard**: View all quotes with filtering options
- **Quote Management**: Add, edit, and delete quotes
- **Favorites**: Mark and view favorite quotes

## 🛠️ Development

### Running Tests

```bash
# Backend tests
cd packages/backend
npm run test

# Frontend tests
cd packages/frontend
npm run test
```

### Linting

```bash
# Backend
cd packages/backend
npm run lint

# Frontend
cd packages/frontend
npm run lint
```

## 📚 Documentation

- [Backend Documentation](./packages/backend/README.md)
- [Frontend Documentation](./packages/frontend/README.md)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.