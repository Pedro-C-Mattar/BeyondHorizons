const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());

// store uploads in Projeto/Codigo/public/assets/img (sibling of this scripts folder)
const uploadDir = path.join(__dirname, '..', 'img');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const safeName = file.originalname.replace(/\s+/g, '_');
    cb(null, unique + '-' + safeName);
  }
});

const upload = multer({ storage });

app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const relPath = `assets/img/${req.file.filename}`; // relative to public/
  res.json({ path: relPath });
});

const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Upload server running on port ${port}`));
