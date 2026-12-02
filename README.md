# Kişisel portfolyo

Oyun ve yazılım geliştirici portfolyosu. Astro (TypeScript, strict), vanilla CSS, GSAP + ScrollTrigger, Lenis.

## Yerel geliştirme

Node 20.3 veya üstü gerekir (`.nvmrc`: 22).

| Komut | Ne yapar |
|---|---|
| `npm install` | Bağımlılıkları kurar |
| `npm run dev` | Geliştirme sunucusu, `http://localhost:4321` |
| `npm run build` | Tip denetimi (`astro check`) + üretim build'i, çıktı `dist/` |
| `npm run preview` | `dist/` klasörünü yerelde sunar |
| `npm run placeholders` | Eksik görseller için soyut placeholder üretir (mevcut dosyaya dokunmaz) |

Tasarım sistemi önizlemesi: `/styleguide` (arama motorlarından gizli, yalnızca Türkçe).

## Yeni proje ekleme

Sadece `src/data/projects.json` dosyasına bir nesne ekle. Başka dosyaya dokunma.

```json
{
  "slug": "yeni-proje",
  "type": "game",
  "title": { "tr": "Yeni Proje", "en": "New Project" },
  "year": 2026,
  "role": { "tr": "Solo geliştirici", "en": "Solo developer" },
  "summary": { "tr": "Listede görünen tek cümle.", "en": "The one-liner shown in the list." },
  "description": { "tr": "Detay sayfasındaki paragraf.", "en": "The paragraph on the detail page." },
  "stack": ["Godot", "GDScript"],
  "cover": "/images/projects/yeni-proje/cover.webp",
  "video": "https://www.youtube.com/watch?v=VIDEO_ID",
  "github": "",
  "itch": "https://kullanici.itch.io/yeni-proje",
  "steam": "",
  "demo": "",
  "screenshots": [
    "/images/projects/yeni-proje/shot-01.webp",
    "/images/projects/yeni-proje/shot-02.webp"
  ],
  "featured": false
}
```

- `slug`: benzersiz, küçük harf ve tire. Adres `/projects/<slug>/` olur.
- `type`: `"game"` veya `"software"`. Filtre ve JSON-LD türü buna göre belirlenir.
- Listedeki sıra = numara (01, 02…). Yeni proje en sona eklenirse sonraki numarayı alır.
- `title`, `role`, `summary`, `description` iki dillidir: `{ "tr": "...", "en": "..." }`. Düz string de olur (iki dilde aynı görünür). `en` eksikse Türkçe gösterilir.
- Zorunlu alanlar: `slug`, `type`, `title`, `year`, `role`, `summary`, `description`, `stack`, `featured`.

### Opsiyonel alanlar

`highlightsTitle` + `highlights` (madde listesi: `[{ "title": ..., "text": ... }]`, ör. bir koleksiyondaki oyunlar ya da öne çıkan işler) da opsiyoneldir; boşsa bölüm hiç görünmez. İş yeri projeleri gibi kod/görsel paylaşılamayan işlerde `github`, `cover` ve `screenshots` boş bırakılır.

`cover`, `video`, `github`, `itch`, `steam`, `demo`, `screenshots` boş bırakılabilir (`""`, `null` veya `[]`). Boş alan için hiçbir UI render edilmez: boş kutu, devre dışı buton, "yakında" yazısı yok. Hiç linki olmayan projede "Bağlantılar" başlığı da çıkmaz.

- `video`: YouTube adresi (`watch?v=`, `youtu.be`, `embed`, `shorts`) veya doğrudan `.mp4` / `.webm`. Video, tıklanınca yüklenir.
- Linkler yalnızca `http(s)://` ya da `/` ile başlıyorsa kabul edilir.

### Görseller nereye konur

Görseller `src/assets/images/` altına konur ve build sırasında optimize edilir (webp, çoklu boyut, `srcset`). JSON'daki yol `/images/...` ile başlar ve `src/assets` altındaki dosyaya karşılık gelir:

```
JSON'daki yol                              Gerçek dosya
/images/projects/yeni-proje/cover.webp  →  src/assets/images/projects/yeni-proje/cover.webp
```

