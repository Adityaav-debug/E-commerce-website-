const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));
app.use('/images', express.static('images'));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';

mongoose.connect(MONGODB_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

// Product Schema
const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    image: { type: String, required: true },
    description: { type: String },
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    inStock: { type: Boolean, default: true },
    isTrending: { type: Boolean, default: false },
    comparisonPrices: [{
        site: { type: String },
        price: { type: Number },
        availability: { type: String }
    }],
    createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);

// Cart Schema
const cartSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    items: [{
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        name: String,
        price: Number,
        quantity: { type: Number, default: 1 },
        image: String
    }],
    totalPrice: { type: Number, default: 0 },
    updatedAt: { type: Date, default: Date.now }
});

const Cart = mongoose.model('Cart', cartSchema);

// User Schema (Simple version)
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

// Seeding Logic (Internal for Self-Healing)
const reseedDatabase = async () => {
    const categories = ['Electronics', 'Apparel', 'Accessories', 'Footwear', 'Home & Living'];
    const brands = ['Apple', 'Sony', 'Nike', 'Adidas', 'Dell', 'Logitech', 'Bose', 'Samsung', 'Canon', 'Levi', 'North Face', 'Ray-Ban'];
    const adjectives = ['Premium', 'Elite', 'Sleek', 'Durable', 'Classic', 'Modern', 'Compact', 'Pro', 'Essential', 'Elegant'];
    const productTypes = {
        'Electronics': ['Laptop', 'Smartphone', 'Headphones', 'Camera', 'Watch'],
        'Apparel': ['T-Shirt', 'Jeans', 'Jacket', 'Hoodie'],
        'Accessories': ['Backpack', 'Sunglasses', 'Wallet', 'Belt'],
        'Footwear': ['Running Shoes', 'Sneakers', 'Boots', 'Loafers', 'Training Shoes'],
        'Home & Living': ['Desk Lamp', 'Wall Art', 'Coffee Mug', 'Scented Candle']
    };

    await Product.deleteMany({});
    const products = [];

    // Category Mappings to DummyJSON ID ranges for 100% reliability
    const categoryConfigs = {
        'Electronics': { ids: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
        'Apparel': { ids: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 51, 52, 53, 54, 55] },
        'Footwear': { ids: [46, 47, 48, 49, 50, 56, 57, 58, 59, 60] },
        'Accessories': { ids: [11, 12, 13, 14, 20, 61, 62, 63, 64, 76, 77, 78, 79, 81, 82] },
        'Home & Living': { ids: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 96, 97, 98, 99, 100] }
    };

    for (let i = 0; i < 50; i++) {
        const category = categories[Math.floor(Math.random() * categories.length)];
        const brand = brands[Math.floor(Math.random() * brands.length)];
        const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
        const type = productTypes[category][Math.floor(Math.random() * productTypes[category].length)];
        const productName = `${brand} ${adj} ${type}`;

        // 100% RELIABLE SOURCE: LoremFlickr for semantic images (e.g. 'shoe' -> shoe image)
        // Using 'lock' ensures each of the 50 products gets a unique, consistent image
        // We use the 'type' (e.g. 'Laptop', 'Watch') to ensure the image matches the description
        let image = `https://loremflickr.com/800/800/${encodeURIComponent(type.toLowerCase())}?lock=${i}`;

        products.push({
            name: productName,
            price: parseFloat((Math.random() * 1000 + 20).toFixed(2)),
            category,
            image,
            description: `A premium ${type.toLowerCase()} from the ${brand} ${adj} collection. Designed for the modern consumer.`,
            rating: parseFloat((Math.random() * 1.5 + 3.5).toFixed(1)),
            reviews: Math.floor(Math.random() * 500),
            inStock: true
        });
    }
    await Product.insertMany(products);
    return products.length;
};

// ==================== API ROUTES ====================

