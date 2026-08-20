# Discord Integration Plan

**STATUS: NOT YET IMPLEMENTED** - This document outlines how to add Discord integration to the Mentorship Hub when ready. Do NOT implement until after beta testing the standalone app.

## Overview

The Discord integration will allow users to:
- Sync notes and videos to Discord
- Get mentorship reminders via Discord DMs
- Share progress with a Discord community
- Receive notifications in Discord

## Phase 1: Discord Bot Setup (When Ready)

### Steps

1. Create Discord Application
   - Go to https://discord.com/developers/applications
   - Click "New Application"
   - Name it "Mentorship Hub Bot"
   - Copy the Client ID and Token

2. Store Discord credentials in Railway env vars:
   - `DISCORD_TOKEN`: Your bot token
   - `DISCORD_CLIENT_ID`: Your client ID
   - `DISCORD_GUILD_ID`: Target server ID (optional)

3. Set bot permissions (OAuth2 scopes):
   - `bot`
   - `applications.commands`

4. Required permissions:
   - Send Messages
   - Read Messages
   - Manage Messages
   - Embed Links

## Phase 2: Implementation Files (When Ready)

Create these files when implementing:

```
app/api/discord/
  ├── webhook/route.ts        # Handle Discord interactions
  ├── sync-note/route.ts       # Sync notes to Discord
  └── sync-video/route.ts      # Sync videos to Discord

lib/discord.ts                 # Discord API utilities
```

## Phase 3: Features to Add (When Ready)

### 3.1 Note Sharing
- Add "Share to Discord" button in NotesSection
- Send formatted embeds to configured Discord channel

### 3.2 Video Notifications
- Send "Video added" messages to Discord
- Include title, URL, and watchlist status

### 3.3 Daily Reminders
- Discord slash command: `/checkin`
- Remind users of unwatched videos
- Show today's notes

### 3.4 Community Features
- Leaderboard of most-watched videos
- Community notes sharing channel
- User achievements/badges

## How to Implement (Later)

1. Set up Discord bot credentials in Railway
2. Create API routes in `app/api/discord/`
3. Add Discord client initialization in `lib/discord.ts`
4. Update components with "Share to Discord" buttons
5. Set up slash commands
6. Test in a test Discord server first

## DO NOT DO THIS YET

- Don't modify discord-related code
- Don't change existing bot settings
- Don't integrate until standalone app is fully tested
- Don't commit Discord credentials to git

## Timeline

- ✅ Phase 1: Build and test standalone web app (CURRENT)
- ⏳ Phase 2: Beta test with users
- ⏳ Phase 3: Add Discord integration based on feedback
- ⏳ Phase 4: Community features

## Questions Before Implementation

- Which Discord server should the bot join?
- Who should receive notifications?
- What's the primary use case: community sharing or personal reminders?
- Do we need slash commands or just message reactions?

---

**Remember**: The web app is the foundation. Get that solid first, then enhance with Discord.
