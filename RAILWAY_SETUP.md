# Railway Deployment Guide for Mentorship Hub

**Your app is ready to deploy!** Follow these steps to get live on Railway in ~15 minutes.

## Step 1: Push Code to GitHub

From your Desktop/mentorship-hub-repo directory:

```bash
cd ~/Desktop/mentorship-hub-repo

# Create GitHub repo (one-time)
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mentorship-hub.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. Create the repo first at github.com/new if needed.

## Step 2: Get Your Supabase Credentials

Go to your Supabase dashboard:

1. Select your project
2. Go to **Settings** → **API**
3. Copy these values:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Go to **Service Role** tab, copy the key → `SUPABASE_SERVICE_ROLE_KEY`

Keep these safe — you'll need them in Step 4.

## Step 3: Create Database Tables in Supabase

In Supabase SQL Editor, run this:

```sql
-- Create notes table
CREATE TABLE IF NOT EXISTS notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create videos table
CREATE TABLE IF NOT EXISTS videos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  video_url TEXT NOT NULL,
  watched BOOLEAN DEFAULT FALSE,
  added_at TIMESTAMP DEFAULT NOW(),
  watched_at TIMESTAMP
);

-- Enable Row Level Security
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can manage own notes"
  ON notes FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can manage own videos"
  ON videos FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

## Step 4: Create Railway Account & Project

1. Go to https://railway.app (sign up if needed)
2. Click **New Project**
3. Select **Deploy from GitHub repo**
4. Authorize Railway with GitHub
5. Select your `mentorship-hub` repository
6. Railway auto-detects it's a Next.js app

## Step 5: Configure Environment Variables in Railway

In Railway dashboard for your project:

1. Click **Variables** (or the environment icon)
2. Add these 3 variables:

```
NEXT_PUBLIC_SUPABASE_URL=your_url_from_step_2
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_from_step_2
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_from_step_2
```

3. Click **Deploy** button

Railway will:
- Pull your GitHub code
- Install dependencies
- Build the Next.js app
- Deploy automatically

**Status**: Watch the "Deployments" tab. When it says "Success" with a green checkmark, you're live!

## Step 6: Get Your Live URL

After deployment succeeds:

1. In Railway, go to **Settings**
2. Look for **Domains** section
3. You'll see a Railway-generated URL like: `https://mentorship-hub-production.up.railway.app`
4. Click the link to visit your live site!

## Step 7: Test Your Deployment

At your live URL:

- [ ] Click "Sign Up"
- [ ] Create account with test email
- [ ] Log in
- [ ] Create a note (e.g., "Test Note")
- [ ] Edit the note
- [ ] Delete the note
- [ ] Add a video (any YouTube URL)
- [ ] Click "Mark Watched"
- [ ] Log out
- [ ] Log back in and verify data persists

**All tests pass?** 🎉 You're deployed!

## Step 8 (Optional): Custom Domain

If you want a custom domain:

1. In Railway Settings → Domains
2. Click **Add Domain**
3. Enter your domain (e.g., mentorship.yoursite.com)
4. Follow DNS configuration instructions

## Troubleshooting

### "Build Failed" in Railway

- Check build logs in Deployments tab
- Ensure all environment variables are set
- Try redeploying (click deploy button again)

### Can't login

- Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct
- Check Supabase project is active
- Ensure user confirmed email (check Supabase Auth users)

### Database queries fail

- Verify tables exist in Supabase (check SQL Editor)
- Confirm RLS policies are enabled
- Check `SUPABASE_SERVICE_ROLE_KEY` is correct

### "Deployment still running"

- Railway builds take 2-5 minutes
- Check Deployments tab for progress
- Don't close the window

## What's Deployed

```
Frontend: Next.js 14 React app
Backend: Next.js API Routes
Database: Your Supabase project
Auth: Supabase Auth
```

All requests go to: `https://your-railway-url.up.railway.app`

## After Deployment

### To update the app:

```bash
cd ~/Desktop/mentorship-hub-repo
# Make code changes
git add .
git commit -m "Description of changes"
git push origin main
```

Railway auto-redeploys on push!

### Discord Integration (Later)

See `DISCORD_INTEGRATION_PLAN.md` for how to add Discord bot support after you've tested the standalone app.

## Need Help?

- Railway Docs: https://docs.railway.app
- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs

---

**You've got this!** Your Mentorship Hub is about to go live. 🚀
