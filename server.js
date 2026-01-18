const express = require('express');
const cors = require('cors');
const { paymentMiddleware } = require('x402-express');  // ← This is the easy one!

const app = express();
app.use(cors());
app.use(express.json());

// CHANGE THIS TO YOUR REAL WALLET!!!
const YOUR_WALLET = '0xYourRealBaseWalletAddressHere';

app.use(paymentMiddleware(
  YOUR_WALLET,  // payTo address
  {
    '/api/sentiment': {  // protected route
      price: '$0.005',   // or '0.005' USDC
      network: 'base-sepolia',  // for testing (change to 'base' later for real money)
      config: {
        description: 'AI Sentiment from Crypto Chats - Made by Mad in Fort Worth, TX 🔥'
      }
    }
  }
));

// Free health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy 🚀', creator: 'Mad from Fort Worth' });
});

// Paid endpoint (only works after payment)
app.get('/api/sentiment', (req, res) => {
  const topic = req.query.topic || 'AI';

  const moods = ['Super Bullish 🚀', 'Bullish 😄', 'Neutral ⚖️', 'Bearish 😢', 'Super Bearish 💀'];
  const sentiment = moods[Math.floor(Math.random() * moods.length)];

  res.json({
    topic,
    sentiment,
    paid: '0.005 USDC',
    message: 'Thanks for paying, Mad appreciates it! ❤️ From Fort Worth'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\nMad's API is running! http://localhost:${PORT}`);
  console.log(`Health: http://localhost:${PORT}/health`);
  console.log(`Try paid: http://localhost:${PORT}/api/sentiment?topic=Bitcoin`);
});const express = require('express');
const cors = require('cors');
const { paymentMiddleware } = require('@x402/express');  // ← NEW import!

const app = express();
app.use(cors());
app.use(express.json());

// ⚠️ CHANGE THIS TO YOUR REAL WALLET ADDRESS !!!
const YOUR_WALLET = '0xYourRealWalletAddressHere123456789';

// New x402 middleware setup (v2 style - simple & works!)
app.use(paymentMiddleware({
  recipient: YOUR_WALLET,
  chain: 'base',               // or 'base-sepolia' for testing
  routes: {
    'GET /api/sentiment': {
      amount: '0.005',
      currency: 'USDC',
      description: 'AI & Crypto Sentiment by Mad from Fort Worth 🔥'
    }
  }
  // Optional: add facilitator if needed later
  // facilitator: require('@coinbase/x402').facilitator   (only if using CDP keys)
}));

// Free health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', creator: 'Mad from Fort Worth', chain: 'Base' });
});

// Paid endpoint
app.get('/api/sentiment', async (req, res) => {
  const topic = req.query.topic || 'AI';

  const moods = ['Super Bullish 🚀', 'Bullish 😄', 'Neutral ⚖️', 'Bearish 😢', 'Super Bearish 💀'];
  const sentiment = moods[Math.floor(Math.random() * moods.length)];

  res.json({
    topic: topic,
    sentiment: sentiment,
    price_paid: '0.005 USDC',
    thank_you: 'Thanks for supporting Mad in Fort Worth, Texas! ❤️'
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n🚀 YOUR MONEY API IS LIVE ON PORT ${PORT}`);
  console.log(`Test health: http://localhost:${PORT}/health`);
  console.log(`Paid endpoint: http://localhost:${PORT}/api/sentiment?topic=Bitcoin\n`);
});

