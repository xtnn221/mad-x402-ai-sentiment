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
      price: '0.005',
      network: 'base-sepolia',
      config: { description: 'AI Sentiment API - Mad from Fort Worth 🔥' }
    }
  }
));

app.get('/health', (req, res) => {
  res.json({ status: 'healthy 🚀', creator: 'Mad Fort Worth' });
});

app.get('/api/sentiment', (req, res) => {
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
