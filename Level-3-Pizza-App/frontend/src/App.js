import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Register from './pages/Register';
import Admin from './pages/Admin';
import './App.css';

function App() {
    const [cart, setCart] = useState([]);
    const [token, setToken] = useState(localStorage.getItem('token'));

    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }
    }, []);

    const handleAddToCart = (item) => {
        const existingItem = cart.find(c => c._id === item._id);
        if (existingItem) {
            const updated = cart.map(c =>
                c._id === item._id ? { ...c, quantity: c.quantity + item.quantity } : c
            );
            setCart(updated);
            localStorage.setItem('cart', JSON.stringify(updated));
        } else {
            const updated = [...cart, item];
            setCart(updated);
            localStorage.setItem('cart', JSON.stringify(updated));
        }
        alert('✅ Added to cart!');
    };

    const handleOrderComplete = (orderId) => {
        setCart([]);
        localStorage.removeItem('cart');
        window.location.href = `/order-status/${orderId}`;
    };

    const handleLogin = (token) => {
        localStorage.setItem('token', token);
        setToken(token);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setToken(null);
    };

    return (
        <Router>
            <Navbar cartCount={cart.length} token={token} onLogout={handleLogout} />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu onAddToCart={handleAddToCart} />} />
                <Route path="/checkout" element={token ? <Checkout cart={cart} onOrderComplete={handleOrderComplete} /> : <Navigate to="/login" />} />
                <Route path="/login" element={<Login onLogin={handleLogin} />} />
                <Route path="/register" element={<Register onLogin={handleLogin} />} />
                <Route path="/admin" element={<Admin />} />
            </Routes>
        </Router>
    );
}

export default App;
