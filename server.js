const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
require('dotenv').config();
const locationRoutes = require('./routes/location');
const experienceRoutes = require('./routes/experiences');
const tourRoutes = require('./routes/tours');
const travelRoutes = require('./routes/travel');
const bookingRoutes = require('./routes/bookings');
const multiRouteRoutes = require('./routes/multiroute');







const app = express();
app.use(bodyParser.json());

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);
app.use('/api', locationRoutes);
app.use('/api', experienceRoutes);
app.use('/api', tourRoutes);
app.use('/api', travelRoutes);
app.use('/api', bookingRoutes);
app.use('/api', multiRouteRoutes);

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
