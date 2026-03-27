const express = require('express');
const router = express.Router();
const WishlistController = require('../controllers/WishlistController');

router.post('/add', WishlistController.addToWishlist);
router.delete('/remove/:userId/:productId', WishlistController.removeFromWishlist);
router.get('/get/:userId', WishlistController.getWishlist);
router.get('/check/:userId/:productId', WishlistController.checkWishlist);

module.exports = router;
