const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {

    if (req.url === '/api/exercise2') {

        const filePath = path.join(__dirname, 'lib', 'users.txt');

        fs.readFile(filePath, 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Server Error');
                return;
            }

            // Split lines
            const lines = data.trim().split('\n');

            // Extract headers
            const headers = lines[0].split('|').map(h => h.trim());

            // Start building HTML table
            let table = '<table border="1">';

            // Header row
            table += '<tr>';
            headers.forEach(header => {
                table += `<th>${header}</th>`;
            });
            table += '</tr>';

            // Data rows
            for (let i = 1; i < lines.length; i++) {
                const rowData = lines[i].split('|').map(d => d.trim());

                table += '<tr>';
                rowData.forEach(cell => {
                    table += `<td>${cell}</td>`;
                });
                table += '</tr>';
            }

            table += '</table>';

            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(table);
        });

    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }

});

// Port 80 (or use 3000 if permission error)
server.listen(80, () => {
    console.log('Server running on port 80');
});