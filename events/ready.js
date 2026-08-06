const { ActivityType, Events } = require('discord.js');
const db = require('../db');
const { performFullCheck } = require('../utils/tagManager');

module.exports = {
    name: Events.ClientReady,
    once: true,
    async execute(client) {
        console.log(`${client.user.tag} olarak giriş yapıldı! ✅`);

        // --- DURUM DÖNGÜSÜ (YAYINDA) ---
        const durumlar = [
            "made by z3itt 🔥",
            "z3itt ♡ Github 😆",
            "@z3itt 😁"
        ];

        setInterval(() => {
            const rastgeleDurum = durumlar[Math.floor(Math.random() * durumlar.length)];
            client.user.setPresence({
                activities: [{
                    name: rastgeleDurum,
                    type: ActivityType.Streaming,
                    url: "https://www.twitch.tv/z3itt"
                }],
                status: 'dnd',
            });
        }, 15000);

        console.log("Durum döngüsü başlatıldı! 🚀");

        // --- BAŞLANGIÇ VE TAG KONTROL İŞLEMLERİ ---
        try {
            const guild = client.guilds.cache.get(process.env.GUILD_ID);
            if (!guild) {
                console.error('Belirtilen sunucu bulunamadı!');
                return;
            }

            const logChannel = guild.channels.cache.get(process.env.LOG_CHANNEL_ID);
            if (!logChannel) {
                console.error('Belirtilen log kanalı bulunamadı!');
            } else {
                client.logChannel = logChannel;
                
                if (!db.has('stats')) {
                    db.set('stats', {
                        totalChecks: 0,
                        roleAdded: 0,
                        roleRemoved: 0,
                        lastCheck: null,
                        taggedUsers: 0,
                        untaggedUsers: 0
                    });
                }

                // Başlangıç logu gönder
                if (client.sendLogEmbed) {
                    client.sendLogEmbed({
                        title: '📡 z3itt Tag Kontrol Aktif',
                        description: `Bot başarıyla başlatıldı.\nHedef tag: **${process.env.TARGET_TAG}**`,
                        color: client.colors?.INFO || 0x3498db,
                        fields: [
                            { name: '📊 Sunucu', value: guild.name, inline: true },
                            { name: '🔄 Döngü', value: 'Akıllı Mod', inline: true },
                            { name: '📈 İstatistik', value: '`/stats` veya `!stats`', inline: true }
                        ]
                    });
                }
            }

            client.guild = guild;

            // --- AKILLI DÖNGÜ (SMART LOOP) ---
            const startSmartLoop = async () => {
                // Kontrolü başlat ve bitene kadar bekle
                await performFullCheck(client);
                
                // Kontrol tamamen bittikten 5 dakika (300.000 ms) sonra tekrar başlat
                // Bu süre zarfında konsolda veya logda gereksiz mesaj birikmez
                setTimeout(startSmartLoop, 300000); 
            };

            // İlk döngüyü başlat
            startSmartLoop();
            
        } catch (error) {
            console.error('Başlangıç işlemleri sırasında bir hata oluştu:', error);
            if (client.sendErrorLog) client.sendErrorLog('Başlangıç işlemleri sırasında bir hata oluştu', error);
        }
    },
};