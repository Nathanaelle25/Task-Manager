const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// 1. IMPORT ROUTES (This tells the server WHERE the task logic is)
const taskRoutes = require('./routes/taskRoutes');

dotenv.config();

const app = express();

// 2. MIDDLEWARE
app.use(cors());
app.use(express.json()); // Essential for reading data sent from React

// 3. USE ROUTES (This links your logic to http://localhost:5000/api/tasks)
app.use('/api/tasks', taskRoutes);

// 4. CONNECT TO MONGODB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Successfully connected to MongoDB Atlas!"))
  .catch(err => console.error("❌ Database connection error:", err));

// 5. TEST ROUTE
app.get('/', (req, res) => {
  res.send('Task Manager API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is listening on port ${PORT}`);
});