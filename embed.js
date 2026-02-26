const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('embed')
    .setDescription('📨 إرسال رسالة embed مخصصة')
    .addStringOption(opt =>
      opt.setName('العنوان').setDescription('عنوان الإمبيد').setRequired(true))
    .addStringOption(opt =>
      opt.setName('الوصف').setDescription('نص الإمبيد').setRequired(true))
    .addStringOption(opt =>
      opt.setName('اللون').setDescription('لون الإمبيد بالـ Hex مثل: #FF0000').setRequired(false))
    .addStringOption(opt =>
      opt.setName('الصورة').setDescription('رابط صورة للإمبيد').setRequired(false))
    .addStringOption(opt =>
      opt.setName('الفوتر').setDescription('نص أسفل الإمبيد').setRequired(false))
    .addChannelOption(opt =>
      opt.setName('القناة').setDescription('القناة التي سيُرسل فيها الإمبيد (افتراضي: القناة الحالية)').setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

  async execute(interaction) {
    const title = interaction.options.getString('العنوان');
    const description = interaction.options.getString('الوصف');
    const colorInput = interaction.options.getString('اللون') || '#5865F2';
    const image = interaction.options.getString('الصورة');
    const footer = interaction.options.getString('الفوتر');
    const channel = interaction.options.getChannel('القناة') || interaction.channel;

    // تحويل اللون
    let color;
    try {
      color = parseInt(colorInput.replace('#', ''), 16);
      if (isNaN(color)) color = 0x5865F2;
    } catch {
      color = 0x5865F2;
    }

    const embed = new EmbedBuilder()
      .setColor(color)
      .setTitle(title)
      .setDescription(description.replace(/\\n/g, '\n'))
      .setTimestamp();

    if (image) embed.setImage(image);
    if (footer) embed.setFooter({ text: footer });

    await channel.send({ embeds: [embed] });

    await interaction.reply({
      content: `✅ تم إرسال الإمبيد في ${channel}!`,
      ephemeral: true
    });
  }
};
