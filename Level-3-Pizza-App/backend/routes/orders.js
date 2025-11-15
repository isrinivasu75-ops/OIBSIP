const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect, authorize } = require('../middleware/auth');
const Razorpay = require('razorpay');
const { sendOrderConfirmation } = require('../utils/mailer');

// Initialize Razorpay
const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create order
router.post('/', protect, async (req, res) => {
    try {
        const { items, deliveryAddress, paymentMethod } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        // Calculate total
        let totalPrice = 0;
        items.forEach(item => {
            totalPrice += item.price * item.quantity;
        });

        const tax = Math.round(totalPrice * 0.05);
        const deliveryCharge = 30;
        const finalAmount = totalPrice + tax + deliveryCharge;

        const order = new Order({
            user: req.user.id,
            items,
            totalPrice: finalAmount,
            tax,
            deliveryCharge,
            deliveryAddress,
            paymentMethod
        });

        await order.save();

        if (paymentMethod === 'razorpay') {
            // Create Razorpay order
            const razorpayOrder = await razorpay.orders.create({
                amount: finalAmount * 100,
                currency: 'INR',
                receipt: order._id.toString()
            });

            order.razorpayOrderId = razorpayOrder.id;
            await order.save();

            return res.status(201).json({
                message: '✅ Order created successfully',
                order,
                razorpayOrder: {
                    id: razorpayOrder.id,
                    amount: razorpayOrder.amount,
                    currency: razorpayOrder.currency
                }
            });
        }
        // Send confirmation email if configured
        try { await sendOrderConfirmation(req.user.email, order); } catch (e) { console.warn('Email send failed', e.message); }

        res.status(201).json({
            message: '✅ Order created successfully',
            order
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get user orders
router.get('/', protect, async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user.id })
            .populate('items.pizza')
            .sort({ createdAt: -1 });

        res.json({
            count: orders.length,
            orders
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Admin: get all orders
router.get('/all', protect, authorize('admin'), async (req, res) => {
    try {
        const orders = await Order.find({}).populate('items.pizza').populate('user').sort({ createdAt: -1 });
        res.json({ count: orders.length, orders });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get order by ID
router.get('/:id', protect, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('items.pizza')
            .populate('user');

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Check if order belongs to user
        if (order.user._id.toString() !== req.user.id.toString()) {
            return res.status(403).json({ message: 'Not authorized to view this order' });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Verify Razorpay payment
router.post('/verify-payment', protect, async (req, res) => {
    try {
        const { razorpayOrderId, razorpayPaymentId, razorpaySignature, orderId } = req.body;

        const crypto = require('crypto');
        const generated_signature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(`${razorpayOrderId}|${razorpayPaymentId}`)
            .digest('hex');

        if (generated_signature !== razorpaySignature) {
            return res.status(400).json({ message: 'Payment verification failed' });
        }

        const order = await Order.findByIdAndUpdate(
            orderId,
            {
                paymentStatus: 'completed',
                razorpayPaymentId,
                status: 'confirmed'
            },
            { new: true }
        );

        // Send confirmation email
        try { await sendOrderConfirmation(req.user.email, order); } catch (e) { console.warn('Email send failed', e.message); }

        res.json({
            message: '✅ Payment verified successfully',
            order
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update order status (admin only)
router.put('/:id/status', protect, authorize('admin'), async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status, estimatedDelivery: new Date(Date.now() + 30 * 60000) },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json({
            message: '✅ Order status updated',
            order
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Cancel order
router.post('/:id/cancel', protect, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (order.user.toString() !== req.user.id.toString()) {
            return res.status(403).json({ message: 'Not authorized to cancel this order' });
        }

        if (order.status !== 'pending') {
            return res.status(400).json({ message: 'Order cannot be cancelled' });
        }

        order.status = 'cancelled';
        await order.save();

        res.json({
            message: '✅ Order cancelled successfully',
            order
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
