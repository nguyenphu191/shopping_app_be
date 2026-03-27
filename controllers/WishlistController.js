const Wishlist = require('../models/WishlistModel');
const Product = require('../models/ProductModel');
const Counter = require('../models/Counter');

async function getNextSequence(name) {
    const counter = await Counter.findOneAndUpdate(
        { name },
        { $inc: { seq: 1 } },
        { new: true, upsert: true }
    );
    return counter.seq;
}

exports.addToWishlist = async (req, res) => {
    const { userId, productId } = req.body;
    try {
        const existing = await Wishlist.findOne({ userId, productId });
        if (existing) {
            return res.status(400).json({ message: 'Sản phẩm đã có trong wishlist!' });
        }
        const nextId = await getNextSequence('Wishlist');
        const id = `WL${nextId.toString().padStart(6, '0')}`;
        const addedAt = new Date().toISOString();
        const item = await Wishlist.create({ id, userId, productId, addedAt });
        res.status(200).json({ message: 'Đã thêm vào wishlist', item });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.removeFromWishlist = async (req, res) => {
    const { userId, productId } = req.params;
    try {
        const item = await Wishlist.findOneAndDelete({ userId, productId });
        if (!item) {
            return res.status(404).json({ message: 'Không tìm thấy trong wishlist!' });
        }
        res.status(200).json({ message: 'Đã xóa khỏi wishlist' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.getWishlist = async (req, res) => {
    const { userId } = req.params;
    try {
        const items = await Wishlist.find({ userId });
        const productIds = items.map(i => i.productId);
        const products = await Product.find({ id: { $in: productIds } });
        res.status(200).json({ products });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

exports.checkWishlist = async (req, res) => {
    const { userId, productId } = req.params;
    try {
        const item = await Wishlist.findOne({ userId, productId });
        res.status(200).json({ isWishlisted: !!item });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
