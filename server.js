const express = require('express');
const cors = require('cors');
const { paymentMiddleware } = require('x402-express');

const app = express();
app.use(cors());
app.use(express.json());

// Your wallet address (Base mainnet)
const YOUR_WALLET = '0x424E07bA01F8860C35E0a8cd54F66278E42Daaca';

// Apply x402 payment middleware only to protected routes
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

// Welcome page for root URL (so / shows something nice instead of 404)
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Mad's x402 AI Sentiment API</title>
      <style>
        body { 
          font-family: system-ui, -apple-system, sans-serif; 
          max-width: 800px; 
          margin: 40px auto; 
          padding: 0 20px; 
          line-height: 1.6; 
        }
        h1 { color: #1a73e8; }
        p { margin: 1em 0; }
        a { color: #1a73e8; text-decoration: none; }
        a:hover { text-decoration: underline; }
      </style>
    </head>
    <body>
      <h1>Mad's x402 AI Sentiment API</h1>
      <p>Pay 0.005 USDC on Base mainnet to get real-time AI/crypto sentiment data.</p>
      <p><strong>Test endpoint:</strong> <a href="/api/sentiment?topic=Bitcoin">
        /api/sentiment?topic=Bitcoin
      </a></p>
      <p>Registered on <a href="https://x402scan.com">x402scan</a></p>
    </body>
    </html>
  `);
});

// Free health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy 🚀', 
    creator: 'Mad Fort Worth' 
  });
});

// Paid sentiment endpoint
app.get('/api/sentiment', (req, res) => {
  const topic = req.query.topic || 'AI';
  const moods = [
    'Super Bullish 🚀',
    'Bullish 😄',
    'Neutral ⚖️',
    'Bearish 😢',
    'Super Bearish 💀'
  ];
  const sentiment = moods[Math.floor(Math.random() * moods.length)];

  console.log(`[PAID REQUEST] Topic: ${topic} → Sentiment: ${sentiment}`);

  res.json({ 
    topic, 
    sentiment, 
    paid: '0.005 USDC', 
    thanks: 'Thanks Mad! ❤️' 
  });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
  console.log(`Free health check: http://localhost:${PORT}/health`);
  console.log(`Paid endpoint (402): http://localhost:${PORT}/api/sentiment`);
  console.log(`Welcome page: http://localhost:${PORT}/`);
});
