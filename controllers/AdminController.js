const Order = require('../models/OrderModel');
const User = require('../models/UserModel');
const Product = require('../models/ProductModel');

exports.getPendingOrders = async (req, res) => {
    try {
        const orders = await Order.find({ status: 'pendingadmin' });
        res.status(200).json({ orders });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.approveOrder = async (req, res) => {
    const { id } = req.params;
    try {
        const order = await Order.findOneAndUpdate(
            { id },
            { status: 'pendingseller' },
            { new: true }
        );
        if (!order) {
            return res.status(404).json({ message: 'Đơn hàng không tồn tại!' });
        }
        res.status(200).json({ message: 'Đơn hàng đã được duyệt', order });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.rejectOrder = async (req, res) => {
    const { id } = req.params;
    try {
        const order = await Order.findOneAndUpdate(
            { id },
            { status: 'cancelled' },
            { new: true }
        );
        if (!order) {
            return res.status(404).json({ message: 'Đơn hàng không tồn tại!' });
        }
        res.status(200).json({ message: 'Đơn hàng đã bị từ chối', order });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({ users });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.deleteUser = async (req, res) => {
    const { userId } = req.params;
    try {
        const user = await User.findOneAndDelete({ id: userId });
        if (!user) {
            return res.status(404).json({ message: 'User không tồn tại!' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json({ products });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalProducts = await Product.countDocuments();
        const pendingOrders = await Order.countDocuments({ status: 'pendingadmin' });
        const totalOrders = await Order.countDocuments();
        res.status(200).json({ totalUsers, totalProducts, pendingOrders, totalOrders });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
