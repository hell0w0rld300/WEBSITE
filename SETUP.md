# Kid Connect Meeting Database Setup

## Quick Start

### 1. Create Supabase Project
- Go to [supabase.com](https://supabase.com) and sign up (free)
- Create a new project (PostgreSQL)
- Wait for provisioning (~2 minutes)

### 2. Set Up Database Tables
- Go to **SQL Editor** in your Supabase dashboard
- Copy all SQL from `sql/schema.sql`
- Paste into the editor and run
- This creates `profiles` and `meetings` tables with sample data

### 3. Get API Credentials
- Go to **Settings** → **API**
- Copy:
  - **Project URL** → `SUPABASE_URL`
  - **anon public** → `SUPABASE_ANON_KEY`

### 4. Configure Backend
```bash
# Copy .env.example to .env
cp .env.example .env

# Edit .env and paste your Supabase credentials
# SUPABASE_URL=https://xxx.supabase.co
# SUPABASE_ANON_KEY=eyJ...
```

### 5. Install & Run API
```bash
# Install dependencies
npm install

# Start the server (runs on http://localhost:3000)
npm start
```

### 6. Open Meeting Page
- Open `WEBSITE/meeting.html` in your browser
- The page will now connect to your Supabase database
- Try creating and viewing meetings!

---

## Architecture

```
Browser (meeting.html, meeting.js)
    ↓
Node.js API (api/server.js)
    ↓
Supabase PostgreSQL
```

### Tables

**profiles**
- `id` (UUID, Primary Key)
- `user_id` (TEXT, Unique) - e.g., "user_alice"
- `name` (TEXT) - Profile name
- `country` (TEXT) - Country code or name
- `age` (INTEGER) - Age
- `bio` (TEXT) - Short bio
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

**meetings**
- `id` (UUID, Primary Key)
- `created_by` (UUID, Foreign Key → profiles.id)
- `with_profile_id` (UUID, Foreign Key → profiles.id)
- `platform` (TEXT) - 'zoom' or 'tencent'
- `meeting_code` (TEXT) - Meeting ID/code
- `scheduled_at` (TIMESTAMP) - When the meeting is scheduled
- `note` (TEXT) - Optional note
- `created_at` (TIMESTAMP)

### API Endpoints

**Profiles**
- `GET /api/profiles` - List all profiles
- `GET /api/profiles/:id` - Get single profile
- `POST /api/profiles` - Create profile

**Meetings**
- `GET /api/meetings?created_by=<user_id>` - Get meetings by creator
- `POST /api/meetings` - Create meeting
- `DELETE /api/meetings/:id` - Delete meeting

---

## Features Included

✅ Profile browsing with sample data  
✅ Meeting scheduling with Zoom/Tencent codes  
✅ Meeting storage in PostgreSQL  
✅ Join link generation and copying  
✅ Delete meetings  
✅ CORS enabled for local development  
✅ Error handling and validation  

---

## Optional: Row-Level Security (RLS)

For production, enable RLS to ensure users can only see/edit their own meetings:

```sql
-- Profiles: Anyone can read, only auth users can edit own
CREATE POLICY "Profiles are public" ON profiles FOR SELECT
  USING (true);

-- Meetings: Users can only see meetings they created
CREATE POLICY "Meetings are private" ON meetings FOR SELECT
  USING (auth.uid() = created_by);
```

---

## Troubleshooting

**"Error loading profiles" in browser?**
- Check API server is running: `npm start`
- Check CORS: Verify `cors()` middleware in `api/server.js`
- Check `.env` has correct `SUPABASE_URL` and `SUPABASE_ANON_KEY`

**API won't start?**
- Run `npm install` to install dependencies
- Check Node.js is installed: `node --version`

**Can't see meetings?**
- Ensure API server is running
- Check browser console (F12) for errors
- Verify `currentUserProfile` is loaded (check network tab)

**Want to use different sample data?**
- Edit `sql/schema.sql` INSERT statements
- Or use Supabase UI to add profiles manually
- Then refresh `meeting.html`

---

## Next Steps

1. Deploy API to Heroku, Railway, or Vercel
2. Add user authentication (Supabase Auth)
3. Add profile image uploads to Supabase Storage
4. Add real-time notifications (Supabase Realtime)
5. Add email invitations for meetings
