const express = require('express');
const app = express();

// Serve static files from "public" folder
app.use(express.static('public'));

// Start server
app.listen(80, () => {
    console.log('Server running on port 80');
});