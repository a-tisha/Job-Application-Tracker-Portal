const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect Database
connectDB();

// Mounting Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/applications', require('./routes/jobRoutes'));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🚀 API Server running on port ${PORT}`));