
const express = require('express');
const session = require('express-session');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.use(session({
    secret: 'course-secret',
    resave: false,
    saveUninitialized: false
}));

// Home Route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// About Route
app.get('/about', (req, res) => {
    res.send('<h1>About Online Course Portal</h1><p>We provide online courses and study materials for students.</p><a href="/">Home</a>');
});

// Login Page
app.get('/login', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Login Authentication
app.post('/login', (req, res) => {

    const username = req.body.username;
    const password = req.body.password;

    if (username === 'student' && password === '12345') {

        req.session.user = username;

        res.redirect('/courses');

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

// Protected Course Page
app.get('/courses', checkLogin, (req, res) => {

    res.send(`
        <h1>Welcome to Online Courses</h1>

        <h3>Hello, ${req.session.user}!</h3>

        <h2>Available Course Materials</h2>

        <ul>
            <li>HTML and CSS Basics</li>
            <li>JavaScript Programming</li>
            <li>Node.js and Express.js</li>
            <li>Database Management</li>
        </ul>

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
