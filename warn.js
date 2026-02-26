const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const fs = require('fs');
const path = require('path');

// ملف لتخزين التحذيرات
const warnsFile = path.join(__dirname, '..', 'data', 'warns.json');

function loadWarns() {
  if (!fs.existsSync(warnsFile)) {
    fs.mkdirSync(path.dirname(warnsFile), { recursive: true });
    fs.writeFileSync(warnsFile, '{}');
  }
  return JSON.parse(fs.readFileSync(warnsFile, 'utf8'));
}

function saveWarns(data) {
  fs.writeFileSync(warnsFile, JSON.stringify(data, null, 2));
}

module.exports = {
  data: new SlashCommandBuilder()
    .setName('warn')
    .setDescription('⚠️ إدارة التحذيرات')
    .addSubcommand(sub =>
      sub.setName('add').setDescription('إضافة تحذير لعضو')
        .addUserOption(opt => opt.setName('المستخدم').setDescription('العضو').setRequired(true))
        .addStringOption(opt => opt.setName('السبب').setDescription('سبب التحذير').setRequired(false))
    )
    .addSubcommand(sub =>
      sub.setName('list').setDescription('عرض تحذيرات عضو')
        .addUserOption(opt => opt.setName('المستخدم').setDescription('العضو').setRequired(true))
    )
    .addSubcommand(sub =>
      sub.setName('clear').setDescription('مسح جميع تحذيرات عضو')
        .addUserOption(opt => opt.setName('المستخدم').setDescription('العضو').setRequired(true))
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),

  async execute(interaction) {
    const sub = interaction.options.getSubcommand();
    const target = interaction.options.getUser('المستخدم');
    const warns = loadWarns();

    if (!warns[target.id]) warns[target.id] = [];

    if (sub === 'add') {
      const reason = interaction.options.getString('السبب') || 'لم يُذكر سبب';
      warns[target.id].push({
        reason,
        by: interaction.user.tag,
        date: new Date().toLocaleDateString('ar-SA')
      });
      saveWarns(warns);

      const embed = new EmbedBuilder()
        .setColor(0xFFFF00)
        .setTitle('⚠️ تم التحذير')
        .addFields(
          { name: '👤 العضو', value: target.tag, inline: true },
          { name: '🔢 عدد التحذيرات', value: `${warns[target.id].length}`, inline: true },
          { name: '📋 السبب', value: reason }
        )
        .setThumbnail(target.displayAvatarURL())
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });

    } else if (sub === 'list') {
      const userWarns = warns[target.id];

      const embed = new EmbedBuilder()
        .setColor(0x5865F2)
        .setTitle(`📋 تحذيرات ${target.tag}`)
        .setDescription(
          userWarns.length === 0
            ? '✅ لا يوجد تحذيرات'
            : userWarns.map((w, i) => `**${i + 1}.** ${w.reason}\n> بواسطة: ${w.by} | ${w.date}`).join('\n\n')
        )
        .setThumbnail(target.displayAvatarURL());

      await interaction.reply({ embeds: [embed] });

    } else if (sub === 'clear') {
      warns[target.id] = [];
      saveWarns(warns);

      await interaction.reply({
        embeds: [
          new EmbedBuilder()
            .setColor(0x00FF00)
            .setDescription(`✅ تم مسح جميع تحذيرات **${target.tag}**`)
        ]
      });
    }
  }
};
