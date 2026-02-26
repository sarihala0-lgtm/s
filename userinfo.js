const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('userinfo')
    .setDescription('👤 معلومات عضو')
    .addUserOption(opt =>
      opt.setName('المستخدم').setDescription('العضو (اتركه فارغ لمعلوماتك)').setRequired(false)),

  async execute(interaction) {
    const target = interaction.options.getMember('المستخدم') || interaction.member;
    const user = target.user;

    const roles = target.roles.cache
      .filter(r => r.id !== interaction.guild.id)
      .sort((a, b) => b.position - a.position)
      .map(r => r.toString())
      .slice(0, 5)
      .join(', ') || 'لا يوجد';

    const embed = new EmbedBuilder()
      .setColor(target.displayHexColor || '#5865F2')
      .setTitle(`👤 معلومات ${user.tag}`)
      .setThumbnail(user.displayAvatarURL({ size: 256 }))
      .addFields(
        { name: '🆔 الـ ID', value: user.id, inline: true },
        { name: '📛 الاسم في السيرفر', value: target.displayName, inline: true },
        { name: '📅 تاريخ الإنشاء', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:D>`, inline: true },
        { name: '📥 تاريخ الانضمام', value: `<t:${Math.floor(target.joinedTimestamp / 1000)}:D>`, inline: true },
        { name: '🤖 بوت؟', value: user.bot ? 'نعم ✅' : 'لا ❌', inline: true },
        { name: `🎭 الرتب (${target.roles.cache.size - 1})`, value: roles },
      )
      .setFooter({ text: `طلب من: ${interaction.user.tag}` })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
