const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.index);
router.get('/create', productController.createForm);
router.post('/create', productController.create);
router.get('/edit/:id', productController.editForm);
router.post('/update/:id', productController.update);
router.get('/delete/:id', productController.delete);

module.exports = router;
