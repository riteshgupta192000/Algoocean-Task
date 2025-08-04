const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/user');

const app = express();
const PORT = 5000;


app.use(cors());
app.use(express.json());
app.use('/api/user', userRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
