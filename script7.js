
const express = require('express');
const session = require('express-session');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.use(session({
    secret: 'library-secret',
    resave: false,
    saveUninitialized: false
}));

// Home Route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// About Route
app.get('/about', (req, res) => {
    res.send('<h1>About Central City Library</h1><p>We provide books and digital resources to students and staff.</p><a href="/">Home</a>');
});

// Login Page Route
app.get('/login', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Login Authentication
app.post('/login', (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    if (username === 'admin' && password === '12345') {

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

// Protected Dashboard Route
app.get('/dashboard', checkLogin, (req, res) => {

    res.send(`
        <h1>Welcome to Library Dashboard</h1>
        <h3>Hello, ${req.session.user}!</h3>
        <p>You can now access library resources.</p>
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
