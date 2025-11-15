const nodemailer = require('nodemailer');

const createTransporter = () => {
  if (!process.env.SMTP_HOST) return null;

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

const sendOrderConfirmation = async (to, order) => {
  const transporter = createTransporter();
  if (!transporter) {
    console.warn('Mailer not configured. Skipping email send.');
    return;
  }

  const itemsHtml = (order.items || []).map(i => `<li>${i.name} x ${i.quantity} — ₹${(i.price||0)*i.quantity}</li>`).join('');

  const html = `
    <h3>Thanks for your order!</h3>
    <p>Order ID: ${order._id}</p>
    <p>Total: ₹${order.totalPrice}</p>
    <ul>${itemsHtml}</ul>
    <p>We will notify you when your order status changes.</p>
  `;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'no-reply@pizzahub.local',
    to,
    subject: `Order received — ${order._id}`,
    html
  });
};

module.exports = {
  sendOrderConfirmation
};
