const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const foodRoutes = require('./routes/foodRoutes');

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/api/foods', foodRoutes);

app.get('/', (req, res) => {
  res.send("Zomato Clone Backend Running 🚀");
});

app.listen(3000, () => console.log("Server running on port 3000"));
