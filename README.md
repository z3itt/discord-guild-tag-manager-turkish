# Sunucu Tag Yöneticisi

Sunucudaki klan/lonca tag'lerini takip eden Discord botu. Slash ve prefix komutları, KynuxDB ile kalıcı kayıt.

| | |
|---|---|
| **Dil** | JavaScript (Node.js) |
| **Giriş** | `clan.js` |

## Öne çıkanlar

- Slash (`/`) ve prefix (`!`) komut desteği
- `@kynuxcloud/kynuxdb` ile veri saklama
- Tag kullanım istatistikleri
- `.env` üzerinden yapılandırma

## Kurulum

```bash
git clone https://github.com/z3itt/discord-guild-tag-manager-turkish.git
cd discord-guild-tag-manager-turkish
npm install
```

`.env`:

```env
BOT_TOKEN=discord_bot_token
CLIENT_ID=bot_client_id
GUILD_ID=gelistirme_sunucu_id
PREFIX=!
```

Çalıştırma:

```bash
node clan.js
```

## Komutlar

| Komut | Tip | Açıklama |
|-------|-----|----------|
| `/baslat` | Slash | Tag takibini başlat |
| `/stats` | Slash | İstatistikleri göster |
| `!baslat` | Prefix | `/baslat` ile aynı |
| `!stats` | Prefix | `/stats` ile aynı |

## İletişim

- **Geliştirici:** [z3itt](https://github.com/z3itt)
- **E-posta:** info@z3itt.com
