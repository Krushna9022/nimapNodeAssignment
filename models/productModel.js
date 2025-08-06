const db = require('../db');

// Get paginated products with category info
const getAllPaginated = async (page, pageSize) => {
  const offset = (page - 1) * pageSize;
  const [rows] = await db.query(`
    SELECT p.id as ProductId, p.name as ProductName, c.name as CategoryName, c.id as CategoryId 
    FROM products p
    JOIN categories c ON p.category_id = c.id
    LIMIT ? OFFSET ?
  `, [pageSize, offset]);
  return rows;
};

// Get total product count (for pagination)
const countAll = async () => {
  const [rows] = await db.query("SELECT COUNT(*) as total FROM products");
  return rows[0].total;
};

// Create a new product
const create = async (product) => {
  await db.query("INSERT INTO products (name, category_id) VALUES (?, ?)", [product.name, product.category_id]);
};

// Update an existing product
const update = async (id, product) => {
  await db.query("UPDATE products SET name = ?, category_id = ? WHERE id = ?", [product.name, product.category_id, id]);
};

// Delete a product by ID
const remove = async (id) => {
  await db.query("DELETE FROM products WHERE id = ?", [id]);
};

// Get product by ID
const getById = async (id) => {
  const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
  return rows[0];
};

// Count products by category ID
const countByCategoryId = async (categoryId) => {
  const [rows] = await db.query("SELECT COUNT(*) AS count FROM products WHERE category_id = ?", [categoryId]);
  return rows[0].count;
};

// Export all functions
module.exports = {
  getAllPaginated,
  countAll,
  create,
  update,
  delete: remove, // 'delete' is reserved
  getById,
  countByCategoryId
};
