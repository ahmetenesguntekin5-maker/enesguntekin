import type {
  CertificateItem,
  EducationItem,
  ExperienceItem,
  HobbyItem,
  ProjectItem,
  RoadmapHorizon,
  SkillCategory,
} from '../types/portfolio';

export const portfolioData = {
  site: {
    brandName: 'Ahmet Enes Güntekin',
    domain: 'www.ahmetenesguntekin.com',
    copyrightYear: 2026,
    language: 'tr',
  },

  profile: {
    fullName: 'Ahmet Enes Güntekin',
    degreeTitle: 'Bilgisayar Programcılığı Mezunu',
    shortTagline: 'Junior Developer | AI Creator | Game Development Enthusiast',
    location: 'İstanbul, Türkiye',
    availability: 'Yeni kariyer fırsatlarına açık.',
    profilePhotoUrl: '/images/profile/profil.jpg',
    avatarPhotoUrl: '/images/avatar/avatar.jpg',
    heroGreeting: 'Merhaba, ben Ahmet Enes Güntekin.',
    typingRoles: [
      'Junior Developer',
      'AI Creator',
      'Game Development Enthusiast',
      'Web Developer',
      'Digital Media Enthusiast',
      'AI-Assisted Developer',
      'Technology Enthusiast',
    ],
    aboutParagraphs: [
      'Işık Üniversitesi Bilgisayar Programcılığı bölümünden 2026 yılında mezun oldum. Yazılım geliştirme, yapay zekâ teknolojileri, oyun geliştirme ve dijital medya alanlarına ilgi duyuyorum.',
      'Modern teknolojileri araştırmayı, yeni beceriler kazanmayı ve fikirlerimi işlevsel dijital projelere dönüştürmeyi seviyorum. Yapay zekâ destekli geliştirme araçlarından yararlanarak web siteleri, oyun prototipleri ve yenilikçi yazılım projeleri üzerinde çalışmalar gerçekleştiriyorum.',
      'Yazılım ve teknoloji alanındaki yeteneklerimi geliştirmeyi, profesyonel ekiplerle çalışmayı ve kullanıcı deneyimine değer katan projeler üretmeyi hedefliyorum.',
      'Öğrenmeye açık, çözüm odaklı, meraklı ve gelişime önem veren biriyim. Teknik becerilerimi yaratıcı düşünceyle birleştirerek geleceğin teknolojilerine katkı sağlamak istiyorum.',
    ],
  },

  summaryStats: [
    {
      id: 'experience',
      value: '2 Yıl',
      label: 'İş Deneyimi',
      detail: 'Gestfünter Hilal Makina',
      route: '/is-deneyimi' as const,
    },
    {
      id: 'education',
      value: '4',
      label: 'Eğitim Kurumu',
      detail: 'İlköğretimden Üniversiteye',
      route: '/okullar' as const,
    },
    {
      id: 'certificates',
      value: '2',
      label: 'Sertifika',
      detail: 'SDM & BTK Akademi',
      route: '/sertifikalar' as const,
    },
    {
      id: 'graduation',
      value: '2026',
      label: 'Üniversite Mezunu',
      detail: 'Işık Üniversitesi · Ön Lisans',
      route: '/okullar' as const,
    },
  ],

  contact: {
    pageTitle: 'Benimle İletişime Geç',
    pageDescription:
      'Yeni kariyer fırsatlarına, iş birliklerine, teknoloji projelerine ve yaratıcı fikirlere açığım. Benimle iletişime geçmek, projelerim hakkında bilgi almak veya profesyonel fırsatları değerlendirmek için aşağıdaki iletişim kanallarını kullanabilirsiniz.',
    fullName: 'Ahmet Enes Güntekin',
    location: 'İstanbul, Türkiye',
    email: 'ahmetenesguntekin5@gmail.com',
    // Telefon numarasını gizlemek isterseniz false yapabilirsiniz
    showPhoneNumber: true,
    phoneDisplay: '0552 563 1561',
    phoneHref: 'tel:+905525631561',
    whatsappDisplay: '0552 563 1561',
    whatsappUsername: 'enes_gntkn1903',
    whatsappUrl: 'https://wa.me/905525631561',
    instagramUsername: '@enes_gntkn1903',
    instagramUrl: 'https://www.instagram.com/enes_gntkn1903/?hl=en',
    githubUsername: 'ahmetenesguntekin5-maker',
    githubUrl: 'https://github.com/ahmetenesguntekin5-maker',
    // LinkedIn profil bağlantısı
    linkedinUrl: 'https://www.linkedin.com/in/ahmet-enes-g%C3%BCntekin-21a362295/' as string | null,
  },

  cv: {
    imageUrl: '/documents/cv.jpg',
    imageFileName: 'Ahmet_Enes_Guntekin_CV.jpg',
    // PDF formatındaki özgeçmişi public/documents/cv.pdf konumuna ekleyip aşağıyı '/documents/cv.pdf' yapabilirsiniz
    pdfUrl: null as string | null,
    pdfFileName: 'Ahmet_Enes_Guntekin_CV.pdf',
    lastUpdatedNote: 'Orijinal Özgeçmiş Görseli',
  },

  education: [
    {
      id: 'isik-universitesi',
      institution: 'Işık Üniversitesi — Bilgisayar Programcılığı',
      degree: 'Ön Lisans',
      statusNote: '2026 Mezunu',
      description: [
        'Işık Üniversitesi Bilgisayar Programcılığı bölümünde yazılım geliştirme, programlama dilleri, veri tabanı yönetimi, web teknolojileri ve bilgisayar sistemleri üzerine eğitim aldım.',
        'Üniversite eğitimim boyunca algoritmik düşünme, problem çözme ve yazılım geliştirme konularında temel bilgiler edindim. Bu bilgilerimi bireysel projeler ve yapay zekâ destekli geliştirme çalışmalarıyla ilerletmeye devam ediyorum.',
      ],
      schoolImage: null,
      diplomaImage: null,
      diplomaTitle: 'Işık Üniversitesi Bilgisayar Programcılığı Ön Lisans Diploması',
    },
    {
      id: 'ekrem-cevahir',
      institution: 'Ekrem Cevahir Anadolu İmam Hatip Lisesi',
      degree: 'Lise Eğitimi',
      description: [
        'Lise eğitimimi Ekrem Cevahir Anadolu İmam Hatip Lisesinde tamamladım. Bu süreçte teknolojiye ve bilgisayar alanına olan ilgimi geliştirerek üniversite eğitimime hazırlandım.',
      ],
      schoolImage: null,
      diplomaImage: null,
      diplomaTitle: 'Ekrem Cevahir Anadolu İmam Hatip Lisesi Diploması',
    },
    {
      id: 'hamidiye-ortaokul',
      institution: 'Hamidiye İmam Hatip Ortaokulu',
      degree: 'Ortaokul Eğitimi',
      description: [
        'Ortaokul eğitimimi Hamidiye İmam Hatip Ortaokulunda tamamladım. Akademik gelişimimin yanında bireysel sorumluluk ve düzenli çalışma alışkanlıklarımı geliştirdim.',
      ],
      schoolImage: null,
      diplomaImage: null,
      diplomaTitle: 'Hamidiye İmam Hatip Ortaokulu Belgesi',
    },
    {
      id: 'imece-ilkogretim',
      institution: 'İmece İlköğretim Okulu',
      degree: 'İlköğretim',
      description: [
        'İlköğretim eğitimimi İmece İlköğretim Okulunda tamamladım. Bu dönemde temel eğitim becerilerimi geliştirdim ve öğrenme hayatımın ilk adımlarını attım.',
      ],
      schoolImage: null,
      diplomaImage: null,
      diplomaTitle: 'İmece İlköğretim Okulu Belgesi',
    },
  ] as EducationItem[],

  certificates: [
    {
      id: 'sdm-ingilizce-a2',
      title: 'İngilizce A2 Sertifikası',
      issuer: 'SDM Dil Okulları',
      description:
        'İngilizce temel iletişim, okuma, yazma ve anlama becerilerimi geliştirmek amacıyla A2 seviyesinde eğitim aldım. İngilizce becerilerimi ilerleterek uluslararası kaynaklara ve kariyer fırsatlarına daha kolay erişmeyi hedefliyorum.',
      imageUrl: null,
      documentUrl: null,
      downloadFileName: 'SDM_Dil_Okullari_Ingilizce_A2_Sertifikasi.pdf',
    },
    {
      id: 'btk-javascript',
      title: 'BTK Akademi JavaScript Sertifikası',
      issuer: 'BTK Akademi',
      description:
        'JavaScript programlama dilinin temel yapıları, web geliştirme mantığı ve interaktif web uygulamaları oluşturma konularındaki bilgilerimi geliştirdim. Edindiğim bilgileri bireysel projelerimde kullanarak pratik deneyimimi artırmayı hedefliyorum.',
      imageUrl: null,
      documentUrl: null,
      downloadFileName: 'BTK_Akademi_JavaScript_Sertifikasi.pdf',
    },
  ] as CertificateItem[],

  experience: [
    {
      id: 'gestfunter-hilal-makina',
      company: 'Gestfünter Hilal Makina',
      role: 'Montaj Personeli',
      duration: '2 Yıl',
      status: 'Devam Ediyor',
      description: [
        'Endüstriyel vakumlu kaldırma makineleri üreten Gestfünter Hilal Makina bünyesinde montaj personeli olarak görev yapıyorum.',
        'Makine montajı, mekanik sistemler, endüstriyel ekipmanlar ve üretim süreçlerinde uygulamalı deneyim kazandım. Çalışma hayatım boyunca teknik problem çözme, ekip çalışması, sorumluluk alma ve üretim disiplini konularında kendimi geliştirdim.',
        'Mekanik ve teknolojik sistemlere olan ilgimi yazılım alanındaki bilgilerimle birleştirerek farklı disiplinlerde gelişmeyi hedefliyorum.',
      ],
      highlights: [
        'Endüstriyel makine montajı',
        'Mekanik sistemler',
        'Teknik problem çözme',
        'Elektrik ve elektronik sistemlerine aşinalık',
        'Üretim süreçleri',
        'Ekip çalışması',
        'İş disiplini',
        'Sorumluluk yönetimi',
      ],
      companyLogo: null,
      workplacePhotos: [],
    },
  ] as ExperienceItem[],

  skillCategories: [
    {
      id: 'web-software',
      title: 'Web ve Yazılım Geliştirme',
      subtitle: 'Temel programlama dilleri, web teknolojileri ve veri tabanı mantığı',
      iconName: 'code',
      items: [
        { name: 'HTML', level: 'Başlangıç Seviyesi' },
        { name: 'CSS', level: 'Başlangıç Seviyesi' },
        { name: 'JavaScript', level: 'Başlangıç Seviyesi' },
        { name: 'SQL', level: 'Başlangıç Seviyesi' },
        { name: 'C#', level: 'Başlangıç Seviyesi' },
        { name: 'Python', level: 'Başlangıç Seviyesi' },
        { name: 'Web sitesi geliştirme', level: 'Proje Deneyimi' },
        { name: 'Temel veri tabanı yönetimi', level: 'Başlangıç Seviyesi' },
        { name: 'React teknolojilerine ilgi', level: 'Gelişim Aşamasında' },
      ],
    },
    {
      id: 'ai-tech',
      title: 'Yapay Zekâ Teknolojileri',
      subtitle: 'Üretken yapay zekâ araçları, prompt mühendisliği ve AI destekli üretim',
      iconName: 'brain',
      items: [
        { name: 'ChatGPT', level: 'Proje Deneyimi' },
        { name: 'Claude', level: 'Proje Deneyimi' },
        { name: 'Gemini', level: 'Proje Deneyimi' },
        { name: 'Google AI Studio', level: 'Proje Deneyimi' },
        { name: 'OpenAI Codex', level: 'Gelişim Aşamasında' },
        { name: 'Claude Code', level: 'Gelişim Aşamasında' },
        { name: 'Prompt Engineering', level: 'Proje Deneyimi' },
        { name: 'AI-Assisted Development', level: 'Proje Deneyimi' },
        { name: 'Yapay zekâ ile prototip geliştirme', level: 'Proje Deneyimi' },
        { name: 'Yapay zekâ destekli içerik üretimi', level: 'Proje Deneyimi' },
        { name: 'Yapay zekâ otomasyonlarına ilgi', level: 'İlgi Alanı' },
      ],
    },
    {
      id: 'game-dev',
      title: 'Oyun Geliştirme',
      subtitle: '2D oyun mekanikleri, mobil odaklı prototipleme ve oyun motorları',
      iconName: 'gamepad',
      items: [
        { name: 'Oyun tasarımı', level: 'Proje Deneyimi' },
        { name: 'Oyun mekanikleri', level: 'Proje Deneyimi' },
        { name: 'Mobil oyun prototipleme', level: 'Proje Deneyimi' },
        { name: 'HTML5 oyun geliştirme', level: 'Proje Deneyimi' },
        { name: 'Kullanıcı deneyimi', level: 'Gelişim Aşamasında' },
        { name: 'Godot', level: 'Gelişim Aşamasında' },
        { name: 'GDevelop', level: 'Gelişim Aşamasında' },
        { name: 'Unity ile tanışıklık', level: 'Başlangıç Seviyesi' },
      ],
    },
    {
      id: 'digital-media',
      title: 'Dijital Medya ve Tasarım',
      subtitle: 'Görsel içerik üretimi, video düzenleme ve yaratıcı medya araçları',
      iconName: 'palette',
      items: [
        { name: 'Canva', level: 'Proje Deneyimi' },
        { name: 'CapCut', level: 'Proje Deneyimi' },
        { name: 'Adobe Photoshop Express', level: 'Başlangıç Seviyesi' },
        { name: 'Görsel içerik tasarımı', level: 'Gelişim Aşamasında' },
        { name: 'Video düzenleme', level: 'Gelişim Aşamasında' },
        { name: 'Yapay zekâ destekli görsel ve video üretimi', level: 'Proje Deneyimi' },
      ],
    },
    {
      id: 'technical-tools',
      title: 'Teknik Araçlar',
      subtitle: 'Geliştirme ortamları, sürüm kontrolü, CAD ve temel elektronik araçları',
      iconName: 'wrench',
      items: [
        { name: 'Git', level: 'Başlangıç Seviyesi' },
        { name: 'GitHub', level: 'Proje Deneyimi' },
        { name: 'Visual Studio', level: 'Başlangıç Seviyesi' },
        { name: 'Visual Studio Code', level: 'Proje Deneyimi' },
        { name: 'WordPress', level: 'Başlangıç Seviyesi' },
        { name: 'AutoCAD', level: 'Başlangıç Seviyesi' },
        { name: 'SolidWorks', level: 'Başlangıç Seviyesi' },
        { name: 'Arduino', level: 'Başlangıç Seviyesi' },
        { name: 'Temel elektronik ve otomasyon', level: 'Proje Deneyimi' },
      ],
    },
    {
      id: 'soft-skills',
      title: 'Kişisel Beceriler',
      subtitle: 'Saha ve proje çalışmalarında kazanılan çalışma disiplini ve yaklaşım',
      iconName: 'users',
      items: [
        { name: 'Problem çözme', level: 'Proje Deneyimi' },
        { name: 'Analitik düşünme', level: 'Gelişim Aşamasında' },
        { name: 'Ekip çalışması', level: 'Proje Deneyimi' },
        { name: 'Yaratıcı düşünme', level: 'Proje Deneyimi' },
        { name: 'Öğrenmeye açıklık', level: 'Proje Deneyimi' },
        { name: 'Sorumluluk alma', level: 'Proje Deneyimi' },
        { name: 'Araştırma ve geliştirme', level: 'Gelişim Aşamasında' },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'block-party',
      title: 'Block Party',
      subtitle: 'Color Collapse: Neon Party',
      category: 'Oyun Geliştirme',
      status: 'Oynanabilir Prototip',
      published: true,
      featured: true,
      description: [
        'Yapay zekâ destekli geliştirme araçlarından yararlanarak mobil odaklı, renkli ve eğlenceli bir arcade oyun projesi geliştirdim.',
        'Projede oyun mekaniklerinin oluşturulması, arayüz tasarımı, mobil kontroller, skor sistemleri ve kullanıcı deneyimi üzerine çalışmalar gerçekleştirdim.',
        'Color Collapse: Neon Party demosu tek bir HTML dosyasında çalışacak şekilde tasarlanmıştır; internet bağlantısı veya harici varlık gerektirmeden tüm grafikler Canvas API ile çizilir ve tüm sesler Web Audio API ile üretilir.',
        'Bu proje sayesinde fikirlerin oynanabilir prototiplere dönüştürülmesi, oyun mantığının oluşturulması ve yapay zekâ destekli yazılım geliştirme süreçleri konusunda pratik deneyim kazandım.',
      ],
      technologies: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Canvas API',
        'Web Audio API',
        'Pointer Events (Dokunmatik Joystick)',
        'LocalStorage',
        'AI-Assisted Development',
      ],
      highlights: [
        'Mobil öncelikli 2D sonsuz ilerlemeli arcade oyun',
        'Neon grafikler ve 14 renkli dinamik palet',
        'Pointer Events tabanlı dokunmatik analog joystick',
        '13 farklı pist üretim deseni ve renk tabanlı oyun mekanikleri',
        '5 farklı kişilik profiline sahip botlar ve hologram yeniden doğuş',
        'Skor, bonuslar (HIZLI KARAR, TEMİZ TUR, MERKEZDE) ve güçlendirme sistemi (HIZ, ATILMA, IŞINLAN, ZAMAN)',
        'Harici dosya gerektirmeyen Canvas API grafikleri ve Web Audio API ses sentezi',
        'Erişilebilirlik seçenekleri (Renk körlüğü desen modu, yüksek kontrast, azaltılmış hareket, titreşim)',
      ],
      imageUrl: null,
      demoUrl: '/projects/color-collapse-neon-party.html',
      zipUrl: '/projects/block-party.zip',
      zipFileName: 'block-party.zip',
      sourceLayers: [
        {
          file: '01-frontend-yapi-ve-ui-css.html',
          layer: 'Frontend / UI / UX',
          summary:
            'HUD, joystick, güçlendirme butonları, menü, öğretici, ayarlar, duraklatma, Game Over, yön uyarısı ekranları ve neon CSS katmanı.',
        },
        {
          file: '02-ayarlar-veri-ve-servis-katmani.js',
          layer: 'Yerel Veri & Servisler',
          summary:
            'CONFIG ayar nesnesi, 14 renkli palet, StorageService (localStorage + bellek içi yedek), Web Audio API AudioManager, HapticManager, ParticleSystem.',
        },
        {
          file: '03-grafik-pist-desenleri-karolar.js',
          layer: 'Grafik / Oyun Dünyası',
          summary:
            '13 pist üretim deseni, renk körlüğü desen çizimleri, güçlendirme simgeleri (Canvas + SVG) ve TileGrid karo modeli.',
        },
        {
          file: '04-oyuncu-botlar-mobil-kontrol.js',
          layer: 'Oyun Dünyası / Girdi',
          summary:
            'Player fiziği, atılma/ışınlanma, 5 kişilik profiline sahip BotManager, PowerUpManager ve Pointer Events tabanlı MobileInputManager joystick.',
        },
        {
          file: '05-ui-katmani.js',
          layer: 'Sunum Katmanı',
          summary:
            'bindTap dokunmatik buton yardımcısı, UIManager HUD güncellemeleri, hedef renk geri sayım halkası ve envanter yuvaları.',
        },
        {
          file: '06-oyun-motoru-durum-makinesi.js',
          layer: 'Oyun Motoru',
          summary:
            'Game durum makinesi (changeState), duraklatma/devam, devicePixelRatio canvas ölçekleme, yön uyarısı ve ekran sarsıntısı.',
        },
        {
          file: '07-oyun-mantigi-tur-ve-skor.js',
          layer: 'Oyun Mantığı',
          summary:
            'Pist üretimi ve doğrulama, hedef renk seçimi, tur akışı, skor bonusları, rekor efekti ve güçlendirme kullanımı.',
        },
        {
          file: '08-ana-dongu-render-grafik.js',
          layer: 'Render / Ana Döngü',
          summary:
            'Tek requestAnimationFrame döngüsü, delta time sınırlama, arka plan neon bulut/yıldız/grid çizimi ve dünya render sırası.',
        },
      ],
    },
    {
      id: 'web-calismalari',
      title: 'Web Sitesi Geliştirme Çalışmaları',
      subtitle: 'Bireysel Web Arayüz ve Prototip Çalışmaları',
      category: 'Web Development',
      status: 'Geliştirme Aşamasında · Henüz Yayınlanmadı',
      published: false,
      featured: false,
      description: [
        'Modern ve kullanıcı dostu web siteleri geliştirmek amacıyla çeşitli bireysel çalışmalar gerçekleştiriyorum.',
        'Bu projelerde responsive tasarım, modern kullanıcı arayüzleri, yapay zekâ entegrasyonları ve kullanıcı deneyimi üzerine odaklanıyorum.',
        'Yapay zekâ destekli geliştirme araçlarıyla fikirlerimi dijital prototiplere dönüştürüyor ve web teknolojileri alanındaki bilgilerimi ilerletiyorum.',
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Tasarım', 'UI/UX', 'AI-Assisted Development'],
      highlights: [
        'Farklı ekran boyutlarına uyumlu responsive arayüz çalışmaları',
        'Modern komponent mimarisi ve temiz kod pratikleri',
        'Yeni projeler eklendikçe genişletilebilir portföy yapısı',
      ],
      imageUrl: null,
    },
  ] as ProjectItem[],

  futurePlans: [
    {
      id: 'kisa-vade',
      title: 'Kısa Vadeli Hedeflerim',
      subtitle: 'Temel teknik becerileri pekiştirme ve ilk profesyonel adımlar',
      horizonLabel: 'Yakın Dönem',
      goals: [
        'HTML, CSS ve JavaScript bilgilerimi geliştirmek.',
        'GitHub portföyümü güçlendirmek.',
        'Yeni web sitesi, mobil uygulama ve oyun projeleri geliştirmek.',
        'Yapay zekâ destekli yazılım geliştirme becerilerimi ilerletmek.',
        'Teknoloji sektöründe profesyonel iş deneyimi kazanmak.',
        'İngilizce seviyemi geliştirmek.',
      ],
    },
    {
      id: 'orta-vade',
      title: 'Orta Vadeli Hedeflerim',
      subtitle: 'Sektörel deneyim, otomasyon sistemleri ve uluslararası hazırlık',
      horizonLabel: 'Orta Dönem',
      goals: [
        'Yazılım geliştirme ve yapay zekâ alanlarında profesyonel deneyim kazanmak.',
        'Mobil uygulama ve oyun geliştirme alanlarında kendimi ilerletmek.',
        'Yapay zekâ tabanlı otomasyon sistemleri oluşturmak.',
        'Dijital medya ve yaratıcı içerik üretimi alanlarında deneyim kazanmak.',
        'İngilizce ve Almanca dil becerilerimi geliştirmek.',
        'Uluslararası teknoloji projelerinde görev almak.',
      ],
    },
    {
      id: 'uzun-vade',
      title: 'Uzun Vadeli Hedeflerim',
      subtitle: 'Özgün dijital ürünler ve sürdürülebilir teknoloji kariyeri',
      horizonLabel: 'Uzun Dönem',
      goals: [
        'Teknoloji ve yapay zekâ alanlarında uzmanlaşmak.',
        'Kendi özgün yazılım ürünlerimi geliştirmek.',
        'İnsanların günlük hayatını kolaylaştıran yenilikçi yapay zekâ çözümleri üretmek.',
        'Uluslararası teknoloji şirketlerinde görev alabilecek yetkinliğe ulaşmak.',
        'Eğitim, eğlence ve dijital teknolojiler alanlarında yenilikçi projeler oluşturmak.',
        'Teknoloji alanında güçlü ve sürdürülebilir bir kariyer inşa etmek.',
      ],
    },
  ] as RoadmapHorizon[],

  hobbies: [
    {
      id: 'yazilim-teknoloji',
      title: 'Yazılım ve Teknoloji',
      description:
        'Yeni teknolojileri araştırmayı, yazılım araçlarını keşfetmeyi ve bireysel dijital projeler geliştirmeyi seviyorum.',
      iconName: 'cpu',
      accentClass: 'from-blue-500/15 to-cyan-500/10 text-blue-600 dark:text-blue-400',
    },
    {
      id: 'yapay-zeka',
      title: 'Yapay Zekâ',
      description:
        'Yapay zekâ modellerini, üretken yapay zekâ araçlarını ve bu teknolojilerin günlük hayatta kullanılabileceği alanları araştırmaktan keyif alıyorum.',
      iconName: 'sparkles',
      accentClass: 'from-violet-500/15 to-fuchsia-500/10 text-violet-600 dark:text-violet-400',
    },
    {
      id: 'oyun-gelistirme',
      title: 'Oyun Geliştirme',
      description:
        'Oyun mekaniklerini, kullanıcı deneyimini ve dijital oyun dünyalarını keşfetmeyi seviyorum. Kendi oyun fikirlerimi oynanabilir projelere dönüştürmek ilgimi çekiyor.',
      iconName: 'gamepad',
      accentClass: 'from-emerald-500/15 to-teal-500/10 text-emerald-600 dark:text-emerald-400',
    },
    {
      id: 'muzik-gitar',
      title: 'Müzik ve Gitar',
      description:
        'Gitar çalmayı öğreniyorum. Müzikle ilgilenerek yeni beceriler kazanmayı ve kendimi yaratıcı alanlarda geliştirmeyi hedefliyorum.',
      iconName: 'music',
      accentClass: 'from-amber-500/15 to-orange-500/10 text-amber-600 dark:text-amber-400',
    },
    {
      id: 'seyahat-kulturler',
      title: 'Seyahat ve Yeni Kültürler',
      description:
        'Farklı ülkeleri, şehirleri ve kültürleri keşfetmeyi seviyorum. Yeni yerler görmek ve farklı yaşam biçimlerini tanımak kişisel gelişimime katkı sağlıyor.',
      iconName: 'globe',
      accentClass: 'from-sky-500/15 to-indigo-500/10 text-sky-600 dark:text-sky-400',
    },
    {
      id: 'yabanci-dil',
      title: 'Yabancı Dil Öğrenmek',
      description:
        'İngilizce ve Almanca öğrenmeye ilgi duyuyorum. Yeni diller öğrenerek farklı kültürlerle iletişim kurmayı ve uluslararası kariyer fırsatlarına hazırlanmayı hedefliyorum.',
      iconName: 'languages',
      accentClass: 'from-rose-500/15 to-pink-500/10 text-rose-600 dark:text-rose-400',
    },
    {
      id: 'dijital-icerik',
      title: 'Dijital İçerik Üretimi',
      description:
        'Video düzenleme, dijital tasarım, animasyon ve yapay zekâ destekli yaratıcı içerik üretimiyle ilgileniyorum.',
      iconName: 'video',
      accentClass: 'from-indigo-500/15 to-purple-500/10 text-indigo-600 dark:text-indigo-400',
    },
  ] as HobbyItem[],
};
