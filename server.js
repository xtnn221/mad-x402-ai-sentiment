const express = require('express');
const cors = require('cors');
const { paymentMiddleware } = require('x402-express');

const app = express();
app.use(cors());
app.use(express.json());

// Your wallet address
const YOUR_WALLET = '0x424E07bA01F8860C35E0a8cd54F66278E42Daaca';

app.use(paymentMiddleware(
  YOUR_WALLET,
  {
    'GET /api/sentiment': {
      price: '0.002',
      network: 'base',
      config: { description: 'AI Sentiment API - Mad from Fort Worth 🔥' }
    }
  }
));

app.get('/health', (req, res) => {
  res.json({ status: 'healthy 🚀', creator: 'Mad Fort Worth' });
});
// Welcome page for root URL (no more 404)
app.get('/api/sentiment', (req, res) => {
res.send(`
<h1>Mad's x402 AI Sentiment API</h1>
    <p>Pay 0.005 USDC on real Base mainnet for real-time AI/crypto sentiment data.</p>
    <p>Test endpoint: <a href="/api/sentiment?topic=Bitcoin">/api/sentiment?topic=Bitcoin</a></p>
    <p>Registered on <a href="https://x402scan.com">x402scan</a></p>
  `);
});
  const topic = req.query.topic || 'AI';
  const moods = ['Super Bullish 🚀', 'Bullish 😄', 'Neutral ⚖️', 'Bearish 😢', 'Super Bearish 💀'];
  const sentiment = moods[Math.floor(Math.random() * moods.length)];

  res.json({ topic, sentiment, paid: '0.005 USDC', thanks: 'Thanks Mad! ❤️' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
  console.log(`Free: http://localhost:${PORT}/health`);
  console.log(`Paid (402): http://localhost:${PORT}/api/sentiment`);
});
