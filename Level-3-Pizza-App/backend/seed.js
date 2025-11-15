const connectDB = require('./config/database');
const Pizza = require('./models/Pizza');
require('dotenv').config();

const pizzas = [
  {
    name: 'Margherita',
    description: 'Classic cheese and tomato',
    price: 199,
    size: 'medium',
    ingredients: ['tomato', 'mozzarella', 'basil'],
    vegetarian: true,
    spicyLevel: 0,
    category: 'veg',
    available: true
  },
  {
    name: 'Pepperoni',
    description: 'Pepperoni and cheese',
    price: 299,
    size: 'medium',
    ingredients: ['pepperoni', 'mozzarella', 'tomato'],
    vegetarian: false,
    spicyLevel: 1,
    category: 'non-veg',
    available: true
  },
  {
    name: 'Veggie Delight',
    description: 'Loaded with fresh veggies',
    price: 249,
    size: 'medium',
    ingredients: ['capsicum', 'onion', 'tomato', 'olives'],
    vegetarian: true,
    spicyLevel: 1,
    category: 'veg',
    available: true
  }
];

const seed = async () => {
  try {
    await connectDB();
    await Pizza.deleteMany({});
    await Pizza.insertMany(pizzas);
    console.log('✅ Seeded pizzas');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();
