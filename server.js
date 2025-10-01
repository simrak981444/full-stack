const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let contacts = []; // Store contacts in memory
let nextId = 1;    // Auto-incrementing ID

// GET all contacts
app.get('/contacts', (req, res) => {
  res.json(contacts);
});

// POST a new contact
app.post('/contacts', (req, res) => {
  const contact = { id: nextId++, ...req.body };
  contacts.push(contact);
  res.status(201).json(contact);
});

// PUT (update) a contact
app.put('/contacts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = contacts.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Contact not found' });
  }

  contacts[index] = { id, ...req.body };
  res.json(contacts[index]);
});

// DELETE a contact
app.delete('/contacts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  contacts = contacts.filter(c => c.id !== id);
  res.json({ message: 'Contact deleted' });
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});
