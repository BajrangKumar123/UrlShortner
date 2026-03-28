require('dotenv').config();
const express = require('express');
const cors = require('cors');
const validation = require('./middleware/validation');
const authRoutes = require('./modules/users/routes');
const urlRoutes = require('./modules/services/routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('', validation.checkHeaderApi);
app.use('', validation.checkToken);

app.use('/api/auth', authRoutes);
app.use('/api/links', urlRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});