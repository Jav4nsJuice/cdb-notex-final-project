const express = require('express');
const app = express();
const port = process.env.PORT || 8080; // Cloud Run requires the PORT environment variable

// Middleware to parse JSON bodies
app.use(express.json());

// Enable CORS for frontend access (Crucial when deploying to different origins)
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*'); // Adjust this to your Cloud Run frontend URL later
    res.header('Access-Control-Allow-Methods', 'GET,POST,DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// --- API Endpoints ---

// Health Check
app.get('/health', (req, res) => {
    res.status(200).send({ status: 'OK', message: 'NoteX API is running!' });
});

// 1. POST /notes (CREATE)
app.post('/notes', async (req, res) => {
    const { title, description } = req.body;
    // TODO: Implement database insertion logic here
    console.log(`Received new note: ${title}`);
    res.status(201).send({ message: 'Note created successfully (placeholder)', data: { title, description } });
});

// 2. GET /notes (READ ALL)
app.get('/notes', async (req, res) => {
    // TODO: Implement database query to fetch all notes here
    const mockNotes = [
        { id: 1, title: "Mock Note 1", description: "This is a test note." }
    ];
    res.status(200).send(mockNotes);
});

// 3. GET /notes/:id (READ SINGLE)
app.get('/notes/:id', async (req, res) => {
    const { id } = req.params;
    // TODO: Implement database query to fetch one note by ID here
    res.status(200).send({ id, title: `Note ${id}`, description: "Single note fetched (placeholder)" });
});

// Start Server
app.listen(port, () => {
    console.log(`NoteX Backend listening on port ${port}`);
});