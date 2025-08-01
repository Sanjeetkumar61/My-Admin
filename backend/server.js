import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js'; // for login/register
import userRoutes from './routes/userRoutes.js'; // for additional user actions

// Initialize express app
const app = express();
const PORT = process.env.PORT || 4000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json()); // to parse JSON bodies
app.use(cors());         // to enable CORS

// Routes
app.use('/api/auth', authRoutes);   // Register & Login
app.use('/api/users', userRoutes);  // User-related data access (admin/student)

// Default test route
app.get('/', (req, res) => res.send('API Working ✅'));

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
