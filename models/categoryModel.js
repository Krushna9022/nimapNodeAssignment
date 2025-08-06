const db = require('../db');

// Fetch all categories
const getAll = async () => {
  const [rows] = await db.query("SELECT * FROM categories");
  return rows;
};

// Create a new category
const create = async (name) => {
  await db.query("INSERT INTO categories (name) VALUES (?)", [name]);
};

// Update an existing category
const update = async (id, name) => {
  await db.query("UPDATE categories SET name = ? WHERE id = ?", [name, id]);
};

// Delete a category
const remove = async (id) => {
  await db.query("DELETE FROM categories WHERE id = ?", [id]);
};

// Get a category by ID
const getById = async (id) => {
  const [rows] = await db.query("SELECT * FROM categories WHERE id = ?", [id]);
  return rows[0];
};

// Export all functions
module.exports = {
  getAll,
  create,
  update,
   remove, // because `delete` is a reserved keyword
  getById
};
