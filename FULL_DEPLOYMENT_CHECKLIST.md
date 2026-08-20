# Complete Deployment Checklist - Mentorship Hub & Discord Bot

**Status**: End-to-end deployment plan ready. Follow these steps in order.

---

## Phase 1: GitHub & Railway Setup (5-10 min)

### 1. Push to GitHub
Run these commands on **your local machine** (Terminal/PowerShell):

```bash
cd ~/Desktop/mentorship-hub-repo

# Rename master branch to main
git branch -M main

# Add GitHub remote
git remote add origin https://github.com/MakayBrooks/mentorship-hub.git

# Push to GitHub
git push -u origin main
```

**Pre-requisite**: Create empty repo at https://github.com/new if not already done.

- [ ] Repo created on GitHub
- [ ] Code pushed to main branch
- [ ] GitHub repo is public (or Railway can access it)

---

## Phase 2: Supabase Database Setup (5 min)

### 2. Create Supabase Project
1. Go to https://supabase.com/dashboard
2. Click "New Project" and follow setup
3. Note your **Project URL** and **API Key** (Settings → API)

- [ ] Supabase project created
- [ ] Project is active

### 3. Create Database Tables
1. In Supabase dashboard, go to **SQL Editor**
2. Open `supabase-migrations.sql` from this repo
3. Copy all SQL code
4. Paste into SQL Editor in Supabase
5. Click **Run** (or Ctrl+Enter)

Expected output: Tables `notes` and `videos` created with RLS policies

- [ ] `notes` table created
- [ ] `videos` table created
- [ ] RLS policies enabled
- [ ] Indexes created

### 4. Get Supabase Credentials
In Supabase Settings → API, copy these values:
- **NEXT_PUBLIC_SUPABASE_URL** = "Project URL" value
- **NEXT_PUBLIC_SUPABASE_ANON_KEY** = "anon public" key
- **SUPABASE_SERVICE_ROLE_KEY** = Switch to "Service Role" tab, copy key

Store these safely — you'll need them in 60 seconds.

