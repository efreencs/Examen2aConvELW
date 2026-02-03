const express = require('express');
const router = express.Router();
const bugController = require('../controllers/BugController');
const authMiddleware = require('../middleware/authMiddleware');


router.post('/', authMiddleware, bugController.createBug);
router.get('/filter', authMiddleware, bugController.getBugsFiltrat);
router.get('/stats', authMiddleware, bugController.getStats);
router.get('/:id', authMiddleware, bugController.getReport);
router.patch('/:id/status', authMiddleware, bugController.updateBug);
router.patch('/:id/comment', authMiddleware, bugController.addComment);
router.delete('/:id', authMiddleware, bugController.deleteBug);

module.exports = router;
    