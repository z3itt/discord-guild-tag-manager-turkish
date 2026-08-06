const { Routes } = require('discord.js');
const db = require('../db');

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function checkUserTag(client, member, silent = true) {
  try {
    const result = { hasTag: false, roleChanged: false, error: null };
    const tagRole = member.guild.roles.cache.get(process.env.TAG_ROLE_ID);
    if (!tagRole) return result;
    
    // REST API üzerinden klan verisi çekme
    const userData = await client.rest.get(Routes.user(member.id)).catch(() => null);
    if (!userData) return result;

    const targetTag = process.env.TARGET_TAG;

    if (userData.clan && userData.clan.tag === targetTag) {
      result.hasTag = true;
      if (!member.roles.cache.has(tagRole.id)) {
        await member.roles.add(tagRole.id).catch(() => {});
        result.roleChanged = true;
        db.add('stats.roleAdded', 1);
      }
    } else {
      if (member.roles.cache.has(tagRole.id)) {
        await member.roles.remove(tagRole.id).catch(() => {});
        result.roleChanged = true;
        db.add('stats.roleRemoved', 1);
      }
    }
    return result;
  } catch (error) {
    return { hasTag: false, roleChanged: false, error: error.message };
  }
}

async function performFullCheck(client) {
  try {
    const guild = client.guilds.cache.get(process.env.GUILD_ID);
    if (!guild) return;
    
    // Konsolu kirletmemek için başlangıç mesajını kaldırdık
    db.add('stats.totalChecks', 1);
    
    const members = await guild.members.fetch().catch(() => null);
    if (!members) return;
    
    let taggedUsers = 0;
    let changedRoles = 0;
    
    for (const [memberId, member] of members) {
      if (member.user.bot) continue;
      
      await wait(350); // Rate limit koruması
      const result = await checkUserTag(client, member, true); 
      
      if (result.hasTag) taggedUsers++;
      if (result.roleChanged) changedRoles++;
    }
    
    db.set('stats.taggedUsers', taggedUsers);
    db.set('stats.untaggedUsers', members.size - taggedUsers);
    db.set('stats.lastCheck', Date.now());
    
    // SADECE ROL DEĞİŞTİYSE LOG AT
    if (changedRoles > 0 && client.logChannel) {
      client.sendLogEmbed({
        title: '🔄 Tag Kontrolü Tamamlandı',
        description: `Yapılan taramada **${changedRoles}** üyenin rolü güncellendi.`,
        color: 0x2ecc71,
        fields: [
            { name: '👥 Toplam Üye', value: `${members.size}`, inline: true },
            { name: '✅ Güncel Taglı', value: `${taggedUsers}`, inline: true },
            { name: '🔄 Değişen', value: `${changedRoles}`, inline: true }
        ]
      });
      console.log(`[+] Kontrol bitti: ${changedRoles} değişiklik loga atıldı.`);
    } else {
      // Değişiklik yoksa sadece konsola ufak bir not düşer
      console.log(`[!] Kontrol bitti: Herhangi bir değişiklik tespit edilmedi.`);
    }
    
  } catch (error) {
    console.error('Kontrol hatası:', error);
  }
}

module.exports = { checkUserTag, performFullCheck };