- [ ] NEXT_PUBLIC_SUPABASE_URL copied
- [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY copied
- [ ] SUPABASE_SERVICE_ROLE_KEY copied

---

## Phase 3: Deploy to Railway (10-15 min)

### 5. Create Railway Project
1. Go to https://railway.app
2. Sign up or log in
3. Click **New Project**
4. Select **Deploy from GitHub repo**
5. Click **Authorize with GitHub** (authorize Railway app)
6. Select `mentorship-hub` repo
7. Railway auto-detects Next.js app

- [ ] Railway project created
- [ ] GitHub repo connected
- [ ] Railway starting build

### 6. Set Environment Variables in Railway
1. In Railway dashboard, click your project
2. Click **Variables** tab (or environment icon)
3. Add 3 variables (copy from Phase 2):

| Key | Value |
|-----|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | (Your Supabase URL) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | (Your anon key) |
| `SUPABASE_SERVICE_ROLE_KEY` | (Your service role key) |

4. Click **Save**
5. Click **Deploy** button (or wait for auto-deploy)

Railway will build and deploy. Watch **Deployments** tab.

- [ ] All 3 environment variables set
- [ ] Deploy button clicked
- [ ] Build in progress (watch Deployments tab)

### 7. Get Your Live URL
Once deployment says "Success" (green checkmark):
1. Click **Settings** tab
2. Find **Domains** section
3. Copy the URL (looks like: `https://mentorship-hub-production.up.railway.app`)
4. **Save this URL** — you'll need it for Discord bot

- [ ] Deployment succeeded
- [ ] Live URL obtained and saved

### 8. Test Mentorship Hub
Open the live URL in your browser:

- [ ] Page loads (sign up screen appears)
- [ ] Create account with test email
- [ ] Receive confirmation email and verify
- [ ] Log in successfully
- [ ] Create a test note (title + content)
- [ ] Edit the note
- [ ] Delete the note
- [ ] Add a YouTube video URL
- [ ] Mark video as watched
- [ ] Log out
- [ ] Log back in (note: data should still exist)

**If any step fails**: Check Railway Deployments logs or troubleshooting section below.

- [ ] All tests passed
- [ ] Mentorship Hub is live and working

---

## Phase 4: Discord Bot Integration (5-10 min)

### 9. Find or Create Elevate-Bot Repository

**If you have an existing Elevate-Bot:**
- [ ] Open Elevate-Bot code locally
- [ ] Find the slash commands directory (usually `/commands` or `/slashCommands`)

**If you don't have Elevate-Bot yet:**
- [ ] Let me know the repo location, or
- [ ] Create it using the template in `DISCORD_INTEGRATION_PLAN.md`

### 10. Add Mentorship Hub Command
1. Open `discord-mentorship-command.js` from this repo
2. Copy the entire file
3. Paste into your Elevate-Bot commands directory with filename: `mentorship.js`
4. **IMPORTANT**: Edit line 25-27 and replace:
   ```
   const mentorshipHubURL = 'https://mentorship-hub-production.up.railway.app';
   ```
   With your actual Railway URL from Phase 3, step 7.

5. Save the file

- [ ] Command file created in Elevate-Bot
- [ ] Mentorship Hub URL updated to your live URL

### 11. Deploy Updated Bot
If your bot is on GitHub and/or Railway:

```bash
cd ~/path/to/Elevate-Bot
git add .
git commit -m "Add /mentorship-hub slash command"
git push origin main
```

- [ ] Changes committed
- [ ] Pushed to GitHub
- [ ] Bot redeployed (auto or manual)
- [ ] Bot is online

### 12. Test Discord Integration
In your Discord server (admin channel):

1. Type `/mentorship-hub` and press Enter
2. Beautiful embed should appear with link
3. Click the link — should open your mentorship hub
4. Try from non-admin user — should get "admin-only" error
5. Test the link opens your deployed site

- [ ] `/mentorship-hub` command appears (autocomplete)
- [ ] Embed displays correctly
- [ ] Link opens mentorship hub
- [ ] Admin-only check works
- [ ] Users can access their notes/videos through the link

---

## Phase 5: Final Verification (2 min)

### Both Are Live ✅
- [ ] Mentorship Hub: `https://your-railway-url.up.railway.app`
- [ ] Discord Command: `/mentorship-hub`
- [ ] All tests from steps 8 and 12 passed

### Users Can Now:
- [ ] Run `/mentorship-hub` in Discord
- [ ] Click link to access their learning platform
- [ ] Create private notes
- [ ] Track videos
- [ ] Progress persists across sessions

---

## Troubleshooting

### Railway Deployment Issues

**"Build failed" in Deployments tab**
- Check error logs in Deployments
- Verify all 3 environment variables are set
- Try clicking Deploy again

**"Can't connect to database"**
- Verify `NEXT_PUBLIC_SUPABASE_URL` is correct
- Check `NEXT_PUBLIC_SUPABASE_ANON_KEY` is correct
- Ensure Supabase project is active

**Login doesn't work**
- Check Supabase Auth users list (backend users exist)
- Verify user confirmed email
- Check browser console for errors (F12)

### Discord Command Issues

**Command doesn't appear**
- Restart Discord (close completely, reopen)
- Check bot has "Use Slash Commands" permission
- Verify command file is in correct directory
- Check bot code was redeployed

**Link doesn't work**
- Verify the Railway URL in the command is correct
- Test the URL directly in browser
- Check Railway deployment status

**Non-admins seeing errors**
- This is expected — command is admin-only by design
- Only admins should see the embed and link

### General Deployment

**Need to update the app?**
1. Make code changes in `~/Desktop/mentorship-hub-repo`
2. Run: `git add . && git commit -m "message" && git push origin main`
3. Railway auto-redeploys (2-5 min)
4. Test the live URL

**Need to update Discord command?**
1. Edit file in Elevate-Bot
2. Run: `git add . && git commit -m "message" && git push origin main`
3. Bot redeploys
4. Restart Discord client

---

## Timeline Summary

- **Phase 1** (GitHub): 5 min
- **Phase 2** (Supabase): 5 min
- **Phase 3** (Railway): 15 min (mostly build time)
- **Phase 4** (Discord): 10 min
- **Phase 5** (Testing): 2 min

**Total: ~40 minutes from start to fully live**

---

## Next Steps After Deployment

1. Share `/mentorship-hub` command with your team
2. Users click the command to access their personal learning hub
3. Each user's notes and videos are private (RLS enforced)
4. Monitor usage and gather feedback
5. Iterate and improve the platform

---

## Support

- **Mentorship Hub Questions**: See `RAILWAY_SETUP.md`
- **Discord Bot Setup**: See `DISCORD_INTEGRATION_PLAN.md`
- **General Issues**: Check troubleshooting section above
- **Documentation**: Railway (docs.railway.app), Supabase (supabase.com/docs), Discord.js (discord.js.org)

---

**You're ready to deploy! 🚀**
