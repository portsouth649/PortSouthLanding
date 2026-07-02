require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.static('public'));

app.listen(3001, () => {
    console.log('PortSouth Landing Page running on http://localhost:3001');
});