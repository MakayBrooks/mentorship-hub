# Deployment Next Steps - Mentorship Hub

## Current Status
- ✅ Codebase ready for deployment
- ✅ Supabase migrations prepared (`supabase-migrations.sql`)
- ✅ Discord bot integration prepared (see below)
- ⏳ Awaiting GitHub push and Railway deployment

## Step 1: Push to GitHub (Run on Your Machine)

```bash
cd ~/Desktop/mentorship-hub-repo
git branch -M main
git remote add origin https://github.com/MakayBrooks/mentorship-hub.git
git push -u origin main
```

**Create the repo first** at https://github.com/new if it doesn't exist.

## Step 2: Set Up Supabase Database

1. Go to https://supabase.com/dashboard
2. Create a new project (or use existing)
3. Go to **SQL Editor**
4. Copy & paste the contents of `supabase-migrations.sql`
5. Click "Run" to create all tables and policies

## Step 3: Deploy to Railway

1. Go to https://railway.app (create account if needed)
2. Click **New Project** → **Deploy from GitHub repo**
3. Authorize Railway with GitHub
4. Select `mentorship-hub` repo
5. Railway auto-detects Next.js and starts building

## Step 4: Configure Environment Variables in Railway

In your Railway project dashboard:

1. Click **Variables** tab
2. Add these 3 variables (get values from Supabase → Settings → API):
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL from Supabase
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon public key from Supabase
   - `SUPABASE_SERVICE_ROLE_KEY` = Service Role key from Supabase

3. Click **Deploy** button
4. Wait for "Success" status (2-5 minutes)

## Step 5: Get Your Live URL

After deployment succeeds:
- Go to Railway **Settings** → **Domains**
- You'll see a URL like: `https://mentorship-hub-production.up.railway.app`
- Copy this URL for Discord bot integration

## Step 6: Set Up Discord Bot Integration

### Option A: Existing Elevate-Bot Repository

If you have an existing Elevate-Bot repository:

1. Navigate to your Elevate-Bot code
2. Find your slash commands file (usually in `/commands` or `/slashCommands`)
3. Add this new command file:

**File: `commands/mentorship.js` or `slashCommands/mentorship.js`**

```javascript
const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mentorship-hub')
    .setDescription('Open the Mentorship Hub learning platform'),
  
  async execute(interaction) {
    // Only admins can use this command
    if (!interaction.member.permissions.has('Administrator')) {
      return interaction.reply({
        content: 'This command is admin-only.',
        ephemeral: true
      });
    }

    const embed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle('🎓 Mentorship Hub')
      .setDescription('Your personal learning platform for notes, resources, and video management')
      .addFields(
        { name: 'Features', value: '📝 Take notes\n📹 Track videos\n💾 Save progress\n🔐 Secure & Private' },
        { name: 'Access', value: '[Open Mentorship Hub](LIVE_URL_HERE)' }
      )
      .setFooter({ text: 'Click the link to access your hub' });

    await interaction.reply({ embeds: [embed] });
  }
};
```

**Replace `LIVE_URL_HERE`** with your Railway URL from Step 5.

4. Commit and push:
```bash
cd ~/path/to/Elevate-Bot
git add .
git commit -m "Add /mentorship-hub slash command"
git push origin main
```

5. Railway (if Elevate-Bot is also on Railway) auto-redeploys
6. Test in Discord: `/mentorship-hub`

### Option B: No Existing Elevate-Bot Yet

If you don't have an Elevate-Bot repository yet, create one or let me know where it is.

## Testing Checklist

### Mentorship Hub
- [ ] Go to live URL, sign up with test email
- [ ] Create a note
- [ ] Edit and delete a note
- [ ] Add a YouTube video URL
- [ ] Mark video as watched
- [ ] Log out and log back in (data persists)

### Discord Bot
- [ ] Run `/mentorship-hub` in your Discord admin channel
- [ ] Embed displays correctly
- [ ] Link in embed opens the mentorship hub
- [ ] Clicking the link loads your profile (if already logged in)

## Troubleshooting

**Railway build fails**
- Check the Deployments tab for error logs
- Verify environment variables are set
- Ensure all 3 Supabase variables are correct

**Can't log in to Mentorship Hub**
- Verify `NEXT_PUBLIC_SUPABASE_URL` and anon key in Railway
- Check Supabase project is active
- Confirm user email in Supabase Auth users list

**Discord command not appearing**
- Restart your Discord client
- Make sure the bot has permission to create slash commands
- Check bot is in the guild where you're testing

## Next: After Both Are Live

Once mentorship hub and Discord bot are working:

1. Share the `/mentorship-hub` command with your team
2. Users can click the link and start learning
3. All notes and videos are private per user
4. Make additional notes/videos available via Supabase (admin panel TBD)

---

**Timeline:** ~30-45 minutes from here to fully live

Need help? Check the troubleshooting section or review the original RAILWAY_SETUP.md
