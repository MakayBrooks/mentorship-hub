# Elevate-Bot Discord Command Integration

## Changes Made

The following changes have been prepared and committed locally to add the `/mentorship-hub` slash command to the Elevate-Bot:

### 1. **commands.js** - Command Definition Added

Added the slash command definition to the commands array:

```javascript
new SlashCommandBuilder()
  .setName('mentorship-hub')
  .setDescription('🎓 Open the Mentorship Hub learning platform (admin only)')
  .setDefaultMemberPermissions(0),
```

### 2. **index.js** - Command Handler Added

Added the command handler to respond to `/mentorship-hub` interactions:

- Checks for admin permissions
- Displays a beautiful embed with features and link
- Uses `MENTORSHIP_HUB_URL` environment variable (defaults to Railway URL)
- Logs command usage

## What the Command Does

When someone runs `/mentorship-hub` in Discord:

1. **Permission Check**: Only admins can use the command
2. **Display Embed**: Shows features and quick start instructions
3. **Link to Hub**: Includes a clickable link to the live Mentorship Hub
4. **Environment Variable**: Uses `MENTORSHIP_HUB_URL` (set in Railway or .env)

## How to Deploy These Changes

### Step 1: Get the Latest Code

Since the push from the sandbox failed, you need to pull/fetch the changes:

```bash
cd ~/Elevate-Bot
git fetch origin
```

Or if you don't have the repo locally yet:

```bash
git clone https://github.com/MakayBrooks/Elevate-Bot.git
cd Elevate-Bot
```

### Step 2: Review the Changes

The following files have been modified:

```bash
git diff origin/main -- commands.js
git diff origin/main -- index.js
```

### Step 3: Apply Changes Locally

If you need to apply the changes manually:

**In `commands.js`**, add this before the closing `].map(cmd => cmd.toJSON());`:

```javascript
new SlashCommandBuilder()
  .setName('mentorship-hub')
  .setDescription('🎓 Open the Mentorship Hub learning platform (admin only)')
  .setDefaultMemberPermissions(0),
```

**In `index.js`**, add this handler after the `/calendar` command (around line 237):

```javascript
// /mentorship-hub — show mentorship hub link
if (interaction.commandName === 'mentorship-hub') {
  await interaction.deferReply({ ephemeral: false });
  if (!interaction.member.permissions.has('Administrator')) {
    return interaction.editReply('❌ This command is **admin-only**.');
  }
  try {
    const { EmbedBuilder } = require('discord.js');
    const mentorshipHubURL = process.env.MENTORSHIP_HUB_URL || 'https://mentorship-hub-production.up.railway.app';
    
    const embed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle('🎓 Mentorship Hub')
      .setDescription('Your personal learning platform for organizing notes, tracking educational content, and managing your growth journey.')
      .addFields(
        {
          name: '✨ Features',
          value: '📝 **Take Notes** — Create and organize learning notes\n' +
                 '📹 **Track Videos** — Save and manage educational videos\n' +
                 '✅ **Mark Progress** — Track what you\'ve learned\n' +
                 '🔐 **Private & Secure** — Your data is yours alone'
        },
        {
          name: '🚀 Quick Start',
          value: '1. Click the link below\n' +
                 '2. Sign up with your email\n' +
                 '3. Start adding notes and videos\n' +
                 '4. Come back anytime to continue learning'
        },
        {
          name: '📌 Access Your Hub',
          value: `[**Open Mentorship Hub →**](${mentorshipHubURL})`,
          inline: false
        }
      )
      .setFooter({ text: 'Mentorship Hub • Your personal learning space' })
      .setTimestamp();

    await interaction.editReply({ embeds: [embed] });
    console.log(`✅ /mentorship-hub command used by ${interaction.user.username} in ${guild?.name || 'DM'}`);
  } catch (err) {
    console.error('❌ /mentorship-hub error:', err);
    await interaction.editReply('❌ Error displaying mentorship hub.');
  }
}
```

### Step 4: Commit and Push

Once you have the changes locally:

```bash
cd ~/Elevate-Bot
git add commands.js index.js
git commit -m "Add /mentorship-hub slash command linking to Mentorship Hub platform"
git push origin main
```

### Step 5: Deploy

If your Elevate-Bot is on Railway:
- Railway auto-redeploys on push (2-5 minutes)
- If not on Railway, restart your bot process

## Testing the Command

In your Discord server (admin channel):

1. Type: `/mentorship-hub`
2. Press Enter
3. You should see the embed with features and link
4. Click the link to open your live Mentorship Hub
5. Try as a non-admin user (should see "admin-only" error)

## Environment Variables

The command uses this environment variable:

```
MENTORSHIP_HUB_URL=https://your-railway-url.up.railway.app
```

**Default**: Falls back to `https://mentorship-hub-production.up.railway.app` if not set

If your Mentorship Hub is hosted elsewhere, set `MENTORSHIP_HUB_URL` in:
- **Railway**: Settings → Variables
- **Local (.env)**: `MENTORSHIP_HUB_URL=https://your-url.com`

## Status

- ✅ Command definition created
- ✅ Handler implementation complete
- ✅ Admin-only protection enabled
- ✅ Error handling included
- ⏳ Awaiting manual push to GitHub

## Next Steps

1. Push the changes to GitHub (see Step 4 above)
2. Update `MENTORSHIP_HUB_URL` environment variable in Railway
3. Test `/mentorship-hub` in Discord
4. Share the command with your team

## Notes

- The command is **admin-only** by design
- The embed is non-ephemeral (everyone sees it)
- The link opens in the user's browser
- Command logs usage to console for tracking