- Önerilen: `.webp` (ya da jpg/png), 1600×1000 civarı, kapak için yatay kadraj.
- Dosya yoksa görsel sessizce atlanır (kırık görsel çıkmaz).
- Video dosyası (`.mp4`) için `public/video/` kullan ve JSON'da `/video/dosya.mp4` yaz.
- Open Graph paylaşım görseli: `public/og-default.jpg` (1200×630). Proje sayfaları kendi kapağından üretir.

## Diller (TR / EN)

Türkçe varsayılan dildir ve kökte yayınlanır (`/`), İngilizce `/en/` altındadır (`/en/projects/<slug>/`). Slug iki dilde aynıdır. Header'daki **TR / EN** seçici aynı sayfanın diğer dildeki karşılığına gider; dil otomatik algılanıp yönlendirilmez.

| Ne | Nerede |
|---|---|
| Arayüz metinleri (menü, başlıklar, etiketler, erişilebilirlik metinleri) | `src/i18n/ui.ts` (`tr` ve `en` nesneleri) |
| Proje metinleri | `src/data/projects.json` (`{ tr, en }`) |
| Hakkımda, tagline, durum, konum, teknoloji kategori adları | `src/data/site.json` (`{ tr, en }`) |
| Dil yardımcıları (`l()`, `tx()`, `pick()`) | `src/i18n/utils.ts` |

Sayfa içeriği `src/templates/HomePage.astro` ve `ProjectPage.astro` şablonlarında durur; `src/pages/` ve `src/pages/en/` altındaki dosyalar bu şablonları çağıran ince sarmalayıcılardır. SEO tarafı otomatik: `<html lang>`, `hreflang` bağlantıları, `og:locale`, dil başına JSON-LD ve sitemap'te dil alternatifleri.

Üçüncü bir dil eklemek için: `Locale` tipine ve `ui` sözlüğüne dil kodunu ekle, `astro.config.mjs` içindeki `i18n.locales` listesini güncelle, `src/pages/<kod>/` klasörünü aç ve JSON içeriğine çevirileri ekle.

## Site bilgileri

`src/data/site.json`: isim, tagline, e-posta, konum, durum, hakkımda metni, teknoloji kategorileri, sosyal linkler. Boş alanlar gizlenir (e-posta ve sosyal link yoksa İletişim bölümü ve menü linki de kalkar).

## Yayına alma

