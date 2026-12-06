import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import { initSchema } from './db.js';
import { seedDatabase } from './seed.js';
import authRoutes from './routes/auth.js';
import testsRoutes from './routes/tests.js';
import attemptsRoutes from './routes/attempts.js';
import dashboardRoutes from './routes/dashboard.js';
import bookmarksRoutes from './routes/bookmarks.js';
import currentAffairsRoutes from './routes/currentAffairs.js';
import adminRoutes from './routes/admin.js';
import booksRoutes from './routes/books.js';
import coursesRoutes from './routes/courses.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3001;

// Initialize SQLite schema and seed verified baseline data
initSchema();
seedDatabase();

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, app: 'AP CONSTABLE 2027', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/tests', testsRoutes);
app.use('/api/attempts', attemptsRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/bookmarks', bookmarksRoutes);
app.use('/api/current-affairs', currentAffairsRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/books', booksRoutes);
app.use('/api/courses', coursesRoutes);

// Serve production React build when present
const clientDist = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`AP CONSTABLE 2027 Server listening on http://localhost:${PORT}`);
});
