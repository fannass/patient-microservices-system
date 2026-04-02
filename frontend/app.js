const express = require('express');
const path = require('path');
const webRoutes = require('./routes/web');

const app = express();
const PORT = Number(process.env.FRONTEND_PORT || 4000);
const SERVICE_A_BASE_URL = process.env.SERVICE_A_BASE_URL || 'http://localhost:3000';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res, next) => {
  req.serviceABaseUrl = SERVICE_A_BASE_URL;
  next();
});

app.use('/', webRoutes);

app.listen(PORT, () => {
  console.log(`[Frontend] Running at http://localhost:${PORT}`);
  console.log(`[Frontend] Connected to Service A: ${SERVICE_A_BASE_URL}`);
});
