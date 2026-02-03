const express = require('express');
const router = express.Router();
const bookController = require('../controllers/BookController');
const authMiddleware = require('../middleware/authMiddleware');
const adminMiddleware = require('../middleware/adminMiddleware');

router.post('/', authMiddleware, adminMiddleware, bookController.createBook);
router.get('/search',authMiddleware, bookController.searchBooks);
router.get('/category/:categoria',authMiddleware, bookController.getBooksByCategory);
router.get('/',authMiddleware, bookController.getAllBooks);
router.get('/:id',authMiddleware, bookController.getBookById);
router.put('/:id', authMiddleware, adminMiddleware, bookController.updateBook);
router.delete('/:id', authMiddleware, adminMiddleware, bookController.deleteBook);

module.exports = router;