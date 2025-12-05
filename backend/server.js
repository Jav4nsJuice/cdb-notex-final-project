const express = require('express');
const { Pool } = require('pg');
const app = express();
const port = process.env.PORT || 8080;

app.use(express.json());

// CORS Configuration: ADDED 'PUT' and 'DELETE' here
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE'); // <--- Updated
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    next();
});

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST, 
});

app.get('/health', (req, res) => res.status(200).send({ status: 'OK' }));

// READ
app.get('/notes', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM notes ORDER BY created_at DESC');
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// CREATE
app.post('/notes', async (req, res) => {
    const { title, description } = req.body;
    try {
        const query = 'INSERT INTO notes(title, description) VALUES($1, $2) RETURNING *';
        const result = await pool.query(query, [title, description]);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// --- NEW ENDPOINTS ADDED BELOW ---

// DELETE
app.delete('/notes/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('DELETE FROM notes WHERE id = $1', [id]);
        res.status(200).send({ message: 'Note deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// UPDATE (Edit)
app.put('/notes/:id', async (req, res) => {
    const { id } = req.params;
    const { title, description } = req.body;
    try {
        const query = 'UPDATE notes SET title = $1, description = $2 WHERE id = $3 RETURNING *';
        const result = await pool.query(query, [title, description, id]);
        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

app.listen(port, () => console.log(`NoteX Backend listening on port ${port}`));