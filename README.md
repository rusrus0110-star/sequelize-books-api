# Sequelize Books API

Simple CRUD API for managing books using Node.js, Express, Sequelize, and MySQL.

## Technologies

- Node.js
- Express
- Sequelize
- Sequelize CLI
- MySQL
- MySQL2
- dotenv
- nodemon

API Endpoints
GET /books

Returns all books.

POST /books

Creates a new book.

PUT /books/:id

Updates a book by ID.

Project Structure
config/
config.js
db.js

models/
book.js

migrations/
create-books-table.cjs

server.js
package.json
README.md
.env.example
.gitignore
