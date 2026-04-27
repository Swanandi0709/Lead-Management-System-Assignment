const express = require('express');
const cors = require('cors');
const pool = require('./db');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Allows us to read JSON data sent from the frontend

// --- ROUTES ---

// 1. ADD A LEAD (POST)
app.post('/leads', async (req, res) => {
  try {
    const { name, phone, source } = req.body; // Take data from the request body
    const newLead = await pool.query(
      "INSERT INTO leads (name, phone, source) VALUES($1, $2, $3) RETURNING *",
      [name, phone, source]
    );

    res.json(newLead.rows[0]); // Send back the newly created lead
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// 2. GET ALL LEADS (GET)
app.get('/leads', async (req, res) => {
  try {
    const allLeads = await pool.query("SELECT * FROM leads ORDER BY id DESC");
    res.json(allLeads.rows); // Send the list of leads to the frontend
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// 3. UPDATE LEAD STATUS (PUT)
app.put('/leads/:id', async (req, res) => {
  try {
    const { id } = req.params; // Get the ID from the URL
    const { status } = req.body; // Get the new status from the frontend
    
    const updateStatus = await pool.query(
      "UPDATE leads SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );

    res.json("Status was updated!");
  } catch (err) {
    console.error(err.message);
  }
});

// 4. DELETE A LEAD (DELETE)
app.delete('/leads/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleteLead = await pool.query("DELETE FROM leads WHERE id = $1", [id]);
    res.json("Lead was deleted!");
  } catch (err) {
    console.error(err.message);
  }
});

// Test Route
app.get('/', (req, res) => {
  res.send('Server is running perfectly!');
});

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});