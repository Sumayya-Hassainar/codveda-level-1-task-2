# Codveda Level 1 – Task 2: Simple REST API

## Project Overview

This project is a RESTful API developed using Node.js, Express.js, and MongoDB. It provides CRUD operations to manage product information.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- dotenv

## Project Structure

```text
task2-backend/
├── config/
│   └── db.js
├── models/
│   └── Product.js
├── routes/
│   └── productRoutes.js
├── .env
├── .gitignore
└── server.js
```

## Features

- Create a new product
- Retrieve all products
- Retrieve a product by ID
- Update product details
- Delete a product
- MongoDB database integration
- API error handling

## Product Fields

- name
- category
- price
- stock
- description

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API status |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product by ID |
| POST | `/products` | Create a product |
| PUT | `/products/:id` | Update a product |
| DELETE | `/products/:id` | Delete a product |

## Installation and Setup

1. Clone the repository.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the backend root folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

5. Start the server:

```bash
npm run dev
```

If your project does not have a `dev` script, use the start command configured in `package.json`.

## Testing

Test the API using Postman or another API client.

Check the health endpoint:

`GET http://localhost:5000/api/health`

## Security

- Environment variables are stored in `.env`.
- The `.env` file should not be committed to GitHub.
- `.gitignore` excludes sensitive configuration files.

## Author

Developed as part of the **Codveda Technologies – Level 1 Internship Task 2**.