const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(bodyParser.json());

// Serve uploads folder statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes imports
const authRoutes = require('./routes/auth');
const locationRoutes = require('./routes/location');
const experienceRoutes = require('./routes/experiences');
const tourRoutes = require('./routes/tours');
const travelRoutes = require('./routes/travel');
const bookingRoutes = require('./routes/bookings');
const multiRouteRoutes = require('./routes/multiroute');
const luxuryOptionsRoutes = require('./routes/luxuryOptions');
const groupPackageRoutes = require('./routes/groupPackages');
const groupTourRoutes = require('./routes/groupTours');
const groupTourContentRoutes = require('./routes/groupTourContent'); // <-- new route
const enquiryRoutes = require('./routes/enquiry'); // <--- Enquiry routes
const ourStoryRoutes = require('./routes/ourStoryRoutes');


app.use('/uploads', express.static('uploads'));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api', locationRoutes);
app.use('/api', experienceRoutes);
app.use('/api', tourRoutes);
app.use('/api', travelRoutes);
app.use('/api', bookingRoutes);
app.use('/api', multiRouteRoutes);
app.use('/api', luxuryOptionsRoutes);
app.use('/api/group-packages', groupPackageRoutes);
app.use('/api', groupTourRoutes);
app.use('/api', groupTourContentRoutes); // <-- mount group tour content routes
app.use('/api', enquiryRoutes); // <--- Add this
app.use('/api', ourStoryRoutes);
// DB Connection
mongoose.connect(process.env.MONGO_URI, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
