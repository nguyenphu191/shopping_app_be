const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/AdminController');

router.get('/stats', AdminController.getDashboardStats);
router.get('/orders/pending', AdminController.getPendingOrders);
router.patch('/orders/approve/:id', AdminController.approveOrder);
router.patch('/orders/reject/:id', AdminController.rejectOrder);
router.get('/users', AdminController.getAllUsers);
router.delete('/users/:userId', AdminController.deleteUser);
router.get('/products', AdminController.getAllProducts);

module.exports = router;
