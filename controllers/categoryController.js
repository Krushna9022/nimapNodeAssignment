const Category = require('../models/categoryModel');
const Product=require('../models/productModel')
// List all categories
const index = async (req, res) => {
  const categories = await Category.getAll();
  res.render('category/index', { categories });
};

const createForm = async (req, res) => {
  res.render('category/form', { category: null });
};

// Create a new category
const create = async (req, res) => {
  await Category.create(req.body.name);
  res.redirect('/category');
};

// Show edit form
const editForm = async (req, res) => {
  const category = await Category.getById(req.params.id);
  res.render('category/form', { category });
};

// Update existing category
const update = async (req, res) => {
  await Category.update(req.params.id, req.body.name);
  res.redirect('/category');
};

// Delete category
const remove = async (req, res) => {
  const categoryId = req.params.id;

  // Check if any products are using this category
  const productCount = await Product.countByCategoryId(categoryId);

  if (productCount > 0) {
    return res.send(`
      <h3 style="color: red; text-align: center;">
        Cannot delete category. It is used in ${productCount} product(s).
        <br/><a href="/category">Go Back</a>
      </h3>
    `);
  }

  await Category.remove(categoryId);
  res.redirect('/category');
};

// Export all methods individually
module.exports = {
  index,
  createForm,
  create,
  editForm,
  update,
   remove 
};
