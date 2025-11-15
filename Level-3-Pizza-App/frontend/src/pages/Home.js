import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{padding:24}}>
      <header style={{textAlign:'center',marginBottom:20}}>
        <h1>Welcome to PizzaExpress 🍕</h1>
        <p>Fast, fresh, and delicious. Order your favorite pizza now.</p>
        <Link to="/menu"><button>See Menu</button></Link>
      </header>
      <section>
        <h2>How it works</h2>
        <ol>
          <li>Browse the menu</li>
          <li>Add pizzas to cart</li>
          <li>Checkout and pay</li>
        </ol>
      </section>
    </div>
  );
}
