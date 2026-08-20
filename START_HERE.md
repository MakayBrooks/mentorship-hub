# 🎯 START HERE - Mentorship Hub Deployment

**Everything is ready. Just follow these steps.**

---

## 📋 You Need 3 Things

1. ✅ **GitHub Account** - Create repos for both apps
2. ✅ **Supabase Account** - Free tier works great
3. ✅ **Railway Account** - Free tier works great

---

## 🚀 5-Minute Quick Start

### Step 1: Push Code to GitHub (2 min)

Run on your machine:

```bash
cd ~/Desktop/mentorship-hub-repo
git branch -M main
git remote add origin https://github.com/MakayBrooks/mentorship-hub.git
git push -u origin main
```

Then:

```bash
cd ~/Elevate-Bot
git add commands.js index.js
git commit -m "Add /mentorship-hub slash command"
git push origin main
```

**Done**: Both repos are on GitHub ✅

---

### Step 2: Deploy to Railway (15 min)

1. Go to **railway.app** → Sign in
2. Click **New Project** → **Deploy from GitHub**
3. Select `mentorship-hub` repo
4. Before deploying, add 3 variables from Supabase (see below)
5. Click **Deploy**
6. Wait for green checkmark (2-5 min)
7. Copy your live URL

**Done**: Mentorship hub is live ✅

---

### Step 3: Set Up Supabase Database (5 min)

1. Go to **supabase.com** → Sign in
2. Create **New Project**
3. When ready, go to **SQL Editor**
4. Copy entire file: `supabase-migrations.sql`
5. Paste in SQL Editor → Click **Run**
6. Go to **Settings** → **API**
7. Copy these 3 values and paste into Railway:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public key` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Switch to **Service Role** tab, copy key → `SUPABASE_SERVICE_ROLE_KEY`

**Done**: Database is set up ✅

---

## ✅ Testing (2 min)

### Test Mentorship Hub
1. Open your Railway live URL in browser
2. Sign up with test email
3. Create a note
4. Add a video
5. Log out and back in

### Test Discord Command
1. Type `/mentorship-hub` in Discord
2. See beautiful embed
3. Click link → Should open mentorship hub

---

## 📁 Files in This Folder

| File | Read If... |
|------|-----------|
| **FINAL_DEPLOYMENT_SUMMARY.md** | You want the complete overview |
| **FULL_DEPLOYMENT_CHECKLIST.md** | You want step-by-step details |
| **DEPLOYMENT_NEXT_STEPS.md** | You want quick instructions |
| **QUICK_REFERENCE.txt** | You want a one-page cheat sheet |
| **supabase-migrations.sql** | You're setting up Supabase |
| **discord-mentorship-command.js** | You're adding the Discord command |
| **ELEVATE-BOT-CHANGES.md** | You're updating the Discord bot |

---

## ⚡ Quick Command Reference

```bash
# Step 1: Push Mentorship Hub
cd ~/Desktop/mentorship-hub-repo
git branch -M main
git remote add origin https://github.com/MakayBrooks/mentorship-hub.git
git push -u origin main

# Step 2: Push Discord Bot Updates
cd ~/Elevate-Bot
git add commands.js index.js
git commit -m "Add /mentorship-hub slash command"
git push origin main
```

That's it. The rest is done in web UIs (Railway and Supabase).

---

## 🔑 Your URLs After Deployment

Save these:

```
Live Mentorship Hub: https://mentorship-hub-production.up.railway.app
(or whatever Railway assigns)

GitHub Repos:
- https://github.com/MakayBrooks/mentorship-hub
- https://github.com/MakayBrooks/Elevate-Bot
```

---

## ❓ Something Went Wrong?

**Railway build failed?**
→ Check Deployments tab, verify Supabase variables

**Can't log in?**
→ Check SUPABASE_URL and anon key are correct

**Discord command not showing?**
→ Restart Discord, check bot permissions

**Full troubleshooting?**
→ See FULL_DEPLOYMENT_CHECKLIST.md

---

## 📊 Timeline

- GitHub push: **2 min**
- Supabase setup: **5 min**
- Railway deploy: **15 min** (mostly building)
- Testing: **2 min**
- Discord bot update: **5 min**

**Total: ~30-40 minutes** ✅

---

## 🎉 After It's Live

1. Run `/mentorship-hub` in Discord
2. Share the command with your team
3. Users can click the link and start learning
4. All notes/videos are private per user
5. Everything auto-redeploys on git push

---

## What's Next?

→ Open **FINAL_DEPLOYMENT_SUMMARY.md** for the complete picture

→ Or just follow the 3 steps above and deploy!

---

**Ready? Let's go! 🚀**
