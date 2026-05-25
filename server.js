const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const messagesFile = path.join(__dirname, 'messages.json');

app.use(express.json());
app.use(express.static(path.join(__dirname)));

function readMessages() {
  try {
    const content = fs.readFileSync(messagesFile, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    return [];
  }
}

function saveMessages(messages) {
  fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2), 'utf8');
}

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const newMessage = {
    id: Date.now(),
    name,
    email,
    message,
    createdAt: new Date().toISOString(),
  };

  const messages = readMessages();
  messages.push(newMessage);
  saveMessages(messages);

  console.log('New contact message received:', newMessage);
  res.json({ status: 'success', message: 'Message sent successfully.' });
});

app.get('/api/messages', (req, res) => {
  res.json(readMessages());
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
