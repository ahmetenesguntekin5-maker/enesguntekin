# Ahmet Enes Güntekin — Kişisel Portföy & Dijital Özgeçmiş

Modern, responsive, açık/koyu tema destekli ve merkezi veri yapısına sahip kişisel portföy web sitesi.

- **Alan Adı Hedefi:** `www.ahmetenesguntekin.com`
- **Teknolojiler:** React 19, TypeScript, Tailwind CSS v4, Motion, Lucide Icons, Vite

---

## 📁 Klasör Yapısı

```text
├── public/
│   ├── images/
│   │   ├── profile/          → Gerçek profil fotoğrafı (profil.jpg)
│   │   ├── avatar/           → 3D avatar görseli (avatar.jpg)
│   │   ├── education/        → Okul fotoğrafları ve diploma görselleri
│   │   ├── certificates/     → Sertifika görselleri ve belgeler
│   │   └── projects/         → Proje ekran görüntüleri
│   ├── documents/            → Orijinal CV görseli (cv.jpg) ve ileride eklenecek cv.pdf
│   ├── projects/             → Block Party oyunu (block-party.zip ve oynanabilir HTML)
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── components/           → Header, ProfileSidebar, ThemeToggle, Footer, SkillsSection, LightboxModal
    ├── pages/                → HomePage, EducationPage, CertificatesPage, ExperiencePage, ProjectsPage, CvPage, FuturePlansPage, HobbiesPage, ContactPage, NotFoundPage
    ├── hooks/                → useTheme (LocalStorage), useRouter (History API)
    ├── data/portfolio.ts     → Tüm kişisel içerik, linkler, projeler ve beceriler (TEK MERKEZİ DOSYA)
    └── types/portfolio.ts    → TypeScript veri şemaları
```

---

## 🚀 Projeyi Yerelde Çalıştırma

1. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
2. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```
3. Üretim derlemesi (build) almak için:
   ```bash
   npm run build
   ```

---

## 📦 Eksik Dosyaların ve Sonradan Eklenecek İçeriklerin Yüklenmesi

Sitede herhangi bir sahte veri veya bozuk bağlantı oluşturmamak için henüz yüklenmemiş dosyalar hazır yuvalar olarak bırakılmıştır.

### 1. Block Party (Color Collapse: Neon Party) Oyunu ve ZIP Arşivi
Oyun dosyalarını doğrudan site içinde çalıştırmak ve indirilebilir hâle getirmek için:
- Oynanabilir tek dosya HTML oyununu (`OYUN-DEMO/color-collapse-neon-party.html`) şu konuma kopyalayın:
  `public/projects/color-collapse-neon-party.html`
- Kaynak kod ve demo ZIP arşivini (`color-collapse-neon-party(3).zip`) şu adla kopyalayın:
  `public/projects/block-party.zip`

> Bu iki dosya `public/projects/` klasörüne yerleştirildiği anda web sitesi dosyaları otomatik olarak algılar; **"Oyunu Oyna"** ve **"ZIP Dosyasını İndir"** butonları doğrudan canlı demo penceresini ve ZIP indirmesini başlatır.

### 2. LinkedIn Profil Bağlantısı
`src/data/portfolio.ts` dosyasını açıp `contact.linkedinUrl` alanını güncelleyin:
```ts
linkedinUrl: 'https://www.linkedin.com/in/kullanici-adiniz',
```

### 3. PDF Özgeçmiş (CV) Ekleme
PDF özgeçmişinizi `public/documents/cv.pdf` konumuna kopyalayın ve `src/data/portfolio.ts` içinde `cv.pdfUrl` değerini güncelleyin:
```ts
pdfUrl: '/documents/cv.pdf',
```

### 4. Okul, Diploma, Sertifika ve İş Yeri Görselleri
1. Görselleri `public/images/education/`, `public/images/certificates/` veya `public/images/projects/` klasörlerine ekleyin.
2. `src/data/portfolio.ts` dosyasındaki ilgili öğenin `imageUrl` veya `diplomaImage` alanına `/images/.../dosya-adi.jpg` yolunu yazın.

---

## 🌐 www.ahmetenesguntekin.com Alan Adına Yayınlama

1. `npm run build` komutunu çalıştırın; tüm statik site `dist/` klasöründe oluşturulacaktır.
2. **Vercel, Netlify veya Cloudflare Pages** kullanıyorsanız:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - SPA yönlendirmesi için tüm rotaların `index.html` dosyasına yönlendirildiğinden emin olun (`/* -> /index.html`).
3. DNS panelinizden `www.ahmetenesguntekin.com` alan adını barındırma sağlayıcınıza yönlendirin.
