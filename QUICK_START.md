# Quick Start: Get Live in 15 Minutes

Your Mentorship Hub is ready. Here's the fastest path to production.

## 1. Push to GitHub (2 min)

```bash
cd ~/Desktop/mentorship-hub-repo

git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mentorship-hub.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.
Create the repo first at https://github.com/new if you haven't already.

## 2. Database Setup (3 min)

Go to your Supabase dashboard and paste this in SQL Editor:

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

CREATE POLICY "own_notes" ON notes FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "own_videos" ON videos FOR ALL USING (auth.uid() = user_id);
```

Click "Run" and verify "Success".

## 3. Railway Deploy (5 min)

1. Go to https://railway.app → New Project
2. Select "Deploy from GitHub repo"
3. Authorize & select your mentorship-hub repo
4. Click the project name when it appears
5. Go to **Variables** tab
6. Add these 3 variables:
   - `NEXT_PUBLIC_SUPABASE_URL` = (from Supabase Settings → API)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (anon public key)
   - `SUPABASE_SERVICE_ROLE_KEY` = (from Service Role tab)
7. Click **Deploy**

Wait for green checkmark.

## 4. Get Your URL (1 min)

In Railway Settings → Domains, copy your URL:
```
https://mentorship-hub-production.up.railway.app
```

(Yours will be different — Railway generates a unique URL)

## 5. Test It (4 min)

At your live URL:

```
Sign up → Create note → Edit note → Delete note
Add video → Mark watched → Log out → Log in again
Verify note & video still there ✅
```

## Done! 🎉

Your Mentorship Hub is live and ready for users.

---

**Need details?** See:
- `RAILWAY_SETUP.md` - Full deployment guide
- `DEPLOYMENT_CHECKLIST.md` - Testing checklist
- `DISCORD_INTEGRATION_PLAN.md` - How to add Discord (later)

**Next**: Discord integration comes after you've beta tested the standalone app.
