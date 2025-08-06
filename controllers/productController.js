const Product = require('../models/productModel');
const Category = require('../models/categoryModel');

// Show paginated product list
const index = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const pageSize = 5;

  const products = await Product.getAllPaginated(page, pageSize);
  const total = await Product.countAll();
  const totalPages = Math.ceil(total / pageSize);

  res.render('product/index', {
    products,
    currentPage: page,
    totalPages
  });
};

// Show create product form
const createForm = async (req, res) => {
  const categories = await Category.getAll();
  res.render('product/form', { categories, product: null });
};

// Handle product creation
const create = async (req, res) => {
  await Product.create(req.body);
  res.redirect('/product');
};

// Show edit form
const editForm = async (req, res) => {
  const categories = await Category.getAll();
  const product = await Product.getById(req.params.id);
  res.render('product/form', { product, categories });
};

// Update product
const update = async (req, res) => {
  await Product.update(req.params.id, req.body);
  res.redirect('/product');
};

// Delete product
const remove = async (req, res) => {
  await Product.delete(req.params.id);
  res.redirect('/product');
};

// Export all functions individually
module.exports = {
  index,
  createForm,
  create,
  editForm,
  update,
  delete: remove // 'delete' is reserved, so alias it
};
