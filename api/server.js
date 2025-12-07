// Simple Express API for Kid Connect meetings
// Uses Supabase PostgreSQL backend

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

// ============ PROFILES ============
// GET /api/profiles - list all profiles
app.get('/api/profiles', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// GET /api/profiles/:id - get single profile
app.get('/api/profiles/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', req.params.id)
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/profiles - create profile
app.post('/api/profiles', async (req, res) => {
  try {
    const { user_id, name, country, age, bio } = req.body;
    const { data, error } = await supabase
      .from('profiles')
      .insert([{ user_id, name, country, age, bio }])
      .select();
    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ============ MEETINGS ============
// GET /api/meetings - list all meetings (or filter by user)
app.get('/api/meetings', async (req, res) => {
  try {
    const { created_by } = req.query;
    let query = supabase.from('meetings').select('*');
    if (created_by) query = query.eq('created_by', created_by);
    const { data, error } = await query.order('scheduled_at', { ascending: false });
    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/meetings - create meeting
app.post('/api/meetings', async (req, res) => {
  try {
    const { created_by, with_profile_id, platform, meeting_code, scheduled_at, note } = req.body;
    const { data, error } = await supabase
      .from('meetings')
      .insert([{
        created_by,
        with_profile_id,
        platform,
        meeting_code,
        scheduled_at,
        note
      }])
      .select();
    if (error) throw error;
    res.json(data[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/meetings/:id - delete meeting
app.delete('/api/meetings/:id', async (req, res) => {
  try {
    const { error } = await supabase
      .from('meetings')
      .delete()
      .eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Kid Connect API running on http://localhost:${PORT}`);
  console.log(`📊 Make sure Supabase is configured in .env\n`);
});
