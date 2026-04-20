const express = require('express');
const app = express();
const PORT = 3000;

// Subtask 4.1: Logger Middleware (The "Middle Man")
// This runs for EVERY request before it hits a route
app.use((req, res, next) => {
    console.log(`${req.method} request made to: ${req.url}`);
    next(); // Pass control to the next function
});

// Subtask 2.2: The "Hello World" Route
app.get('/', (req, res) => {
    res.send("Welcome to Route Handling!");
});

// Subtask 2.3: The "About" Route (Returning HTML)
app.get('/about', (req, res) => {
    res.send("<h1>About Us</h1><p>This is the about page.</p>");
});

// Subtask 3.1: Dynamic Routing (Route Parameters)
// Try visiting: http://localhost:3000/products/123
app.get('/products/:id', (req, res) => {
    const id = req.params.id; 
    res.send(`Viewing Product ID: ${id}`);
});

// Subtask 3.2: Query Strings
// Try visiting: http://localhost:3000/search?q=phone
app.get('/search', (req, res) => {
    const term = req.query.q;
    res.send(`Searching for: ${term}`);
});

// Subtask 5.1: Handling 404 (Not Found)
// This MUST be the last route in your file
app.use((req, res) => {
    res.status(404).send("Oops! Page Not Found");
});

// Subtask 2.1: Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server is flying on http://localhost:${PORT}`);
});