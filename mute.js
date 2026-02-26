const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('mute')
    .setDescription('🔇 ميوت عضو (timeout)')
    .addUserOption(opt =>
      opt.setName('المستخدم').setDescription('العضو المراد ميوته').setRequired(true))
    .addIntegerOption(opt =>
      opt.setName('المدة').setDescription('المدة بالدقائق (1-40320)').setRequired(true).setMinValue(1).setMaxValue(40320))
    .addStringOption(opt =>
      opt.setName('السبب').setDescription('سبب الميوت').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const target = interaction.options.getMember('المستخدم');
    const minutes = interaction.options.getInteger('المدة');
    const reason = interaction.options.getString('السبب') || 'لم يُذكر سبب';

    if (!target) return interaction.reply({ content: '❌ المستخدم غير موجود!', ephemeral: true });

    const duration = minutes * 60 * 1000;
    await target.timeout(duration, reason);

    const embed = new EmbedBuilder()
      .setColor(0xFFA500)
      .setTitle('🔇 تم الميوت')
      .addFields(
        { name: '👤 العضو', value: `${target.user.tag}`, inline: true },
        { name: '👮 المشرف', value: `${interaction.user.tag}`, inline: true },
        { name: '⏰ المدة', value: `${minutes} دقيقة`, inline: true },
        { name: '📋 السبب', value: reason }
      )
      .setThumbnail(target.user.displayAvatarURL())
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
