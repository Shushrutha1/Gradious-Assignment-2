const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// ✅ Static files (Exercise 4)
app.use(express.static('public'));


// ✅ Exercise 1 → Return index.html
app.get('/api/exercise1', (req, res) => {
    const filePath = path.join(__dirname, 'lib', 'index.html');

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.status(500).send('Server Error');
            return;
        }

        res.status(200).type('html').send(data);
    });
});


// ✅ Exercise 2 → users.txt → HTML table
app.get('/api/exercise2', (req, res) => {
    const filePath = path.join(__dirname, 'lib', 'users.txt');

    fs.readFile(filePath, 'utf-8', (err, data) => {
        if (err) {
            res.status(500).send('Server Error');
            return;
        }

        const lines = data.trim().split('\n');
        const headers = lines[0].split('|').map(h => h.trim());

        let table = '<table border="1"><tr>';

        headers.forEach(h => {
            table += `<th>${h}</th>`;
        });

        table += '</tr>';

        for (let i = 1; i < lines.length; i++) {
            const row = lines[i].split('|').map(d => d.trim());

            table += '<tr>';
            row.forEach(cell => {
                table += `<td>${cell}</td>`;
            });
            table += '</tr>';
        }

        table += '</table>';

        res.status(200).type('html').send(table);
    });
});


// ✅ Exercise 3 → Dynamic page routing
app.get('/api/exercise3/pages/:page', (req, res) => {
    const page = req.params.page;

    const allowedPages = ['home', 'about', 'contact'];

    if (!allowedPages.includes(page)) {
        return res.status(404).send('Page Not Found');
    }

    const filePath = path.join(__dirname, 'lib', `${page}.html`);

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.status(500).send('Server Error');
            return;
        }

        res.status(200).type('html').send(data);
    });
});


// ✅ Start server (Render compatible)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


app.get('/', (req, res) => {
    res.status(200).type('html').send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>API Dashboard</title>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                }

                body {
                    background: #0f172a;
                    color: #e2e8f0;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 100vh;
                }

                .container {
                    width: 90%;
                    max-width: 900px;
                }

                h1 {
                    text-align: center;
                    margin-bottom: 30px;
                    font-size: 2rem;
                    color: #f8fafc;
                }

                .card {
                    background: #1e293b;
                    border-radius: 12px;
                    padding: 20px;
                    margin-bottom: 20px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
                }

                .card h2 {
                    margin-bottom: 15px;
                    font-size: 1.2rem;
                    color: #cbd5f5;
                }

                .links {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 10px;
                }

                a {
                    text-decoration: none;
                    padding: 10px 14px;
                    background: #334155;
                    border-radius: 8px;
                    color: #e2e8f0;
                    font-size: 0.9rem;
                    transition: all 0.2s ease;
                }

                a:hover {
                    background: #6366f1;
                    color: white;
                    transform: translateY(-2px);
                }

                .footer {
                    text-align: center;
                    margin-top: 20px;
                    font-size: 0.8rem;
                    color: #64748b;
                }
            </style>
        </head>

        <body>
            <div class="container">
                <h1> API Dashboard</h1>

                <div class="card">
                    <h2>Exercise 1</h2>
                    <div class="links">
                        <a href="/api/exercise1" target="_blank">View Index Page</a>
                    </div>
                </div>

                <div class="card">
                    <h2>Exercise 2</h2>
                    <div class="links">
                        <a href="/api/exercise2" target="_blank">View Users Table</a>
                    </div>
                </div>

                <div class="card">
                    <h2>Exercise 3</h2>
                    <div class="links">
                        <a href="/api/exercise3/pages/home" target="_blank">Home</a>
                        <a href="/api/exercise3/pages/about" target="_blank">About</a>
                        <a href="/api/exercise3/pages/contact" target="_blank">Contact</a>
                    </div>
                </div>

                <div class="card">
                    <h2>Exercise 4 (Static Files)</h2>
                    <div class="links">
                        <a href="/home.html" target="_blank">Home.html</a>
                        <a href="/about.html" target="_blank">About.html</a>
                        <a href="/contact.html" target="_blank">Contact.html</a>
                    </div>
                </div>

                <div class="footer">
                    Built with Node.js 
                </div>
            </div>
        </body>
        </html>
    `);
});