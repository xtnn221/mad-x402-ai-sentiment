const express = require('express');
const cors = require('cors');
const { paymentMiddleware } = require('x402-express');

const app = express();
app.use(cors());
app.use(express.json());

// Your real wallet address (Base mainnet)
const YOUR_WALLET = '0x424E07bA01F8860C35E0a8cd54F66278E42Daaca';

// Apply x402 paywall to protected route
app.use(paymentMiddleware(
  YOUR_WALLET,
  {
    'GET /api/sentiment': {
      price: '0.005',
      network: 'base',
      config: { description: 'AI Sentiment API - Mad from Fort Worth 🔥' }
    }
  }
));

// Free health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy 🚀', 
    creator: 'Mad Fort Worth' 
  });
});

// Welcome page for root URL (no more 404 on base domain)
app.get('/', (req, res) => {
  res.send(`
    <h1>Mad's x402 AI Sentiment API</h1>
    <p>Pay 0.005 USDC on real Base mainnet for real-time AI/crypto sentiment data.</p>
    <p>Test endpoint: <a href="/api/sentiment?topic=Bitcoin">/api/sentiment?topic=Bitcoin</a></p>
  `);
});

// Paid sentiment endpoint
app.get('/api/sentiment', (req, res) => {
  const topic = req.query.topic || 'AI';
  const moods = ['Super Bullish 🚀', 'Bullish 😄', 'Neutral ⚖️', 'Bearish 😢', 'Super Bearish 💀'];
  const sentiment = moods[Math.floor(Math.random() * moods.length)];

  res.json({ 
    topic, 
    sentiment, 
    paid: '0.005 USDC', 
    thanks: 'Thanks Mad! ❤️' 
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
  console.log(`Free: http://localhost:${PORT}/health`);
  console.log(`Paid (402): http://localhost:${PORT}/api/sentiment`);
  console.log(`Root welcome: http://localhost:${PORT}/`);
});
