import { log } from 'console';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// Middleware to serve static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Route to serve up the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/index.html'))
});

app.listen(PORT, () => {
    console.log(`Server is running on localhost://${PORT}`);
    
});