// Reseed Endpoint
app.get('/api/reseed', async (req, res) => {
    try {
        const count = await reseedDatabase();
        res.json({ message: `✅ Database successfully reseeded with ${count} fresh products!`, status: 'success' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all products (Auto-seeds if empty)
app.get('/api/products', async (req, res) => {
    try {
        let products = await Product.find();
        if (products.length === 0) {
            console.log('🔄 Database empty, auto-reseeding...');
            await reseedDatabase();
            products = await Product.find();
        }
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get products by category
app.get('/api/products/category/:category', async (req, res) => {
    try {
        const products = await Product.find({ category: req.params.category });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Search products
app.get('/api/products/search', async (req, res) => {
    try {
        const searchQuery = req.query.q;
        const products = await Product.find({
            $or: [
                { name: { $regex: searchQuery, $options: 'i' } },
                { description: { $regex: searchQuery, $options: 'i' } },
                { category: { $regex: searchQuery, $options: 'i' } }
            ]
        });
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get trending products (Scraper simulation)
app.get('/api/products/trending', async (req, res) => {
    try {
        const products = await Product.find({ isTrending: true }).limit(5);
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get single product
app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get cart for user
app.get('/api/cart/:userId', async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.params.userId }).populate('items.productId');
        if (!cart) {
            cart = new Cart({ userId: req.params.userId, items: [] });
            await cart.save();
        }
        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add item to cart
app.post('/api/cart/:userId/add', async (req, res) => {
    try {
        const { productId, name, price, image } = req.body;
        let cart = await Cart.findOne({ userId: req.params.userId });

        if (!cart) {
            cart = new Cart({ userId: req.params.userId, items: [] });
        }

        // Check if item already exists in cart
        const existingItem = cart.items.find(item => item.productId.toString() === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.items.push({ productId, name, price, image, quantity: 1 });
        }

        // Calculate total price
        cart.totalPrice = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        cart.updatedAt = Date.now();

        await cart.save();
        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update cart item quantity
app.put('/api/cart/:userId/update/:productId', async (req, res) => {
    try {
        const { quantity } = req.body;
        const cart = await Cart.findOne({ userId: req.params.userId });

        if (!cart) {
            return res.status(404).json({ error: 'Cart not found' });
        }

        const item = cart.items.find(item => item.productId.toString() === req.params.productId);
        if (item) {
            item.quantity = quantity;
            cart.totalPrice = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
            cart.updatedAt = Date.now();
            await cart.save();
        }

        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Remove item from cart
app.delete('/api/cart/:userId/remove/:productId', async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId });

        if (!cart) {
            return res.status(404).json({ error: 'Cart not found' });
        }

        cart.items = cart.items.filter(item => item.productId.toString() !== req.params.productId);
        cart.totalPrice = cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        cart.updatedAt = Date.now();

        await cart.save();
        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Clear cart
app.delete('/api/cart/:userId/clear', async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.params.userId });

        if (!cart) {
            return res.status(404).json({ error: 'Cart not found' });
        }

        cart.items = [];
        cart.totalPrice = 0;
        cart.updatedAt = Date.now();

        await cart.save();
        res.json(cart);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get user wishlist
app.get('/api/wishlist/:userId', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.params.userId }).populate('wishlist');
        if (!user) {
            return res.json([]);
        }
        res.json(user.wishlist);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add to wishlist
app.post('/api/wishlist/:userId/add', async (req, res) => {
    try {
        const { productId } = req.body;
        let user = await User.findOne({ email: req.params.userId });

        if (!user) {
            user = new User({ name: 'Aditya', email: req.params.userId, wishlist: [] });
        }

        if (!user.wishlist.includes(productId)) {
            user.wishlist.push(productId);
            await user.save();
        }

        res.json(user.wishlist);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Remove from wishlist
app.delete('/api/wishlist/:userId/remove/:productId', async (req, res) => {
    try {
        const user = await User.findOne({ email: req.params.userId });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        user.wishlist = user.wishlist.filter(id => id.toString() !== req.params.productId);
        await user.save();

        res.json(user.wishlist);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Start server only if run directly
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
        console.log(`📦 MongoDB URI: ${MONGODB_URI}`);
    });
}

module.exports = { Product, Cart, User };
