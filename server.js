import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/db.js";
import Book from "./models/book.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3333;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Books API is running",
  });
});

app.get("/books", async (req, res) => {
  try {
    const books = await Book.findAll({
      order: [["id", "ASC"]],
    });

    res.status(200).json({
      success: true,
      data: books,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get books",
      error: error.message,
    });
  }
});

app.post("/books", async (req, res) => {
  try {
    const { title, author, year } = req.body;

    if (!title || !author || year === undefined) {
      return res.status(400).json({
        success: false,
        message: "Title, author and year are required",
      });
    }

    const numericYear = Number(year);

    if (!Number.isInteger(numericYear)) {
      return res.status(400).json({
        success: false,
        message: "Year must be an integer",
      });
    }

    if (numericYear < 0) {
      return res.status(400).json({
        success: false,
        message: "Year cannot be negative",
      });
    }

    const book = await Book.create({
      title,
      author,
      year: numericYear,
    });

    res.status(201).json({
      success: true,
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create book",
      error: error.message,
    });
  }
});

app.put("/books/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, year } = req.body;

    const book = await Book.findByPk(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    const updatedData = {};

    if (title !== undefined) {
      updatedData.title = title;
    }

    if (author !== undefined) {
      updatedData.author = author;
    }

    if (year !== undefined) {
      const numericYear = Number(year);

      if (!Number.isInteger(numericYear)) {
        return res.status(400).json({
          success: false,
          message: "Year must be an integer",
        });
      }

      if (numericYear < 0) {
        return res.status(400).json({
          success: false,
          message: "Year cannot be negative",
        });
      }

      updatedData.year = numericYear;
    }

    await book.update(updatedData);

    res.status(200).json({
      success: true,
      data: book,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update book",
      error: error.message,
    });
  }
});

app.delete("/books/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCount = await Book.destroy({
      where: { id },
    });

    if (deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete book",
      error: error.message,
    });
  }
});

app.listen(PORT, async () => {
  try {
    await sequelize.authenticate();

    console.log("Database connection has been established successfully.");
    console.log(`Server is running on http://localhost:${PORT}`);
  } catch (error) {
    console.error("Unable to connect to the database:", error.message);
  }
});
