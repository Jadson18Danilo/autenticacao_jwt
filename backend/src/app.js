const express = require('express');
const userRoutes = require('./domain/user/routes/userRoutes');

const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/users', userRoutes);

module.exports = app;
