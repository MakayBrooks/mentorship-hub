// Discord.js Slash Command for Mentorship Hub
// Place this file in your Elevate-Bot commands directory
// Filename: mentorship.js or commands/mentorship.js

const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mentorship-hub')
    .setDescription('🎓 Open the Mentorship Hub learning platform')
    .setDefaultMemberPermissions(0) // Admin only
    .setDMPermission(false),

  async execute(interaction) {
    // Check if user is admin
    if (!interaction.member.permissions.has('Administrator')) {
      return interaction.reply({
        content: '❌ This command is **admin-only**. Please contact an admin to use this command.',
        ephemeral: true
      });
    }

    // The live Mentorship Hub URL from Railway
    // REPLACE WITH YOUR ACTUAL RAILWAY URL
    const mentorshipHubURL = 'https://mentorship-hub-production.up.railway.app';

    // Create the embed
    const embed = new EmbedBuilder()
      .setColor(0x0099ff)
      .setTitle('🎓 Mentorship Hub')
      .setDescription(
        'Your personal learning platform for organizing notes, tracking educational content, and managing your growth journey.'
      )
      .addFields(
        {
          name: '✨ Features',
          value:
            '📝 **Take Notes** - Create and organize learning notes\n' +
            '📹 **Track Videos** - Save and manage educational videos\n' +
            '✅ **Mark Progress** - Track what you\'ve learned\n' +
            '🔐 **Private & Secure** - Your data is yours alone'
        },
        {
          name: '🚀 Quick Start',
          value:
            '1. Click the link below\n' +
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
      .setFooter({
        text: 'Mentorship Hub • Your personal learning space',
        iconURL: interaction.client.user.avatarURL()
      })
      .setTimestamp();

    // Send the embed
    await interaction.reply({
      embeds: [embed]
    });

    // Log the command usage
    console.log(`✅ /mentorship-hub command used by ${interaction.user.username} in ${interaction.guild.name}`);
  }
};

// INSTALLATION INSTRUCTIONS
// =========================
// 1. Copy this file to your Elevate-Bot commands directory
// 2. Replace 'https://mentorship-hub-production.up.railway.app' with your actual Railway URL
// 3. Ensure discord.js is installed: npm install discord.js
// 4. Make sure your bot loads commands from this directory in your main index.js/bot.js
// 5. Commit and push changes: git push origin main
// 6. Railway auto-redeploys (if using Railway for bot)
// 7. Test in Discord: /mentorship-hub (in any channel, admin only)

// TROUBLESHOOTING
// ===============
// Command doesn't appear: Restart Discord client, check bot permissions
// Link doesn't work: Verify Railway URL is correct
// Non-admins seeing error: This is expected - command is admin-only
// Embed formatting off: Check Discord.js version matches your code