Site hem kök dizinde (`https://alanadi.com/`) hem alt yolda (`https://kullanici.github.io/repo/`) çalışır. Alt yol için `BASE_PATH=/repo` ortam değişkeni verilir (GitHub Actions workflow'u bunu otomatik yapar); kök dizinde boş bırakılır. İç linkler ve görseller `withBase()` / `l()` yardımcılarından geçer, elle `/...` yazma.

### Hangisi uygun?

**Vercel (önerilen).** Statik Astro için sıfır ayar, her dal/PR için önizleme adresi, HTTPS ve özel alan adı panelden, `vercel.json` ile `_astro/` için uzun süreli önbellek ve temel güvenlik başlıkları. Kişisel proje için ücretsiz plan yeterli.

**GitHub Pages.** Ücretsiz, tek yerde (repo) çözülür; önizleme ortamı yok ve başlık/önbellek ayarı yapamazsın. Proje sitesi olarak alt yolda (`kullanici.github.io/repo/`), özel alan adıyla kökte çalışır.

Şu an alan adın yoksa da fark etmez: ikisi de ücretsiz alt alan adı verir (`proje.vercel.app`, `kullanici.github.io`). GitHub Pages'te adres `kullanici.github.io/repo/` olur; daha kısa adres için deponun adını `kullanici.github.io` yapabilir ya da özel alan adı bağlayabilirsin.

### Seçenek A: Vercel

1. Projeyi GitHub'a gönder:
   ```
   git init
   git add .
   git commit -m "İlk sürüm"
   git branch -M main
   git remote add origin https://github.com/KULLANICI/DEPO.git
   git push -u origin main
   ```
2. [vercel.com](https://vercel.com) → **Add New… → Project** → GitHub deposunu seç → **Import**. Framework "Astro" olarak algılanır, `vercel.json` ayarları devreye girer.
3. **Settings → Environment Variables**: `SITE_URL` = `https://alanadi.com` (Production). İlk deploy'dan önce ekle; sonradan eklersen **Redeploy** yap.
4. **Deploy**. Her `main` push'u otomatik yayına çıkar, diğer dallar önizleme alır.

`.github/workflows/deploy.yml` Vercel için gereksiz; silebilirsin.

### Seçenek B: GitHub Pages

1. Aynı `git push` adımlarını uygula (yukarıdaki 1. adım). Depo herkese açık olmalı (ücretsiz planda).
2. Repo → **Settings → Pages → Source: GitHub Actions**.
3. Repo → **Settings → Secrets and variables → Actions → Variables → New repository variable**: `SITE_URL` = `https://alanadi.com`. **Alan adın yoksa bu değişkeni hiç ekleme**: workflow `https://KULLANICI.github.io/DEPO/` adresini otomatik kullanır.
4. `main`'e push et. `.github/workflows/deploy.yml` build alıp yayınlar. İlerleme **Actions** sekmesinde.

### Özel alan adı bağlama

Alan adını bir kayıt firmasından (Namecheap, Cloudflare, GoDaddy…) aldıktan sonra:

**Vercel**
1. Project → **Settings → Domains → Add** → `alanadi.com` (www'yu da ekle; biri diğerine yönlenir).
2. Vercel'in gösterdiği DNS kayıtlarını alan adı panelinde gir. Tipik olarak: `@` için **A** → `76.76.21.21`, `www` için **CNAME** → `cname.vercel-dns.com`. Panelde yazan değer neyse onu kullan, o geçerlidir.
3. DNS yayılınca (dakikalar, bazen birkaç saat) HTTPS sertifikası otomatik gelir.

**GitHub Pages**
1. DNS: `@` için dört **A** kaydı → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. `www` için **CNAME** → `KULLANICI.github.io`.
2. Repo → **Settings → Pages → Custom domain** → `alanadi.com` → Save. (Actions ile yayında bu alan `CNAME` dosyası gerektirmez, ama `public/CNAME` içine alan adını yazmak da zarar vermez.)
3. Sertifika hazır olunca **Enforce HTTPS**'i işaretle.

**Her iki yolda da, alan adı bağlandıktan sonra:**
- `SITE_URL` değerini gerçek adresle güncelle ve yeniden deploy et. Sitemap, canonical, Open Graph ve JSON-LD buradan beslenir.
- Doğrula: `https://alanadi.com/sitemap-index.xml`, `https://alanadi.com/robots.txt`, ve bir proje sayfasının kaynağında `canonical` adresi.
- Paylaşım önizlemesini [opengraph.xyz](https://www.opengraph.xyz) gibi bir araçla dene.

## Yayın öncesi kontrol listesi

- [ ] `[İSİM]`, örnek e-posta ve sosyal linkler (`src/data/site.json`) gerçekleriyle değişti
- [ ] `src/data/projects.json` gerçek projelerle dolu, `src/assets/images/` altında gerçek görseller var
- [ ] `public/og-default.jpg` kendi görselinle değişti
- [ ] Hero başlığı ve ana sayfa/hakkımda metinleri yer tutucu değil
- [ ] `SITE_URL` tanımlı
- [ ] `npm run build` hatasız geçiyor

## Yapı

```
src/
  assets/images/      proje görselleri (optimize edilir)
  components/         Hero, ProjectList, About, Stack, Contact, Header, Footer, …
  data/               projects.json, site.json (tek kaynak)
  layouts/            BaseLayout.astro (font, meta, Lenis)
  i18n/               ui.ts (arayüz metinleri tr/en), utils.ts
  templates/          HomePage, ProjectPage (iki dilde ortak)
  pages/              index, projects/[slug], en/…, 404, styleguide, robots.txt
  scripts/            lenis.ts, parallax.ts, reveal.ts
  styles/             tokens.css, global.css
  types/ utils/       tipler ve yardımcılar
public/               favicon, og-default.jpg, video/
scripts/              make-placeholders.mjs
```
