const express = require('express');
const pool = require('./config/db')
const screeningRoute = require('./routes/screeningroute');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", screeningRoute);



const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
