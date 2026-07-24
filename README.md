# Nursel Anıl — Fonksiyonel Beslenme Website

Tek sayfalık (one-page), statik web sitesi. Kurulum gerekmez — build aracı yok.

## Kendi fotoğrafını eklemek

Portre fotoğrafları `assets/img/hero-portrait.jpg` olarak kullanılıyor (hero bölümü ve
"Hakkımda" bölümü aynı dosyayı paylaşıyor). Değiştirmek için aynı dosya adıyla üzerine
yazman yeterli — dikey/portre oranlı, yüz üstte belirgin şekilde ortalanmış bir kadraj en
iyi sonucu verir.

## Metinleri değiştirmek

Tüm metinler `index.html` içinde düz Türkçe olarak yazılı — marka adı, başlıklar,
paket isimleri ve hizmet metinleri kendi bilgilerinle değiştirilebilir.

## Renkleri değiştirmek

`css/style.css` dosyasının en üstünde `:root` içindeki değişkenler (`--sage`, `--olive`,
`--cream` vb.) tüm sitedeki renkleri kontrol eder.

## Randevu butonu

Şu an "Randevu Al" butonları `mailto:` adresine gidiyor. Calendly/Cal.com widget'ı,
form ya da WhatsApp bağlantısına geçmek istersen `index.html` içinde `id="bookingCta"`
olan butonu ve nav/hero'daki diğer "Randevu Al" linklerini güncellemek yeterli.

## Yayınlama

En kolay yol: `assets/`, `css/`, `js/`, `index.html` ve `.gitignore` dosyalarını
[Netlify Drop](https://app.netlify.com/drop) sayfasına sürükle-bırak. Ya da herhangi bir
statik hosting/FTP'ye bu dosyaları yükle.

**`resim/` klasörünü yayına dahil etme** — sitede hiçbir yerden kullanılmıyor, ~2 MB
gereksiz yük ekler (kişisel fotoğraf taslakları için `.gitignore`'a zaten eklendi).

## Yasal not (Almanya)

Footer'daki "Impressum" ve "Datenschutz" linkleri şu an placeholder — Almanya'da bu sayfalar
yasal zorunluluktur, gerçek içerikle (işletme bilgileri, KVKK/DSGVO metni) doldurulmalı.
