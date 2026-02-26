const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('serverinfo')
    .setDescription('🌐 معلومات السيرفر'),

  async execute(interaction) {
    const guild = interaction.guild;
    await guild.members.fetch();

    const bots = guild.members.cache.filter(m => m.user.bot).size;
    const humans = guild.memberCount - bots;

    const embed = new EmbedBuilder()
      .setColor(0x5865F2)
      .setTitle(`🌐 ${guild.name}`)
      .setThumbnail(guild.iconURL({ size: 256 }))
      .addFields(
        { name: '🆔 الـ ID', value: guild.id, inline: true },
        { name: '👑 الأونر', value: `<@${guild.ownerId}>`, inline: true },
        { name: '📅 تاريخ الإنشاء', value: `<t:${Math.floor(guild.createdTimestamp / 1000)}:D>`, inline: true },
        { name: '👥 الأعضاء', value: `${guild.memberCount} (${humans} بشر | ${bots} بوت)`, inline: true },
        { name: '📢 القنوات', value: `${guild.channels.cache.size}`, inline: true },
        { name: '🎭 الرتب', value: `${guild.roles.cache.size}`, inline: true },
        { name: '😀 الإيموجي', value: `${guild.emojis.cache.size}`, inline: true },
        { name: '🔒 التحقق', value: `${guild.verificationLevel}`, inline: true },
      )
      .setFooter({ text: `طلب من: ${interaction.user.tag}` })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
