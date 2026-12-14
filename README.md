# 📚 Okuma Rafım — Kitap Takip Uygulaması

Okuduğun, okumakta olduğun ve okuyacağın kitapları tek bir rafta toplayan, **React** ve **Tailwind CSS** ile geliştirilmiş bir web uygulaması. Veriler tarayıcının **LocalStorage**'ında saklanır; sayfa yenilense de kaybolmaz.

> Web Geliştirme; JavaScript Eğitimi — Proje Ödevi

🔗 **Canlı Demo:** https://NETLIFY-ADRESINIZ.netlify.app

| Ana Sayfa | Kitap Düzenleme (Güncelleme) |
|---|---|
| ![Ana sayfa](docs/screenshots/ana-sayfa.png) | ![Düzenleme](docs/screenshots/duzenleme.png) |

## Özellikler (CRUD)

| İşlem | Nasıl yapılır? |
|---|---|
| **Ekle** | Soldaki formdan kitap adı, yazar, sayfa, durum, puan ve not girilip "Rafa Ekle" |
| **Listele** | Kitaplar kart halinde listelenir; durum sekmeleri ile filtrelenir, arama kutusuyla aranır |
| **Güncelle** | Karttaki "Düzenle" ile form güncelleme moduna geçer; durum ayrıca karttaki açılır menüden hızlıca değiştirilir |
| **Sil** | Karttaki "Sil" butonu (onay sorulur) |

Ek olarak üst bölümde toplam kitap, okunan kitap ve okunan sayfa istatistikleri gösterilir.

## Kullanılan Teknolojiler

- React 19 (Vite ile)
- Tailwind CSS 4
- LocalStorage (özel `useLocalStorage` hook'u)
- Netlify (yayın)

## Kurulum ve Çalıştırma

```bash
git clone https://github.com/seymasert/okuma-rafim.git
cd okuma-rafim
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

Üretim derlemesi için: `npm run build` (çıktı `dist/` klasörüne yazılır).

## Klasör Yapısı

```
src/
├── components/      # Tekrar kullanılabilir arayüz parçaları
│   ├── BookForm.jsx     # Ekleme + güncelleme formu
│   ├── BookCard.jsx     # Tek kitap kartı (düzenle / sil / durum)
│   ├── StatsBar.jsx     # İstatistik kutuları
│   └── StarRating.jsx   # Yıldızlı puanlama
├── pages/
│   └── HomePage.jsx     # Ana sayfa: state yönetimi ve CRUD fonksiyonları
├── interfaces/
│   └── book.js          # Kitap veri yapısı, durumlar, örnek veriler
├── hooks/
│   └── useLocalStorage.js
├── App.jsx
├── main.jsx
└── index.css            # Tailwind
```

## Netlify ile Yayına Alma

Proje kökündeki `netlify.toml` dosyası derleme ayarlarını içerir (`npm run build`, yayın klasörü `dist`). GitHub reposunu Netlify'a bağlamak yeterlidir.

---
Geliştiren: **Şeyma Sert**
