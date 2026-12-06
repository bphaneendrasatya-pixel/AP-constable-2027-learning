import express from 'express';
import crypto from 'node:crypto';
import db from '../db.js';
import { hashPassword, verifyPassword, signToken, requireAuth } from '../auth.js';

const router = express.Router();

router.post('/register', (req, res) => {
  const { name, email, password, phone = '', district = 'Visakhapatnam', preferred_language = 'en', target_category = 'OC' } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
  }
  const normalizedEmail = email.trim().toLowerCase();
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(normalizedEmail);
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  const result = db.prepare(`
    INSERT INTO users (name, email, password_hash, role, phone, district, preferred_language, target_category, streak_days, last_active_date)
    VALUES (?, ?, ?, 'student', ?, ?, ?, ?, 1, date('now'))
  `).run(name.trim(), normalizedEmail, hashPassword(password), phone, district, preferred_language === 'te' ? 'te' : 'en', target_category);

  const user = db.prepare('SELECT id, name, email, role, phone, district, preferred_language, target_category, streak_days, last_active_date, created_at FROM users WHERE id = ?').get(result.lastInsertRowid);
  const token = signToken(user);
  res.status(201).json({ token, user });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  const normalizedEmail = email.trim().toLowerCase();
  const row = db.prepare('SELECT * FROM users WHERE email = ?').get(normalizedEmail);
  if (!row || !verifyPassword(password, row.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  if (row.role === 'admin') {
    const isProd = process.env.NODE_ENV === 'production';
    const adminAllowedInProd = process.env.ALLOW_ADMIN_LOGIN === 'true' && Boolean(process.env.ADMIN_PASSWORD);
    if (process.env.ALLOW_ADMIN_LOGIN === 'false' || (isProd && !adminAllowedInProd)) {
      return res.status(403).json({ error: 'Admin login is disabled on this public portal.' });
    }
  }

  // Update daily streak
  const today = new Date().toISOString().slice(0, 10);
  if (row.last_active_date !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const nextStreak = row.last_active_date === yesterday ? row.streak_days + 1 : 1;
    db.prepare('UPDATE users SET streak_days = ?, last_active_date = ? WHERE id = ?').run(nextStreak, today, row.id);
    row.streak_days = nextStreak;
    row.last_active_date = today;
  }

  const { password_hash, reset_code, reset_code_expires, ...user } = row;
  const token = signToken(user);
  res.json({ token, user });
});

router.post('/forgot-password', (req, res) => {
  const { email } = req.body || {};
  if (!email) {
    return res.status(400).json({ error: 'Email is required.' });
  }
  const normalizedEmail = email.trim().toLowerCase();
  const user = db.prepare('SELECT id, email, role FROM users WHERE email = ?').get(normalizedEmail);
  if (!user) {
    return res.status(404).json({ error: 'No account found with that email address.' });
  }
  if (user.role === 'admin') {
    return res.status(403).json({ error: 'Admin password reset is disabled via the public portal.' });
  }
  const code = String(crypto.randomInt(100000, 999999));
  const expires = new Date(Date.now() + 15 * 60 * 1000).toISOString();
  db.prepare('UPDATE users SET reset_code = ?, reset_code_expires = ? WHERE id = ?').run(code, expires, user.id);

  res.json({
    message: 'Password reset verification code generated. Enter the 6-digit code below to set a new password.',
    demo_reset_code: code
  });
});

router.post('/reset-password', (req, res) => {
  const { email, code, newPassword } = req.body || {};
  if (!email || !code || !newPassword) {
    return res.status(400).json({ error: 'Email, reset code, and new password are required.' });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
  }
  const user = db.prepare('SELECT id, role, reset_code, reset_code_expires FROM users WHERE email = ?').get(email.trim().toLowerCase());
  if (user?.role === 'admin') {
    return res.status(403).json({ error: 'Admin password reset is disabled via the public portal.' });
  }
  if (!user || user.reset_code !== String(code).trim()) {
    return res.status(400).json({ error: 'Invalid reset code.' });
  }
  if (user.reset_code_expires && new Date(user.reset_code_expires) < new Date()) {
    return res.status(400).json({ error: 'Reset code has expired. Please request a new one.' });
  }
  db.prepare('UPDATE users SET password_hash = ?, reset_code = NULL, reset_code_expires = NULL WHERE id = ?').run(hashPassword(newPassword), user.id);
  res.json({ message: 'Password updated successfully. You can now sign in.' });
});

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

router.put('/profile', requireAuth, (req, res) => {
  const { name, phone, district, preferred_language, target_category } = req.body || {};
  db.prepare(`
    UPDATE users
    SET name = COALESCE(?, name),
        phone = COALESCE(?, phone),
        district = COALESCE(?, district),
        preferred_language = COALESCE(?, preferred_language),
        target_category = COALESCE(?, target_category)
    WHERE id = ?
  `).run(
    name ? name.trim() : null,
    phone !== undefined ? phone : null,
    district || null,
    preferred_language === 'te' ? 'te' : preferred_language === 'en' ? 'en' : null,
    target_category || null,
    req.user.id
  );
  const updated = db.prepare('SELECT id, name, email, role, phone, district, preferred_language, target_category, streak_days, last_active_date, created_at FROM users WHERE id = ?').get(req.user.id);
  res.json({ user: updated });
});

router.put('/change-password', requireAuth, (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!currentPassword || !newPassword || newPassword.length < 6) {
    return res.status(400).json({ error: 'Valid current password and new password (min 6 chars) are required.' });
  }
  const row = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(req.user.id);
  if (!verifyPassword(currentPassword, row.password_hash)) {
    return res.status(400).json({ error: 'Current password is incorrect.' });
  }
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hashPassword(newPassword), req.user.id);
  res.json({ message: 'Password changed successfully.' });
});

export default router;
