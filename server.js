//configuration to dotenv
require('dotenv').config();
// load express
const express = require('express');
const app = express();
const path = require('path');

const PORT = process.env.PORT || 3000;

// middleware
app.use(express.static('views'));
app.use(express.urlencoded({ extended: true }));

// home
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'home.html'));
});

// contact
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'contact.html'));
});

// thank
app.get('/thank', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'thank.html'));
});

// registration form
app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'register.html'));
});

// POST - receive form data
app.post('/register', (req, res) => {
    const { fullname, email, regnumber } = req.body;

    console.log(`Fullname: ${fullname}, Email: ${email}, Regnumber: ${regnumber}`);

    res.send(`Thank you, ${fullname}! Your registration is well done.`);
});

// PARAMS - get registration number from URL path
app.get('/student/:regnumber', (req, res) => {
    const regnumber = req.params.regnumber;

    res.send(`Registration Number: ${regnumber}`);
});

// QUERY - search student
app.get('/search', (req, res) => {
    const { fullname, regnumber } = req.query;

    res.send(`Student: ${fullname}, Registration: ${regnumber}`);
});

// start server
app.listen(PORT, () => {
    console.log(`My app running at http://localhost:${PORT}`);
});

// projectoscar80@gmail.com
//https://github.com/scoutApp832/eoscar