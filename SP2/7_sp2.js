
const express = require('express');
const session = require('express-session');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.use(session({
    secret: 'employee-secret',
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

    if (username === 'employee' && password === '12345') {

        req.session.user = username;

        res.redirect('/dashboard');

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

// Dashboard Route
app.get('/dashboard', checkLogin, (req, res) => {

    res.send(`
        <h1>Employee Dashboard</h1>

        <h3>Welcome, ${req.session.user}!</h3>

        <p>Your attendance portal is ready.</p>

        <a href="/profile">View Profile</a><br><br>

        <a href="/logout">Logout</a>
    `);

});

// Profile Route
app.get('/profile', checkLogin, (req, res) => {

    res.send(`
        <h1>Employee Profile</h1>

        <p>Name: Employee</p>
        <p>Username: ${req.session.user}</p>
        <p>Department: Computer Engineering</p>
        <p>Employee ID: EMP101</p>

        <a href="/dashboard">Dashboard</a><br><br>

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
