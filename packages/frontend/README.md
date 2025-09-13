# Quotes Management System Frontend

This is the frontend part of the Quotes Management System, built using React, TypeScript, Vite, Redux Toolkit, and TailwindCSS.

## Getting Started

To get started with the frontend application, follow these steps:

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd quotes-management-system
   ```

2. **Navigate to the frontend directory**:
   ```bash
   cd packages/frontend
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

   This will start the Vite development server, and you can access the application at `http://localhost:3000`.

Buzdealz\quotes-management-system\packages\frontend\README.md
# Quotes Management System - Frontend

This is the frontend application for the Quotes Management System.

## Technologies Used

- React
- TypeScript
- Redux Toolkit
- Tailwind CSS
- Vite
- Axios

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
```

2. Create a `.env` file in the root directory with the following content:

```
VITE_API_URL=http://localhost:5000/api
```

### Development

Start the development server:

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173`.

### Building for Production

```bash
npm run build
# or
yarn build
```

### Testing

```bash
npm run test
# or
yarn test
```

## Features

- User authentication (login/register)
- View, add, edit, and delete quotes
- Mark quotes as favorites
- Search and filter quotes
- Role-based access control (admin/user)

## Project Structure

- `/src/components` - Reusable components
- `/src/pages` - Page components
- `/src/hooks` - Custom React hooks
- `/src/store` - Redux store and slices
- `/src/services` - API services
- `/src/types` - TypeScript types and interfaces

## Folder Structure

- `src/`: Contains the source code for the frontend application.
  - `components/`: Reusable components for the application.
  - `hooks/`: Custom hooks for managing state and logic.
  - `pages/`: Page components for different routes.
  - `services/`: API service for making requests to the backend.
  - `store/`: Redux store and slices for state management.
  - `assets/`: Static assets like styles and images.
  
- `public/`: Contains public assets like the favicon.

## Technologies Used

- **React**: A JavaScript library for building user interfaces.
- **TypeScript**: A typed superset of JavaScript that compiles to plain JavaScript.
- **Vite**: A fast build tool and development server.
- **Redux Toolkit**: A library for managing application state.
- **TailwindCSS**: A utility-first CSS framework for styling.

## Contributing

If you would like to contribute to this project, please fork the repository and submit a pull request with your changes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.