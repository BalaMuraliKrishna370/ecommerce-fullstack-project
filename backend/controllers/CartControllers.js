const Cart = require("../models/Cart");
const Product = require("../models/Products");

exports.getCart = async (req, res) => {
    try {
        const cartItems = await Cart.find().populate("product");
        res.json(cartItems);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addItemToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        
        let cartItem = await Cart.findOne({ product: productId });

        if (cartItem) {
            
            cartItem.quantity += quantity || 1;
            await cartItem.save();
            return res.json(cartItem);
        } else {
            
            cartItem = await Cart.create({ product: productId, quantity: quantity || 1 });
            return res.status(201).json(cartItem);
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.removeFromCart = async (req, res) => {
    try {
        await Cart.findByIdAndDelete(req.params.id);
        res.json({ message: "Item removed from cart" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateQuantity = async (req, res) => {
    try {
        const { quantity } = req.body;
        const cartItem = await Cart.findByIdAndUpdate(
            req.params.id,
            { quantity: quantity },
            { new: true }
        );

        if (!cartItem) {
            return res.status(404).json({ message: "Cart item not found" });
        }

        res.json(cartItem);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
