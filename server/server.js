require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// 💬 Quotes API
const quotes = [
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" }
];

app.get('/api/quote', (req, res) => {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  res.json(q);
});

// 🌦️ Weather API
app.get('/api/weather', async (req, res) => {
  try {
    const city = req.query.city || 'London';
    const key = process.env.OPENWEATHER_API_KEY;

    if (!key) {
      return res.status(500).json({ error: 'Weather API key not set in .env' });
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${key}`;
    const resp = await axios.get(url);
    const data = resp.data;

    const result = {
      city: data.name,
      temperature: data.main.temp,
      description: data.weather[0].description
    };
    res.json(result);
  } catch (err) {
    console.error('Weather Error:', err.message);
    res.status(500).json({ error: 'Could not fetch weather data' });
  }
});

// 💱 Currency API
app.get('/api/currency', async (req, res) => {
  try {
    const amount = Number(req.query.amount) || 1;
    const url = 'https://api.exchangerate.host/latest?base=INR&symbols=USD,EUR';
    const resp = await axios.get(url);
    const rates = resp.data.rates;

    res.json({
      amountINR: amount,
      usd: +(amount * rates.USD).toFixed(4),
      eur: +(amount * rates.EUR).toFixed(4)
    });
  } catch (err) {
    console.error('Currency Error:', err.message);
    res.status(500).json({ error: 'Could not fetch currency data' });
  }
});

// 🚀 Start server
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
