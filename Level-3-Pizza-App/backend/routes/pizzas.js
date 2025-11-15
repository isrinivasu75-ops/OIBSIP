const express = require('express');
const router = express.Router();
const Pizza = require('../models/Pizza');
const { protect, authorize } = require('../middleware/auth');

// Get all pizzas
router.get('/', async (req, res) => {
    try {
        const { category, vegetarian, minPrice, maxPrice } = req.query;
        let filter = { available: true };

        if (category) filter.category = category;
        if (vegetarian === 'true') filter.vegetarian = true;
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = minPrice;
            if (maxPrice) filter.price.$lte = maxPrice;
        }

        const pizzas = await Pizza.find(filter).sort({ createdAt: -1 });

        res.json({
            count: pizzas.length,
            pizzas
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get pizza by ID
router.get('/:id', async (req, res) => {
    try {
        const pizza = await Pizza.findById(req.params.id);

        if (!pizza) {
            return res.status(404).json({ message: 'Pizza not found' });
        }

        res.json(pizza);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create pizza (admin only)
router.post('/', protect, authorize('admin'), async (req, res) => {
    try {
        const pizza = new Pizza(req.body);
        const savedPizza = await pizza.save();

        res.status(201).json({
            message: '✅ Pizza created successfully',
            pizza: savedPizza
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update pizza (admin only)
router.put('/:id', protect, authorize('admin'), async (req, res) => {
    try {
        const pizza = await Pizza.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!pizza) {
            return res.status(404).json({ message: 'Pizza not found' });
        }

        res.json({
            message: '✅ Pizza updated successfully',
            pizza
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete pizza (admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
    try {
        const pizza = await Pizza.findByIdAndDelete(req.params.id);

        if (!pizza) {
            return res.status(404).json({ message: 'Pizza not found' });
        }

        res.json({
            message: '✅ Pizza deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add review
router.post('/:id/review', protect, async (req, res) => {
    try {
        const { rating, comment } = req.body;

        const pizza = await Pizza.findById(req.params.id);

        if (!pizza) {
            return res.status(404).json({ message: 'Pizza not found' });
        }

        pizza.reviews.push({
            userId: req.user.id,
            rating,
            comment
        });

        // Calculate average rating
        const avgRating = pizza.reviews.reduce((acc, review) => acc + review.rating, 0) / pizza.reviews.length;
        pizza.ratings = avgRating;

        await pizza.save();

        res.json({
            message: '✅ Review added successfully',
            pizza
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
