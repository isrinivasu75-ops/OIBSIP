import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Admin() {
  const [pizzas, setPizzas] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const p = await api.getPizzas();
      setPizzas(p.data.pizzas || []);
      const o = await api.getAllOrders();
      setOrders(o.data.orders || []);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this pizza?')) return;
    try {
      await api.deletePizza(id);
      setPizzas(pizzas.filter(p => p._id !== id));
    } catch (err) { alert('Delete failed: ' + (err.response?.data?.message || err.message)); }
  };

  return (
    <div style={{padding:24}}>
      <h2>Admin Panel</h2>
      {error && <div style={{color:'red'}}>{error}</div>}
      {loading ? <p>Loading...</p> : (
        <>
          <section style={{marginBottom:20}}>
            <h3>Pizzas</h3>
            <div style={{display:'flex',flexWrap:'wrap'}}>
              {pizzas.map(p => (
                <div key={p._id} style={{border:'1px solid #ddd',padding:8,margin:6}}>
                  <strong>{p.name}</strong>
                  <div>₹{p.price}</div>
                  <div>{p.category}</div>
                  <div style={{marginTop:6}}>
                    <button onClick={()=>handleDelete(p._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3>Orders</h3>
            {orders.length === 0 && <p>No orders yet</p>}
            {orders.map(o=> (
              <div key={o._id} style={{border:'1px solid #eee',padding:10,marginBottom:8}}>
                <div><strong>Order:</strong> {o._id}</div>
                <div><strong>User:</strong> {o.user?.email || '—'}</div>
                <div><strong>Status:</strong> {o.status}</div>
                <div><strong>Total:</strong> ₹{o.totalPrice}</div>
              </div>
            ))}
          </section>
        </>
      )}
    </div>
  );
}
