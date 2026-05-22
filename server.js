const express = require('express');

const app = express();


// Registration API
app.post('/register', (req, res) => {
    res.send('User Registered');
});


// Login API
app.post('/login', (req, res) => {
    res.send('User Login Successful');
});


// Search API
app.get('/search', (req, res) => {
    res.send('Search API Called');
});


// Update Profile API
app.put('/update-profile', (req, res) => {
    res.send('Profile Updated');
});


// Delete User API
app.delete('/delete-user', (req, res) => {
    res.send('User Deleted');
});


// Start Server
app.listen(4000, () => {
    console.log('Express Server Started at Port No: 4000');
});


