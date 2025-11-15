import React, { useState } from 'react';
import api from '../services/api';

export default function Checkout({ cart = [], onOrderComplete }) {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('razorpay');

  const total = cart.reduce((s, it) => s + (it.price || 0) * (it.quantity || 1), 0);

  const placeOrder = async () => {
    if (!cart.length) return alert('Cart is empty');
    const deliveryAddress = prompt('Enter delivery address (simple):');
    if (!deliveryAddress) return alert('Address required');
    setLoading(true);
    try {
      const payload = { items: cart, deliveryAddress, paymentMethod };
      const res = await api.createOrder(payload);

      if (res.data && res.data.razorpayOrder) {
        // Open Razorpay checkout
        const { id, amount, currency } = res.data.razorpayOrder;
        const options = {
          key: process.env.REACT_APP_RAZORPAY_KEY || window.RAZORPAY_KEY_ID || '',
          amount: amount,
          currency: currency,
          name: 'PizzaExpress',
          description: 'Order Payment',
          order_id: id,
          handler: async function (response) {
            try {
              // Verify payment with backend
              const verifyPayload = {
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                orderId: res.data.order._id
              };

              const vr = await api.verifyPayment(verifyPayload);
              if (vr.data && vr.data.order) {
                onOrderComplete(vr.data.order._id);
              } else {
                alert('Payment verified but no order returned');
              }
            } catch (err) {
              console.error('Verification error', err);
              alert('Payment verification failed');
            }
          }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
        return;
      }

      // Non-Razorpay flow (cash on delivery etc.)
      if (res.data && res.data.order) {
        onOrderComplete(res.data.order._id);
      } else {
        alert('Order placed (no order id returned).');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{padding:24}}>
      <h2>Checkout</h2>
      <div>
        {cart.length === 0 && <p>Your cart is empty.</p>}
        {cart.map((c, idx) => (
          <div key={idx} style={{padding:8,borderBottom:'1px solid #eee'}}>
            <strong>{c.name}</strong> x {c.quantity} — ₹{(c.price||0)*c.quantity}
          </div>
        ))}
      </div>
      <div style={{marginTop:12}}>
        <h3>Total: ₹{total}</h3>
        <div style={{marginTop:8}}>
          <label>
            <input type="radio" name="pm" value="razorpay" checked={paymentMethod==='razorpay'} onChange={()=>setPaymentMethod('razorpay')} /> Pay Now (Razorpay)
          </label>
          <label style={{marginLeft:12}}>
            <input type="radio" name="pm" value="cod" checked={paymentMethod==='cod'} onChange={()=>setPaymentMethod('cod')} /> Cash on Delivery
          </label>
        </div>
        <button onClick={placeOrder} disabled={loading}>{loading? 'Processing...' : 'Place Order'}</button>
      </div>
    </div>
  );
}
