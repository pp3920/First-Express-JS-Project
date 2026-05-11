// 1. Import the express library
const express = require('express');
 
// 2. Create an instance of an Express application
const app = express();
const path = require('path'); // Node.js 'path' module
// 3. Define the port the server will run on
const port = 3000;

/**Middleware* */
app.use(express.static(path.join(__dirname, 'public')));
 
// 4. Define a route handler for GET requests to the root URL ('/')
app.get('/', (req, res) => {
    res.send(path.join(__dirname, 'public/index.html'));
});
 
app.get('/contact', (req, res) => {
    res.send(path.join(__dirname, 'public/contact.html'));
});

// 5. Start the server and have it listen for incoming connections
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});