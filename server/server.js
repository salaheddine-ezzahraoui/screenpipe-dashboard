const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;

const videosDir = path.join(__dirname, '..', 'videos', 'screenpipe');
if (!fs.existsSync(videosDir)) {
  fs.mkdirSync(videosDir, { recursive: true });
}

const sessionsFile = path.join(__dirname, '..', 'sessions.json');

app.use(cors());
app.use(express.json());
app.use('/videos/screenpipe', express.static(videosDir));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, videosDir),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = /\.(mp4|webm|mov|mkv)$/i;
    allowed.test(path.extname(file.originalname)) ? cb(null, true) : cb(new Error('Invalid file type'));
  },
  limits: { fileSize: 5 * 1024 * 1024 * 1024 },
});

function saveSession(session) {
  let sessions = [];
  if (fs.existsSync(sessionsFile)) {
    sessions = JSON.parse(fs.readFileSync(sessionsFile, 'utf8'));
  }
  sessions.push(session);
  fs.writeFileSync(sessionsFile, JSON.stringify(sessions, null, 2));
}

app.post('/api/upload', upload.single('video'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  
  const session = {
    session_id: 'sess-' + Date.now(),
    start_time: new Date(Date.now() - (req.body.duration || 0)).toISOString(),
    end_time: new Date().toISOString(),
    duration: req.body.duration || 0,
    video_path: req.file.filename,
    productivity: Math.floor(Math.random() * 30) + 70,
  };
  
  saveSession(session);
  
  res.json({
    success: true,
    video: {
      id: session.session_id,
      title: req.file.originalname.replace(/\.[^/.]+$/, ''),
      filename: req.file.filename,
      size: req.file.size,
      url: 'http://localhost:' + PORT + '/videos/screenpipe/' + req.file.filename,
      date: session.start_time,
      duration: session.duration,
    },
    session: session,
  });
});

app.get('/api/videos', (req, res) => {
  fs.readdir(videosDir, (err, files) => {
    if (err) return res.status(500).json({ error: 'Failed to list videos' });
    const videos = files.map(file => {
      const stats = fs.statSync(path.join(videosDir, file));
      return {
        id: 'vid-' + stats.birthtimeMs,
        title: file.replace(/\.[^/.]+$/, ''),
        filename: file,
        size: stats.size,
        url: 'http://localhost:' + PORT + '/videos/screenpipe/' + file,
        date: stats.birthtime.toISOString(),
      };
    });
    res.json({ videos });
  });
});

app.get('/api/sessions', (req, res) => {
  if (!fs.existsSync(sessionsFile)) return res.json({ sessions: [] });
  const sessions = JSON.parse(fs.readFileSync(sessionsFile, 'utf8'));
  res.json({ sessions });
});

app.get('/api/stats', (req, res) => {
  let sessions = [];
  if (fs.existsSync(sessionsFile)) {
    sessions = JSON.parse(fs.readFileSync(sessionsFile, 'utf8'));
  }
  
  const totalHours = sessions.reduce((sum, s) => sum + (s.duration || 0), 0) / 3600;
  const totalSessions = sessions.length;
  const avgProductivity = sessions.length > 0
    ? Math.floor(sessions.reduce((sum, s) => sum + (s.productivity || 0), 0) / sessions.length)
    : 0;
  
  res.json({
    totalSessions,
    totalHours: Math.floor(totalHours),
    avgProductivity,
    weeklyGrowth: sessions.length > 0 ? 12 : 0,
  });
});

app.delete('/api/videos/:filename', (req, res) => {
  fs.unlink(path.join(videosDir, req.params.filename), (err) => {
    err ? res.status(500).json({ error: 'Failed to delete' }) : res.json({ success: true });
  });
});

app.listen(PORT, () => {
  console.log('Screenpipe server running on http://localhost:' + PORT);
  console.log('Videos stored in: ' + videosDir);
  console.log('Sessions stored in: ' + sessionsFile);
});
