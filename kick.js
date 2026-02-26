const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('kick')
    .setDescription('👟 طرد عضو من السيرفر')
    .addUserOption(opt =>
      opt.setName('المستخدم').setDescription('العضو المراد طرده').setRequired(true))
    .addStringOption(opt =>
      opt.setName('السبب').setDescription('سبب الطرد').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('المستخدم');
    const reason = interaction.options.getString('السبب') || 'لم يُذكر سبب';

    if (!target) return interaction.reply({ content: '❌ المستخدم غير موجود!', ephemeral: true });
    if (!target.kickable) return interaction.reply({ content: '❌ ما أقدر أطرد هذا العضو!', ephemeral: true });

    await target.kick(reason);

    const embed = new EmbedBuilder()
      .setColor(0xFF8C00)
      .setTitle('👟 تم الطرد')
      .addFields(
        { name: '👤 العضو', value: `${target.user.tag}`, inline: true },
        { name: '👮 المشرف', value: `${interaction.user.tag}`, inline: true },
        { name: '📋 السبب', value: reason }
      )
      .setThumbnail(target.user.displayAvatarURL())
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
