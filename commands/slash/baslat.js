const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { performFullCheck } = require('../../utils/tagManager');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('baslat')
    .setDescription('Tag kontrolünü manuel olarak başlatır. (Yalnızca yöneticiler kullanabilir)')
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction, client) {
    // Yönetici kontrolü
    if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
      return interaction.reply({
        content: '❌ Bu komutu kullanmak için **Yönetici** yetkisine sahip olmanız gerekiyor.',
        ephemeral: true
      });
    }

    await interaction.deferReply({ ephemeral: true });

    try {
      const startEmbed = new EmbedBuilder()
        .setTitle('🔄 Manuel Kontrol Başlatılıyor')
        .setColor(client.colors?.WARNING || 0xFFAA00)
        .setDescription(`Tüm sunucu üyeleri için **${process.env.TARGET_TAG}** tag kontrolü başlatıldı.\nBu işlem sunucu üye sayısına göre birkaç dakika sürebilir.`)
        .addFields(
          { name: '👤 Başlatan', value: `${interaction.user}`, inline: true },
          { name: '⏰ Başlangıç', value: `<t:${Math.floor(Date.now() / 1000)}:R>`, inline: true }
        )
        .setFooter({ text: 'A F G Tag Kontrol' })
        .setTimestamp();

      await interaction.editReply({ embeds: [startEmbed] });

      // Tam kontrolü çalıştır
      await performFullCheck(client);

      const doneEmbed = new EmbedBuilder()
        .setTitle('✅ Manuel Kontrol Tamamlandı')
        .setColor(client.colors?.SUCCESS || 0x00FF00)
        .setDescription('Tag kontrolü başarıyla tamamlandı. Sonuçlar log kanalına gönderildi (değişiklik varsa).')
        .addFields(
          { name: '👤 Başlatan', value: `${interaction.user}`, inline: true },
          { name: '⏰ Bitiş', value: `<t:${Math.floor(Date.now() / 1000)}:R>`, inline: true }
        )
        .setFooter({ text: 'A F G Tag Kontrol' })
        .setTimestamp();

      await interaction.editReply({ embeds: [doneEmbed] });

    } catch (error) {
      console.error('Baslat komutu hatası:', error);
      await interaction.editReply({
        content: '❌ Kontrol başlatılırken bir hata oluştu!',
        ephemeral: true
      });
      if (client.sendErrorLog) client.sendErrorLog('Manuel kontrol hatası (/baslat)', error);
    }
  }
};
