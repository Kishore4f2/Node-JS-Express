const RegisterUser = require('./Registration.JS');
const os = require('os');
const fs = require('fs');
const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

try {
    if (RegisterUser.CheckforUser()) {
        console.log("User already exists");
    } else {
        RegisterUser.RegisterUser();
        console.log("User registered successfully");
    }
} catch (err) {
    console.error("Error in Registration module:", err);
}

console.log("Hostname:", os.hostname());
console.log("Platform:", os.platform());

fs.writeFile('./sample.txt', 'Testing FS module', (err) => {
    if (err) return console.error("Error writing file:", err);
    console.log("File written successfully");
});

fs.readFile('./sample.txt', 'utf8', (err, data) => {
    if (err) return console.error("Error reading file:", err);
    console.log("File read successfully:", data);
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
    res.send("This is the About Page");
});

app.post('/login', (req, res) => {
    res.send("This is the Login Page");
});

app.put('/update', (req, res) => {
    res.send("This is the Update Page");
});

app.delete('/delete', (req, res) => {
    res.send("This is the Delete Page");
});

app.use(express.static(path.join(__dirname, 'public')));

app.listen(port, () => {
    console.log(`Your Server is running on port ${port}`);
});
