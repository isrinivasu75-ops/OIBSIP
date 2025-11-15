import React, { useState } from 'react';

export default function PizzaCard({ pizza, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  const add = () => {
    const item = { ...pizza, quantity };
    onAddToCart(item);
  };

  return (
    <div style={{border:'1px solid #ddd',padding:12,borderRadius:8,margin:8,maxWidth:320}}>
      <h3>{pizza.name}</h3>
      <p style={{margin:'6px 0'}}>{pizza.description}</p>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <strong>₹{pizza.price}</strong>
        <div>
          <input type="number" min="1" value={quantity} onChange={e=>setQuantity(Math.max(1,parseInt(e.target.value||1)))} style={{width:60}} />
          <button onClick={add} style={{marginLeft:8}}>Add</button>
        </div>
      </div>
    </div>
  );
}
