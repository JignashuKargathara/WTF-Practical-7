
const express = require('express');
const session = require('express-session');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.use(session({
    secret: 'hotel-secret',
    resave: false,
    saveUninitialized: false
}));

// Home Route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Login Page
app.get('/login', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Login Authentication
app.post('/login', (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    if (username === 'user' && password === '12345') {

        req.session.user = username;

        res.redirect('/booking');

    } else {
        res.send('<h2>Invalid Username or Password!</h2><a href="/login">Try Again</a>');
    }

});

// Authentication Middleware
function checkLogin(req, res, next) {

    if (req.session.user) {
        next();
    } else {
        res.redirect('/login');
    }

}

// Protected Booking Page
app.get('/booking', checkLogin, (req, res) => {

    res.send(`
        <h1>Hotel Reservation</h1>

        <h3>Welcome, ${req.session.user}!</h3>

        <form action="/confirm" method="POST">

            <label>Guest Name:</label>
            <input type="text" name="guest" required><br><br>

            <label>Check-in Date:</label>
            <input type="date" name="checkin" required><br><br>

            <label>Check-out Date:</label>
            <input type="date" name="checkout" required><br><br>

            <label>Room Type:</label>
            <select name="room">
                <option>Single Room</option>
                <option>Double Room</option>
                <option>Deluxe Room</option>
            </select><br><br>

            <button type="submit">Book Now</button>

        </form>

        <br>
        <a href="/logout">Logout</a>
    `);

});

// Booking Confirmation
app.post('/confirm', checkLogin, (req, res) => {

    res.send(`
        <h1>Booking Successful!</h1>

        <p>Guest Name: ${req.body.guest}</p>
        <p>Check-in: ${req.body.checkin}</p>
        <p>Check-out: ${req.body.checkout}</p>
        <p>Room Type: ${req.body.room}</p>

        <a href="/booking">Back to Booking</a><br><br>

        <a href="/logout">Logout</a>
    `);

});

// Logout Route
app.get('/logout', (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            return res.send('Unable to logout');
        }

        res.redirect('/login');

    });

});

// Start Server
app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
