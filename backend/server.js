const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/how-it-works", require("./routes/howItWorksRoutes"));
app.use("/api/faqs", require("./routes/faqRoutes"));

app.get('/api/health', (req, res) => {
  res.status(200).json({ ok: true, service: 'my-work-24-backend' });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();