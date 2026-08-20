# Mentorship Hub

A modern web application for managing mentorship learning journeys. Track notes, build a video watchlist, and mark progress.

## Features

- 🔐 Secure authentication with Supabase
- 📝 Note-taking and management
- 🎥 Video watchlist tracking
- 📱 Responsive design
- ⚡ Built with Next.js 14 & TypeScript

## Quick Start

### Prerequisites
- Node.js 18+
- Supabase account

### Setup

1. Install dependencies:
```bash
cd ~/Desktop/mentorship-hub
npm install
```

2. Create `.env.local`:
```bash
cp .env.local.example .env.local
```

3. Add your Supabase credentials to `.env.local`

4. Run database migrations in Supabase SQL editor:
```sql
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  video_url TEXT NOT NULL,
  watched BOOLEAN DEFAULT FALSE,
  added_at TIMESTAMP DEFAULT NOW(),
  watched_at TIMESTAMP
);

ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own notes" ON notes FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own videos" ON videos FOR ALL USING (auth.uid() = user_id);
```

5. Run dev server:
```bash
npm run dev
```

Visit http://localhost:3000

## Deployment to Railway

1. Push to GitHub
2. Connect repo to Railway
3. Add env vars in Railway dashboard
4. Deploy!

## Testing Checklist

- [ ] Sign up
- [ ] Log in
- [ ] Create note
- [ ] Edit note
- [ ] Delete note
- [ ] Add video
- [ ] Mark video watched
- [ ] Delete video
