const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ban')
    .setDescription('🔨 باند عضو من السيرفر')
    .addUserOption(opt =>
      opt.setName('المستخدم').setDescription('العضو المراد بانده').setRequired(true))
    .addStringOption(opt =>
      opt.setName('السبب').setDescription('سبب الباند').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('المستخدم');
    const reason = interaction.options.getString('السبب') || 'لم يُذكر سبب';

    if (!target) return interaction.reply({ content: '❌ المستخدم غير موجود!', ephemeral: true });
    if (!target.bannable) return interaction.reply({ content: '❌ ما أقدر أبان هذا العضو!', ephemeral: true });

    await target.ban({ reason });

    const embed = new EmbedBuilder()
      .setColor(0xFF0000)
      .setTitle('🔨 تم الباند')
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
