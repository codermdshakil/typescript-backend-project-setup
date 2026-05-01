# TypeScript Backend Project Setup

A robust and scalable template for building TypeScript-based backend applications using Node.js, Express, and MongoDB. This project serves as a starting point for creating modular, maintainable backend services with built-in error handling, validation, and authentication features.

## Features

- **Modular Architecture**: Organized structure with separate modules for different functionalities (e.g., users, authentication).
- **TypeScript Support**: Full TypeScript configuration for type safety and better development experience.
- **Express Framework**: Lightweight and flexible web framework for building APIs.
- **MongoDB Integration**: Database connectivity with Mongoose ODM.
- **Authentication & Authorization**: JWT-based authentication with bcrypt for password hashing.
- **Input Validation**: Zod schema validation for request data.
- **Error Handling**: Comprehensive error handling with custom error classes and global error middleware.
- **CORS Support**: Cross-Origin Resource Sharing enabled for API accessibility.
- **Logging**: Morgan middleware for HTTP request logging.
- **Environment Configuration**: dotenv for managing environment variables.
- **ESLint Configuration**: Code linting with TypeScript support.

## Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JSON Web Tokens (JWT), bcrypt
- **Validation**: Zod
- **Development Tools**: ts-node-dev, ESLint, TypeScript

## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/typescript-backend-project-setup.git
   cd typescript-backend-project-setup
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory and add the following variables:
   ```env
   PORT=5000
   DB_URL=mongodb://localhost:27017/your-database-name
   JWT_SECRET=your-jwt-secret-key
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

   The server will start on `http://localhost:5000` (or the port specified in your `.env` file).

## Project Structure

```
src/
├── app.ts                 # Main Express application setup
├── server.ts              # Server initialization and database connection
├── app/
│   ├── config/
│   │   └── env.ts         # Environment variables configuration
│   ├── errorHandlers/
│   │   └── AppError.ts    # Custom error class
│   ├── helpers/
│   │   ├── handleCastError.ts
│   │   ├── handleDuplicateError.ts
│   │   ├── handleValidationError.ts
│   │   └── handleZodError.ts  # Error handling helpers
│   ├── interfaces/
│   │   └── error.types.ts # TypeScript interfaces for errors
│   ├── middlewares/
│   │   ├── globalErrorHandler.ts
│   │   ├── handleNotFoundRoute.ts
│   │   └── validateRequest.ts  # Custom middlewares
│   ├── modules/
│   │   └── user/          # Example user module
│   │       ├── user.controller.ts
│   │       ├── user.interface.ts
│   │       ├── user.model.ts
│   │       ├── user.route.ts
│   │       ├── user.service.ts
│   │       └── user.validation.ts
│   ├── routes/
│   │   └── index.ts       # Main routes index
│   └── utils/
│       ├── catchAsync.ts  # Async error wrapper
│       └── sendResponse.ts # Response utility
├── eslint.config.mjs      # ESLint configuration
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
└── README.md              # Project documentation
```

## Usage

### Adding a New Module

1. Create a new folder under `src/app/modules/` (e.g., `product/`).
2. Create the following files in the module folder:
   - `product.interface.ts`: Define TypeScript interfaces
   - `product.model.ts`: Mongoose schema and model
   - `product.validation.ts`: Zod validation schemas
   - `product.service.ts`: Business logic
   - `product.controller.ts`: Route handlers
   - `product.route.ts`: Express routes
3. Import and use the routes in `src/app/routes/index.ts`.

### API Endpoints

The project includes example user management endpoints. You can test them using tools like Postman or curl.

Example:
- `GET /api/users` - Get all users
- `POST /api/users` - Create a new user
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Scripts

- `npm run dev`: Start the development server with hot reloading
- `npm test`: Run tests (currently not implemented)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License. See the [LICENSE](LICENSE) file for details.

## Support

If you have any questions or need help, feel free to open an issue in the repository.
