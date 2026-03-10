require('dotenv').config();
const connectDB = require('./database/db');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const cors = require("cors");
const authRoute = require('./routes/auth.route')
connectDB()

app.use(express.json());
app.use(cors());

app.use('/api/auth', authRoute)

app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`)
})