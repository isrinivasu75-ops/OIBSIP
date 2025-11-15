const axios = require('axios');

const base = process.env.API_BASE || 'http://localhost:5000';

async function run() {
  try {
    console.log('Pinging health...');
    const h = await axios.get(`${base}/api/health`);
    console.log('Health:', h.data);

    console.log('Fetching pizzas...');
    const p = await axios.get(`${base}/api/pizzas`);
    console.log('Pizzas count:', p.data.count);

    console.log('Smoke tests passed');
    process.exit(0);
  } catch (err) {
    console.error('Smoke test failed', err.message || err);
    process.exit(2);
  }
}

run();
