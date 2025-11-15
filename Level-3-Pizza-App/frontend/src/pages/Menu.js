import React, { useEffect, useState } from 'react';
import PizzaCard from '../components/PizzaCard';
import api from '../services/api';

export default function Menu({ onAddToCart }) {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    api.getPizzas()
      .then(res => {
        if (mounted) setPizzas(res.data || []);
      })
      .catch(err => {
        console.error('Failed to fetch pizzas', err);
        alert('Could not load menu. Is the backend running?');
      })
      .finally(() => mounted && setLoading(false));
    return () => mounted = false;
  }, []);

  if (loading) return <div style={{padding:24}}>Loading menu...</div>;

  return (
    <div style={{padding:24}}>
      <h2>Menu</h2>
      <div style={{display:'flex',flexWrap:'wrap'}}>
        {pizzas.length === 0 && <p>No pizzas found.</p>}
        {pizzas.map(p => (
          <PizzaCard key={p._id} pizza={p} onAddToCart={onAddToCart} />
        ))}
      </div>
    </div>
  );
}
