const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { performFullCheck } = require('../../utils/tagManager');

module.exports = {
  name: 'baslat',
  description: 'Tag kontrolünü manuel olarak başlatır. (Yalnızca yöneticiler kullanabilir)',

  async execute(message, args, client) {
    // Yönetici kontrolü
    if (!message.member.permissions.has(PermissionFlagsBits.Administrator)) {
      return message.reply('❌ Bu komutu kullanmak için **Yönetici** yetkisine sahip olmanız gerekiyor.');
    }

    const loadingMessage = await message.channel.send({
      embeds: [
        new EmbedBuilder()
          .setTitle('🔄 Manuel Kontrol Başlatılıyor')
          .setColor(client.colors?.WARNING || 0xFFAA00)
          .setDescription(`Tüm sunucu üyeleri için **${process.env.TARGET_TAG}** tag kontrolü başlatıldı.\nBu işlem sunucu üye sayısına göre birkaç dakika sürebilir.`)
          .addFields(
            { name: '👤 Başlatan', value: `${message.author}`, inline: true },
            { name: '⏰ Başlangıç', value: `<t:${Math.floor(Date.now() / 1000)}:R>`, inline: true }
          )
          .setFooter({ text: 'A F G Tag Kontrol' })
          .setTimestamp()
      ]
    });

    try {
      await performFullCheck(client);

      await loadingMessage.edit({
        embeds: [
          new EmbedBuilder()
            .setTitle('✅ Manuel Kontrol Tamamlandı')
            .setColor(client.colors?.SUCCESS || 0x00FF00)
            .setDescription('Tag kontrolü başarıyla tamamlandı. Sonuçlar log kanalına gönderildi (değişiklik varsa).')
            .addFields(
              { name: '👤 Başlatan', value: `${message.author}`, inline: true },
              { name: '⏰ Bitiş', value: `<t:${Math.floor(Date.now() / 1000)}:R>`, inline: true }
            )
            .setFooter({ text: 'A F G Tag Kontrol' })
            .setTimestamp()
        ]
      });

    } catch (error) {
      console.error('Baslat komutu hatası:', error);
      await loadingMessage.edit('❌ Kontrol başlatılırken bir hata oluştu!');
      if (client.sendErrorLog) client.sendErrorLog('Manuel kontrol hatası (!baslat)', error);
    }
  }
};
