require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet()); // security headers
app.use(cors()); // adjust options if frontend is on different domain
app.use(express.json()); // parse JSON bodies

// Rate limiting: max 100 requests per 15 minutes from same IP
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});
app.use(limiter);

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

// Define a simple route to test server
app.get('/', (req, res) => {
  res.send('VAPT Survey API running');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


const Survey = require('./models/Survey');

// POST /api/survey - accept survey form data
app.post('/api/survey', async (req, res) => {
  try {
    const {
      companyName,
      industry,
      address,
      domain,
      webApp,
      contactPerson,
      comments
    } = req.body;

    // Simple validation (can be improved)
    if (
      !companyName ||
      !industry ||
      !address ||
      !domain ||
      !webApp ||
      !contactPerson
    ) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Save to DB
    const survey = new Survey({
      companyName,
      industry,
      address,
      domain,
      webApp,
      contactPerson,
      comments
    });

    await survey.save();

    return res.status(201).json({ message: 'Survey submitted successfully' });
  } catch (error) {
    console.error('Error saving survey:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});
