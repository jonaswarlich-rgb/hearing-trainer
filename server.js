

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
=======
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000; // You can change this if needed

const audioDir = path.join(__dirname, 'media/audio');
const imageDir = path.join(__dirname, 'media/images');

function getBaseNames(dir, extensions) {
  return fs.readdirSync(dir)
    .filter(f => fs.statSync(path.join(dir, f)).isFile())
    .filter(f => extensions.includes(path.extname(f).toLowerCase()))
    .map(f => path.parse(f).name);
}

function getFilePath(dir, base, exts) {
  for (const ext of exts) {
    const fp = path.join(dir, base + ext);
    if (fs.existsSync(fp)) return fp.replace(__dirname + '/', '');
  }
  return null;
}

app.get('/manifest', (req, res) => {
  try {
    const audioExts = ['.mp3', '.wav', '.ogg'];
    const imageExts = ['.png', '.jpg', '.jpeg', '.webp'];

    const audioBases = getBaseNames(audioDir, audioExts);
    const imageBases = getBaseNames(imageDir, imageExts);

    const matches = audioBases.filter(name => imageBases.includes(name));

    const manifest = matches.map(name => ({
      name,
      image: getFilePath('media/images', name, imageExts),
      audio: getFilePath('media/audio', name, audioExts)
    }));

    res.json(manifest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Serve static files (your HTML, CSS, JS, etc.)
app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
>>>>>>> 44f96c9b6214d01dc84678cd29227b46a11afa32
});