const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    items: [
        {
            pizza: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Pizza',
                required: true
            },
            quantity: {
                type: Number,
                required: true,
                default: 1
            },
            price: {
                type: Number,
                required: true
            }
        }
    ],
    totalPrice: {
        type: Number,
        required: true
    },
    tax: {
        type: Number,
        default: 0
    },
    deliveryCharge: {
        type: Number,
        default: 30
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'],
        default: 'pending'
    },
    deliveryAddress: {
        street: String,
        city: String,
        state: String,
        zipCode: String
    },
    paymentMethod: {
        type: String,
        enum: ['razorpay', 'upi', 'cash'],
        default: 'razorpay'
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'completed', 'failed'],
        default: 'pending'
    },
    razorpayOrderId: String,
    razorpayPaymentId: String,
    notes: String,
    createdAt: {
        type: Date,
        default: Date.now
    },
    deliveryTime: Date,
    estimatedDelivery: Date
});

module.exports = mongoose.model('Order', orderSchema);
