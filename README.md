# 🏷️ Sunucu Tag Botu

Sunucunuzdaki klan/lonca (guild) tag'lerini yönetmek ve takip etmek için tasarlanmış kapsamlı bir Discord botu. Discord.js ve KynuxDB ile inşa edilmiştir, maksimum esneklik için hem Eğik Çizgi (Slash) Komutları hem de Ön Ek (Prefix) Komutları sunar.

## 📖 Genel Bakış

**Sunucu Tag Botu**, topluluğunuzun resmi tag'ini taşıyan üyeleri takip etmek için güçlü bir sistem sunar. İster bir e-spor takımı, ister bir oyun klanı, ister sıkı bağlı bir topluluk yönetiyor olun, bu bot üye katılımını izlemenize, rolleri güncellemenize ve tag ile ilgili istatistikleri zahmetsizce takip etmenize yardımcı olur.

## ✨ Özellikler

- **Hibrit Komut Sistemi:** Hem modern Eğik Çizgi Komutlarını (`/`) hem de geleneksel Ön Ek Komutlarını (`!`) destekler.
- **Veritabanı Entegrasyonu:** Güvenilir veri depolama ve takibi için `@kynuxcloud/kynuxdb` kullanır.
- **Dinamik Etkinlik Yönetimi:** Discord etkinliklerini temiz bir şekilde işlemek için modüler yapı.
- **İstatistik Takibi:** Sunucunuz genelindeki tag kullanımı hakkında detaylı istatistikleri görüntüleyin.
- **Kolay Yapılandırma:** Güvenli kimlik bilgisi yönetimi için tamamen `.env` üzerinden yönetilir.

## 🛠️ Komutlar ve Kullanım

| Komut | Tip | Açıklama |
|---|---|---|
| `/baslat` | Slash | Sunucu için tag takip sistemini başlatır. |
| `/stats` | Slash | Tag kullanımı ve üyelerle ilgili istatistikleri görüntüler. |
| `!baslat` | Prefix | `/baslat` ile aynıdır ancak metin ön eki aracılığıyla çalışır. |
| `!stats` | Prefix | `/stats` ile aynıdır ancak metin ön eki aracılığıyla çalışır. |

*(Ön ek, `.env` dosyası üzerinden özelleştirilebilir)*

## 🚀 Kurulum ve Ayarlar

1. **Depoyu klonlayın ve proje dizinine gidin:**
   ```bash
   cd "guild tag"
   ```

2. **Bağımlılıkları yükleyin:**
   *(Node.js v16.9.0 veya üstünün yüklü olduğundan emin olun)*
   ```bash
   npm install
   ```

3. **Ortam Değişkenlerini Yapılandırın:**
   Kök dizinde `.env` dosyasını oluşturun veya düzenleyin:
   ```env
   BOT_TOKEN=buraya_discord_bot_tokeniniz
   CLIENT_ID=bot_client_id_niz
   GUILD_ID=gelistirme_sunucu_id_niz
   PREFIX=!
   ```

4. **Botu çalıştırın:**
   ```bash
   node clan.js
   ```

---
z3itt tarafından geliştirilmiştir
