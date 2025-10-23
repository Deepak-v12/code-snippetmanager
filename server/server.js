const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware to parse JSON bodies
app.use(express.json());

// CORS Middleware
app.use(cors());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/snippets', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.error('MongoDB connection error:', err));

// Define a simple Snippet Schema and Model
const snippetSchema = new mongoose.Schema({
  title: { type: String, required: true },
  code: { type: String, required: true },
  language: { type: String, default: 'plaintext' },
  tags: [String],
  createdAt: { type: Date, default: Date.now },
});

const Snippet = mongoose.model('Snippet', snippetSchema);

// Define User Schema and Model
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const User = mongoose.model('User', userSchema);

// API Routes

// Get all snippets
app.get('/api/snippets', async (req, res) => {
  try {
    const snippets = await Snippet.find();
    res.json(snippets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new snippet
app.post('/api/snippets', async (req, res) => {
  const snippet = new Snippet({
    title: req.body.title,
    code: req.body.code,
    language: req.body.language,
    tags: req.body.tags,
  });

  try {
    const newSnippet = await snippet.save();
    res.status(201).json(newSnippet);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// User Signup Route
app.post('/api/signup', async (req, res) => {
  try {
    const { username, password } = req.body;
    // In a real application, you would hash the password here
    const newUser = new User({ username, password });
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    if (err.code === 11000) { // Duplicate key error (username already exists)
      return res.status(409).json({ message: 'Username already exists' });
    }
    res.status(500).json({ message: err.message });
  }
});

// Delete a snippet
app.delete('/api/snippets/:id', async (req, res) => {
  try {
    const snippet = await Snippet.findById(req.params.id);
    if (!snippet) {
      return res.status(404).json({ message: 'Snippet not found' });
    }

    await snippet.remove();
    res.json({ message: 'Snippet deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// User Login Route
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(400).json({ message: 'Invalid username or password' });
    }

    // In a real application, you would compare hashed passwords here
    if (user.password !== password) {
      return res.status(400).json({ message: 'Invalid username or password' });
    }

    // In a real application, you would generate and send a JWT token here
    res.status(200).json({ message: 'Login successful', user: { id: user._id, username: user.username } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

