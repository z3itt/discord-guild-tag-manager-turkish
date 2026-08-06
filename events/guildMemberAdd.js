const { Events } = require('discord.js');
const { checkUserTag } = require('../utils/tagManager');

module.exports = {
    name: Events.GuildMemberAdd,
    async execute(member, client) {
        // Yeni biri geldiğinde sessizce ve anında kontrol eder
        // Hiçbir yere mesaj atmaz, sadece rolünü verir/alır
        await checkUserTag(client, member, true);
    },
};