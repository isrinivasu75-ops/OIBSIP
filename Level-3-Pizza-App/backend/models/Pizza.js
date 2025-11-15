const mongoose = require('mongoose');

const pizzaSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide pizza name'],
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: [true, 'Please provide price']
    },
    size: {
        type: String,
        enum: ['small', 'medium', 'large'],
        default: 'medium'
    },
    image: String,
    ingredients: [String],
    vegetarian: {
        type: Boolean,
        default: false
    },
    spicyLevel: {
        type: Number,
        min: 1,
        max: 5,
        default: 2
    },
    category: {
        type: String,
        enum: ['veg', 'non-veg', 'premium'],
        default: 'veg'
    },
    available: {
        type: Boolean,
        default: true
    },
    ratings: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    reviews: [{
        userId: mongoose.Schema.Types.ObjectId,
        rating: Number,
        comment: String,
        date: {
            type: Date,
            default: Date.now
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Pizza', pizzaSchema);
