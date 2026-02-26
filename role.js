const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('role')
    .setDescription('🎭 إدارة رتب الأعضاء')
    .addSubcommand(sub =>
      sub.setName('add').setDescription('إضافة رتبة لعضو')
        .addUserOption(opt => opt.setName('المستخدم').setDescription('العضو').setRequired(true))
        .addRoleOption(opt => opt.setName('الرتبة').setDescription('الرتبة').setRequired(true))
    )
    .addSubcommand(sub =>
      sub.setName('remove').setDescription('إزالة رتبة من عضو')
        .addUserOption(opt => opt.setName('المستخدم').setDescription('العضو').setRequired(true))
        .addRoleOption(opt => opt.setName('الرتبة').setDescription('الرتبة').setRequired(true))
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles),

  async execute(interaction) {
    const sub = interaction.options.getSubcommand();
    const target = interaction.options.getMember('المستخدم');
    const role = interaction.options.getRole('الرتبة');

    if (role.position >= interaction.member.roles.highest.position) {
      return interaction.reply({ content: '❌ ما تقدر تدير رتبة أعلى أو مساوية لرتبتك!', ephemeral: true });
    }

    if (sub === 'add') {
      await target.roles.add(role);
      await interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(role.color || 0x5865F2)
            .setDescription(`✅ تم إضافة رتبة **${role.name}** لـ **${target.user.tag}**`)
            .setTimestamp()
        ]
      });
    } else {
      await target.roles.remove(role);
      await interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(0xFF0000)
            .setDescription(`✅ تم إزالة رتبة **${role.name}** من **${target.user.tag}**`)
            .setTimestamp()
        ]
      });
    }
  }
};
