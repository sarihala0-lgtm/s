const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('purge')
    .setDescription('🗑️ حذف رسائل من القناة')
    .addIntegerOption(opt =>
      opt.setName('العدد').setDescription('عدد الرسائل (1-100)').setRequired(true).setMinValue(1).setMaxValue(100))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction) {
    const amount = interaction.options.getInteger('العدد');

    await interaction.deferReply({ ephemeral: true });

    const deleted = await interaction.channel.bulkDelete(amount, true);

    await interaction.editReply({
      embeds: [
        new EmbedBuilder()
          .setColor(0x00FF00)
          .setDescription(`✅ تم حذف **${deleted.size}** رسالة بنجاح!`)
          .setFooter({ text: `بواسطة: ${interaction.user.tag}` })
          .setTimestamp()
      ]
    });
  }
};
