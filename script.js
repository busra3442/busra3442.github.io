const PROJECTS = [
  {
    id: "rentgo",
    category: "web",
    badgeTr: "Full-Stack",
    badgeEn: "Full-Stack",
    date: "2026",
    titleTr: "RentGo — Full-Stack Araç Kiralama Platformu",
    titleEn: "RentGo — Full-Stack Car Rental Platform",
    summaryTr: "Müşteri, personel, firma sahibi ve yönetici rolleriyle; tarih çakışmalarını engelleyen akıllı müsaitlik kontrolü, kademeli dinamik fiyatlandırma motoru ve rol bazlı yetkilendirme (RBAC) sunan uçtan uca araç kiralama uygulaması.",
    summaryEn: "End-to-end car rental platform featuring customer, staff, company owner, and admin roles with conflict-free availability checks, tiered dynamic pricing, and role-based access control (RBAC).",
    metricTr: "React 18 • Tailwind CSS • Django REST Framework • JWT",
    metricEn: "React 18 • Tailwind CSS • Django REST Framework • JWT",
    problemTr: "Bireysel müşteriler ve araç kiralama firmaları arasındaki rezervasyon süreçlerinde tarih çakışmalarını önlemek, kademeli fiyatlandırma kurallarını otomatize etmek ve çok rollü operasyonel akışları tek merkezden yönetmek.",
    problemEn: "Preventing date overlaps in car rental workflows between individual customers and rental agencies while automating tiered pricing rules and multi-role operations.",
    archTr: "Backend tarafında Python ve Django REST Framework ile JWT kimlik doğrulamalı, rol bazlı yetkilendirmeye (RBAC) sahip modüler API mimarisi; frontend tarafında ise React 18 ve Tailwind CSS ile dinamik yönetim ve rezervasyon arayüzleri geliştirildi.",
    archEn: "Engineered a modular RESTful backend using Python, Django REST Framework, and JWT-based RBAC, paired with a responsive React 18 and Tailwind CSS frontend.",
    outcomeTr: "Müşteri, personel, firma sahibi ve yönetici panelleriyle uçtan uca çalışan full-stack platform olarak geliştirilip GitHub'da açık kaynak yayınlandı.",
    outcomeEn: "Delivered and published on GitHub as an end-to-end full-stack platform with dedicated customer, staff, owner, and admin portals.",
    tags: ["React", "Tailwind CSS", "Django REST Framework", "Python", "JWT"],
    github: "https://github.com/busra3442/RentGo-Arac-Kiralama-Sistemi"
  },
  {
    id: "smart-exam-platform",
    category: "web",
    badgeTr: "Full-Stack & AI",
    badgeEn: "Full-Stack & AI",
    date: "2026",
    titleTr: "Akıllı Sınav & Akademik Performans Analiz Platformu",
    titleEn: "Smart Exam & Academic Performance Analytics Platform",
    summaryTr: "SM-2 aralıklı tekrar algoritması, Strategy Pattern tabanlı dinamik puanlama ve Redis önbellekli performans analitiği sunan full-stack akademik takip ve sınav analizi platformu.",
    summaryEn: "Full-stack academic tracking and exam analytics platform powered by the SM-2 spaced repetition algorithm, Strategy Pattern dynamic scoring, and Redis-cached analytics.",
    metricTr: "FastAPI • PostgreSQL • Redis • Next.js • Docker",
    metricEn: "FastAPI • PostgreSQL • Redis • Next.js • Docker",
    problemTr: "Öğrencilerin sınav performanslarını ve konu bazlı eksiklerini statik not takibi yerine bilişsel tekrar algoritmaları ve anlık veri analitiğiyle optimize etme ihtiyacı.",
    problemEn: "Optimizing student exam readiness and topic mastery through spaced repetition algorithms and real-time analytics rather than static grade tracking.",
    archTr: "FastAPI ve PostgreSQL üzerinde Strategy Pattern ile genişletilebilir puanlama motoru ve SM-2 tekrar planlayıcısı kurgulandı; sık erişilen analitik sorgular Redis ile önbelleklendi ve Next.js (TypeScript) arayüzüyle Dockerize edildi.",
    archEn: "Built a FastAPI and PostgreSQL backend implementing a Strategy Pattern scoring engine and SM-2 scheduler, accelerated with Redis caching and a containerized Next.js (TypeScript) dashboard.",
    outcomeTr: "Yüksek performanslı önbellekleme, temiz tasarım desenleri ve konteyner tabanlı dağıtım yapısıyla uçtan uca geliştirilerek GitHub üzerinde yayınlandı.",
    outcomeEn: "Published on GitHub featuring low-latency caching, clean design patterns, and containerized full-stack deployment.",
    tags: ["FastAPI", "PostgreSQL", "Redis", "Next.js", "TypeScript", "Docker"],
    github: "https://github.com/busra3442/smart-postgraduation-exam-and-review-platform"
  },
  {
    id: "app-tracker",
    category: "web",
    badgeTr: "Full-Stack",
    badgeEn: "Full-Stack",
    date: "2026",
    titleTr: "Başvuru Takipçisi & Kurumsal Yönetim Sistemleri",
    titleEn: "Application Tracker & Enterprise Management Systems",
    summaryTr: "İş ve staj başvurularını durum bazlı yöneten modern web uygulaması ile C# / ASP.NET Core tabanlı rezervasyon ve veritabanı sistemleri.",
    summaryEn: "Modern web platform for tracking job/internship applications alongside C# / ASP.NET Core reservation and relational database systems.",
    metricTr: "Next.js 16 • Node.js / Express 5 • ASP.NET Core MVC",
    metricEn: "Next.js 16 • Node.js / Express 5 • ASP.NET Core MVC",
    problemTr: "Dağınık süreçleri merkezi, güvenli ve hızlı sorgulanabilir ilişkisel veritabanı mimarileriyle tek panelden yönetmek.",
    problemEn: "Centralizing fragmented workflows into secure, fast-querying relational database architectures accessible from a unified interface.",
    archTr: "RESTful API katmanları, JWT kimlik doğrulama, SQLite/MySQL ilişkisel şemaları ve duyarlı (responsive) arayüz bileşenleri geliştirildi.",
    archEn: "Engineered RESTful API layers, JWT authentication, SQLite/MySQL relational schemas, and responsive frontend interfaces.",
    outcomeTr: "Temiz dokümantasyon ve modüler klasör yapısıyla GitHub üzerinde açık kaynak olarak yayınlandı.",
    outcomeEn: "Published as open-source repositories on GitHub with clean documentation and modular architecture.",
    tags: ["Next.js", "Node.js", "ASP.NET Core", "SQLite", "JWT"],
    github: "https://github.com/busra3442/Basvuru_Takipcisi"
  },
  {
    id: "hotel-reservation",
    category: "web",
    badgeTr: "Full-Stack & Kurumsal Otomasyon",
    badgeEn: "Full-Stack & Enterprise Automation",
    date: "2025",
    titleTr: "Otel Rezervasyon ve Yönetim Sistemi",
    titleEn: "Hotel Reservation & Management System",
    summaryTr: "ASP.NET Core 8.0 MVC ve Entity Framework Core kullanılarak geliştirilen; oda kapasite takibi, müşteri kayıtları, rezervasyon yaşam döngüsü ve faturalandırmayı yöneten uçtan uca otomasyon uygulaması.",
    summaryEn: "End-to-end enterprise automation built with ASP.NET Core 8.0 MVC and Entity Framework Core managing room availability, guest records, reservation lifecycles, and billing.",
    metricTr: "ASP.NET Core 8.0 MVC • EF Core 9 • Cookie Auth & SQLite",
    metricEn: "ASP.NET Core 8.0 MVC • EF Core 9 • Cookie Auth & SQLite",
    problemTr: "Konaklama işletmelerinde oda müsaitlik durumları, müşteri kayıtları, rezervasyon güncellemeleri ve ek hizmet faturalandırma süreçlerinin dağınık ve hataya açık manuel yöntemler yerine rol tabanlı güvenli tek bir sistemden yönetilmesi.",
    problemEn: "Replacing fragmented manual hospitality workflows with a secure, role-based system to manage room availability, guest records, reservation updates, and itemized billing.",
    archTr: "ASP.NET Core 8.0 MVC katmanlı mimarisi üzerinde Entity Framework Core 9 (Code-First) ve SQLite ile Musteri, Oda, Rezervasyonlar ve Fatura/FaturaDetay ilişkisel varlıkları kurgulandı; Cookie Authentication ve Session ile Admin/Personel erişim kontrolü sağlandı.",
    archEn: "Engineered on ASP.NET Core 8.0 MVC using Entity Framework Core 9 (Code-First) and SQLite across relational entities (Customer, Room, Reservations, Invoice/Details), secured via Cookie Authentication and Session state.",
    outcomeTr: "Anlık Dolu/Müsait oda filtreleme, rezervasyon yaşam döngüsü yönetimi, kalem bazlı fatura hesaplama ve temiz ViewModel yapısıyla çalışan kurumsal web uygulaması geliştirilip GitHub'da yayınlandı.",
    outcomeEn: "Delivered and published an enterprise web application featuring live room status filtering, reservation lifecycle management, itemized billing calculation, and clean ViewModel separation.",
    tags: ["C#", "ASP.NET Core 8.0", "EF Core 9", "SQLite", "MVC", "Bootstrap 5"],
    github: "https://github.com/busra3442/Otel_Rezervasyon_Yonetim_Sistemi"
  },
  {
    id: "retail-cv",
    category: "ai",
    badgeTr: "Bilgisayarlı Görü",
    badgeEn: "Computer Vision",
    date: "2026",
    titleTr: "Gerçek Zamanlı Müşteri Giriş-Çıkış & Yoğunluk Analizi",
    titleEn: "Real-Time Customer Entry-Exit & Crowd Density Analytics",
    summaryTr: "Perakende mağazalarında kamera akışı üzerinden gerçek zamanlı kişi tespiti, yön takibi ve bölgesel yoğunluk analizi yapan görüntü işleme sistemi.",
    summaryEn: "Computer vision pipeline performing real-time person detection, directional tracking, and regional crowd density analytics on retail video streams.",
    metricTr: "YOLOv8 + OpenCV • Gerçek Zamanlı Çizgi Geçiş Takibi",
    metricEn: "YOLOv8 + OpenCV • Real-Time Line-Crossing Tracking",
    problemTr: "Fiziksel mağazalarda müşteri trafiğini ve yoğun saatleri manuel gözlem yerine otomatik, düşük maliyetli kamera analitiğiyle ölçme ihtiyacı.",
    problemEn: "Need to measure customer traffic and peak hours in physical retail spaces automatically via camera analytics rather than manual observation.",
    archTr: "Python, OpenCV ve Ultralytics YOLOv8 kullanılarak sanal giriş-çıkış çizgileri tanımlandı; nesne merkez koordinatlarının yön vektörleriyle sayım ve yoğunluk ısı haritası üretildi.",
    archEn: "Built with Python, OpenCV, and Ultralytics YOLOv8 using virtual tripwires; directional vector tracking of bounding-box centroids drives entry/exit counts and density metrics.",
    outcomeTr: "Dijimo Teknoloji A.Ş. Ar-Ge stajı kapsamında uçtan uca geliştirilerek çalışan prototip olarak teslim edildi.",
    outcomeEn: "Delivered end-to-end as a working prototype during the R&D internship at Dijimo Teknoloji A.Ş.",
    tags: ["Python", "YOLOv8", "OpenCV", "Computer Vision"],
    github: "https://github.com/busra3442"
  },
  {
    id: "lunar-rover",
    category: "algo",
    badgeTr: "Hackathon 1.'lik",
    badgeEn: "1st Place Winner",
    date: "2026",
    titleTr: "Otonom Ay Keşif Aracı Rota Optimizasyonu",
    titleEn: "Autonomous Lunar Rover Route Optimization",
    summaryTr: "Ay yüzeyi topografya ve eğim haritalarını analiz ederek keşif aracı için en güvenli ve enerji verimli rotayı hesaplayan yol planlama sistemi.",
    summaryEn: "Path-planning system analyzing lunar surface topography and slope maps to compute the safest and most energy-efficient rover trajectories.",
    metricTr: "TUA Astro-Hackathon 1.'lik (17 Takım Arasında)",
    metricEn: "1st Place at TUA Astro-Hackathon (Out of 17 Teams)",
    problemTr: "Kraterler, dik eğimler ve engebeli yüzeyler içeren ay arazisinde otonom keşif aracının devrilme ve enerji tükenmesi riskini en aza indirmek.",
    problemEn: "Minimizing rollover and energy depletion risks for an autonomous lunar rover navigating craters, steep slopes, and rough terrain.",
    archTr: "Kaggle ay topografya veri setleri işlenerek yükseklik ve eğim maliyet matrisleri oluşturuldu; A*, Hybrid A* ve Ultimate A* algoritmaları karşılaştırmalı olarak uygulandı.",
    archEn: "Processed Kaggle lunar topography datasets into elevation and slope cost matrices; implemented and benchmarked A*, Hybrid A*, and Ultimate A* algorithms.",
    outcomeTr: "STARDEVS takım kaptanı olarak geliştirilen proje, Sivas Cumhuriyet Üniversitesi Teknokent'te düzenlenen TUA Astro-Hackathon'da birincilik ödülü kazandı.",
    outcomeEn: "Developed as captain of team STARDEVS, winning 1st place at the TUA Astro-Hackathon held at Sivas Cumhuriyet University Teknokent.",
    tags: ["Python", "A* / Hybrid A*", "Topography Data", "Optimization"],
    github: "https://github.com/busra3442"
  },
  {
    id: "dl-benchmark",
    category: "ai",
    badgeTr: "Derin Öğrenme",
    badgeEn: "Deep Learning",
    date: "2026",
    titleTr: "Atık Görüntü Sınıflandırmasında Sınıf Dengesizliği ve Yinelenen Görüntü Etkisi",
    titleEn: "Impact of Class Imbalance and Duplicate Images in Waste Classification",
    summaryTr: "19.762 görüntülük 10 sınıflı atık veri setinde sınıf ağırlıklı kayıp fonksiyonu (WCE) ve MD5 tabanlı veri temizliğinin MLP ile klasik makine öğrenmesi modellerine etkisinin analizi.",
    summaryEn: "Analyzing the impact of class-weighted cross-entropy (WCE) and MD5-based duplicate removal on MLP and classical ML models across a 19,762-image, 10-class waste dataset.",
    metricTr: "MLP (CE vs. WCE) • kNN • Naive Bayes • SVM • Macro-F1",
    metricEn: "MLP (CE vs. WCE) • kNN • Naive Bayes • SVM • Macro-F1",
    problemTr: "Açık kaynaklı atık veri setlerindeki sınıf dengesizliğinin (özellikle Trash ve Battery gibi azınlık sınıflarında) ve yinelenen görüntülerden kaynaklanan veri sızıntısının model başarımı ve Macro-F1 dengesi üzerindeki etkisini ayrıştırmak.",
    problemEn: "Isolating the effects of class imbalance (especially in minority classes like Trash and Battery) and data leakage from duplicate images on model generalization and Macro-F1 balance.",
    archTr: "19.762 görüntü (64×64 RGB) MD5 özetiyle temizlenmiş ve temizlenmemiş iki deney kolunda incelendi. 2 gizli katmanlı (512-256) MLP modeli standart (CE) ve sınıf ağırlıklı çapraz entropi (WCE) ile eğitilerek PCA indirgenmiş özellikler üzerindeki kNN, Naive Bayes ve SVM ile kıyaslandı.",
    archEn: "Evaluated 19,762 images (64×64 RGB) across raw and MD5-deduplicated branches. A 2-hidden-layer MLP (512-256) trained with standard CE and class-weighted WCE was benchmarked against PCA-reduced kNN, Naive Bayes, and SVM.",
    outcomeTr: "Üç farklı rastgelelik tohumu (42, 43, 44) ve eşit boyutlu kontrol alt kümeleriyle veri sızıntısı arındırıldı; doğruluk yerine Macro-F1 ve azınlık sınıfı recall metrikleriyle adil karşılaştırma protokolü oluşturuldu.",
    outcomeEn: "Eliminated data leakage across three random seeds (42, 43, 44) and size-controlled subsets, establishing a fair evaluation protocol centered on Macro-F1 and minority-class recall.",
    tags: ["Python", "MLP (WCE)", "SVM & kNN", "PCA", "MD5 Deduplication"],
    github: "https://github.com/busra3442"
  },
  {
    id: "student-dropout",
    category: "algo",
    badgeTr: "Makine Öğrenmesi",
    badgeEn: "Machine Learning",
    date: "2026",
    titleTr: "Yükseköğretimde Öğrenci Terki (Dropout) ve Akademik Başarı Tahmini",
    titleEn: "Predicting Students' Dropout and Academic Success in Higher Education",
    summaryTr: "4.424 öğrenci kaydı ve 36 demografik, sosyo-ekonomik ve akademik öznitelik üzerinde sınıf dengesizliği odaklı 3 sınıflı (Dropout, Enrolled, Graduate) erken uyarı sınıflandırma çalışması.",
    summaryEn: "Three-class (Dropout, Enrolled, Graduate) early-warning classification study handling class imbalance across 4,424 student records and 36 demographic, socio-economic, and academic features.",
    metricTr: "UCI Dataset (4.424 Kayıt • 36 Öznitelik) • 3 Sınıflı Dengesiz Veri",
    metricEn: "UCI Dataset (4,424 Instances • 36 Features) • 3-Class Imbalanced",
    problemTr: "Yükseköğretimde okulu bırakma (dropout) riski taşıyan öğrencileri akademik süreçlerinin erken aşamalarında tespit ederek zamanında destek mekanizmaları oluşturulmasını sağlamak ve sınıflar arası dengesiz dağılımın model tahminlerine etkisini yönetmek.",
    problemEn: "Identifying students at risk of academic dropout at an early stage to enable timely support interventions while addressing strong class imbalance across target categories.",
    archTr: "UCI Machine Learning Repository'den alınan 4.424 örneklik ve 36 değişkenli (kayıt bilgileri, demografik/sosyo-ekonomik faktörler ve 1.-2. dönem akademik performansları) veri seti üzerinde öznitelik analizi ve dengesiz sınıf stratejileriyle çok sınıflı makine öğrenmesi modelleri kurgulandı.",
    archEn: "Modeled multi-class classifiers on 4,424 records and 36 variables (enrollment path, socio-economic factors, and 1st/2nd semester academic performance) from the UCI Machine Learning Repository with imbalance-aware evaluation.",
    outcomeTr: "Risk altındaki öğrencilerin erken tespiti için yüksek duyarlılıklı sınıflandırma protokolü oluşturuldu ve bulgular Makine Öğrenmesi dersi akademik bildirisi olarak raporlandı.",
    outcomeEn: "Established a high-recall early-warning classification protocol for at-risk students, documented as a Machine Learning course conference paper.",
    tags: ["Python", "Scikit-learn", "Tabular ML", "Class Imbalance", "UCI Dataset"],
    github: "https://github.com/busra3442"
  }
];

const I18N = {
  tr: {
    page_title: "Büşra Sevindik | Full-Stack & Yapay Zeka Geliştirici",
    nav_now: "Şu An",
    nav_projects: "Projeler",
    nav_skills: "Yetkinlikler",
    nav_journey: "Deneyim",
    nav_goals: "Hedefler",
    nav_contact: "İletişim",
    hero_badge: "2027 Uzun Dönem Staj & Ar-Ge Fırsatlarına Açığım",
    hero_greeting: "Merhaba, ben",
    hero_desc: "Full-stack web geliştirme, backend mimarileri ve yapay zeka (bilgisayarlı görü, makine öğrenmesi, derin öğrenme) alanlarında uçtan uca çalışan sistemler geliştiren 4. sınıf Bilgisayar Mühendisliği öğrencisiyim. Gerçek dünya problemlerine modern web teknolojileri ve analitik çözümlerle ölçeklenebilir yazılımlar üretmeye odaklanıyorum.",
    hero_btn_projects: "Projeleri İncele",
    card_grad: "Mezuniyet: Haziran 2027",
    stat_dept_lbl: "Bölüm",
    stat_dept_val: "Bilgisayar Müh. (4. Sınıf)",
    stat_gpa_lbl: "Akademik Ortalama",
    focus_title: "Temel Odak Alanları",
    focus_1_t: "Full-Stack & Veritabanı Sistemleri",
    focus_1_d: "FastAPI, Node.js, ASP.NET Core, Next.js ve ilişkisel veri modelleme",
    focus_2_t: "Bilgisayarlı Görü (Computer Vision)",
    focus_2_d: "Gerçek zamanlı nesne tespiti, YOLO mimarileri ve görüntü analitiği",
    focus_3_t: "Derin Öğrenme & Veri Bilimi",
    focus_3_d: "CNN, Vision Transformer karşılaştırmaları ve uçtan uca ML süreçleri",
    card_loc: "Sivas & Konya • İş Yeri Eğitimi: Şubat–Mayıs 2027",
    now_title: "Şu Anda Neler Yapıyorum?",
    now_sub: "Güncel araştırma başlıklarım, üretim süreçlerim ve yakın dönem odağım.",
    now_1_tag: "Lisans Bitirme Tezi",
    now_1_t: "Çevresel Bozulmalar Altında Nesne Tespiti Analizi",
    now_1_d: "Gerçek zamanlı nesne tespiti modellerinin sis, yağmur, düşük ışık, gürültü ve hareket bulanıklığı gibi çevresel bozulmalar altındaki hata dinamiklerini ve tahmin güvenilirliğini sistematik olarak araştırıyorum.",
    now_2_tag: "Derin Öğrenme",
    now_2_t: "Sınıf Dengesizliği & Veri Sızıntısı Analizi",
    now_2_d: "10 sınıflı atık görüntü veri setinde sınıf ağırlıklı kayıp fonksiyonu (WCE) ve MD5 tabanlı yinelenen görüntü temizliğinin MLP, SVM, kNN ve Naive Bayes modellerinin Macro-F1 başarımına etkisini inceliyorum.",
    now_3_tag: "Makine Öğrenmesi",
    now_3_t: "Öğrenci Terki & Akademik Başarı Tahmini",
    now_3_d: "UCI veri setindeki 4.424 öğrencinin 36 akademik ve sosyo-ekonomik özniteliğini kullanarak sınıf dengesizliği altında erken risk tespiti üzerine bildiri çalışması yürütüyorum.",
    now_4_tag: "Yazılım & Portfolyo",
    now_4_t: "Full-Stack Web & Backend Sistem Geliştirme",
    now_4_d: "FastAPI, Node.js, ASP.NET Core ve Next.js kullanarak ölçeklenebilir RESTful API'ler, rol tabanlı yetkilendirme sistemleri ve ilişkisel veritabanı mimarilerine sahip uçtan uca web uygulamaları geliştiriyorum.",
    proj_title: "Öne Çıkan Projeler",
    filter_all: "Tümü",
    filter_ai: "Yapay Zeka & CV",
    filter_algo: "Algoritma & Veri",
    filter_web: "Full-Stack & DB",
    skills_title: "Teknik Yetkinlikler",
    sk_1: "Yapay Zeka & Bilgisayarlı Görü",
    sk_2: "Veri Bilimi & Analitik",
    sk_3: "Backend, Web & Veritabanı",
    sk_4: "Geliştirme & Araştırma Araçları",
    journey_title: "Deneyim & Kilometre Taşları",
    tl_1_t: "NASA Space Apps Challenge — Takım Katılımı (bit2fly)",
    tl_1_d: "Uzay ve yer bilimleri verileri üzerine problem çözme ve hızlı prototipleme odaklı küresel hackathon maratonuna katılım.",
    tl_2_t: "Yazılım Geliştirme Stajyeri — Cabitaş Mühendislik",
    tl_2_d: "Claris FileMaker Pro kullanarak kurumsal iş akışlarını dijitalleştiren Teklif Yönetim Sistemi ve ilişkisel veritabanı uygulamaları geliştirdim.",
    tl_3_t: "Veri Bilimi & Makine Öğrenmesi Bootcamp — HSD Türkiye & TYZA",
    tl_3_d: "3 haftalık yoğun programı başarıyla tamamlayarak uçtan uca konut fiyat tahmin modeli geliştirdim ve teknik analizini Medium'da yayınladım.",
    tl_4_t: "Ar-Ge & Yazılım Geliştirme Stajyeri — Dijimo Teknoloji A.Ş.",
    tl_4_d: "Python, OpenCV ve YOLOv8 kullanarak perakende alanları için gerçek zamanlı müşteri giriş-çıkış sayımı ve yoğunluk analizi prototipi tasarladım.",
    tl_5_t: "1.'lik Ödülü — TUA Astro-Hackathon (Takım Kaptanı: STARDEVS)",
    tl_5_d: "17 takım arasından birinci olarak otonom ay keşif aracı (rover) için topografik veri tabanlı A* ve Hybrid A* rota optimizasyon sistemi geliştirdik.",
    goals_title: "Gelecek Hedeflerim",
    goals_p1: "2027 bahar döneminde gerçekleştireceğim uzun dönem sektör stajıyla bilgisayarlı görü ve makine öğrenmesi modellerini gerçek üretim ortamlarında ölçeklendirme, backend ve full-stack mimarilerle uçtan uca çalışan sistemlere dönüştürme deneyimi kazanmayı hedefliyorum.",
    goals_p2: "Mezuniyetimin ardından Bilgisayar Mühendisliği veya Yapay Zeka alanında tezli yüksek lisans yaparak akademik araştırma derinliğimi endüstriyel Ar-Ge projeleriyle birleştirmek istiyorum.",
    contact_title: "Birlikte Üretelim",
    contact_desc: "Staj fırsatları, Ar-Ge projeleri veya teknik paylaşımlar için bana doğrudan ulaşabilirsiniz.",
    copy_text: "Kopyala",
    copied_text: "Kopyalandı ✓",
    footer_note: "Sade tasarım, ölçülebilir mühendislik.",
    detail_btn: "İncele →",
    m_problem: "Problem & Amaç",
    m_arch: "Mimari & Yaklaşım",
    m_outcome: "Çıktılar & Kazanımlar",
    m_repo: "GitHub Deposu ↗"
  },
  en: {
    page_title: "Büşra Sevindik | Full-Stack & AI Developer",
    nav_now: "Now",
    nav_projects: "Projects",
    nav_skills: "Skills",
    nav_journey: "Experience",
    nav_goals: "Goals",
    nav_contact: "Contact",
    hero_badge: "Open to 2027 Long-Term Internship & R&D Roles",
    hero_greeting: "Hi, I'm",
    hero_desc: "I am a fourth-year Computer Engineering student developing end-to-end systems across full-stack web development, backend architectures, and artificial intelligence (computer vision, machine learning, deep learning). My focus is on building scalable software for real-world problems using modern web technologies and analytical solutions.",
    hero_btn_projects: "Explore Projects",
    card_grad: "Graduation: June 2027",
    stat_dept_lbl: "Major",
    stat_dept_val: "Computer Eng. (Senior)",
    stat_gpa_lbl: "GPA",
    focus_title: "Core Focus Areas",
    focus_1_t: "Full-Stack & Database Systems",
    focus_1_d: "FastAPI, Node.js, ASP.NET Core, Next.js, and relational data modeling",
    focus_2_t: "Computer Vision",
    focus_2_d: "Real-time object detection, YOLO architectures, and video analytics",
    focus_3_t: "Deep Learning & Data Science",
    focus_3_d: "CNN vs. Vision Transformer benchmarks and end-to-end ML pipelines",
    card_loc: "Sivas & Konya • Industry Placement: Feb–May 2027",
    now_title: "What I'm Doing Now",
    now_sub: "Current research directions, active builds, and near-term focus.",
    now_1_tag: "Senior Thesis",
    now_1_t: "Object Detection Error Dynamics Under Environmental Corruptions",
    now_1_d: "Investigating failure modes and prediction reliability of real-time object detectors under fog, rain, low light, noise, and motion blur.",
    now_2_tag: "Deep Learning",
    now_2_t: "Class Imbalance & Data Leakage Analysis",
    now_2_d: "Investigating how class-weighted cross-entropy (WCE) and MD5 duplicate image removal affect Macro-F1 and minority recall across MLP, SVM, kNN, and Naive Bayes on a 10-class waste dataset.",
    now_3_tag: "Machine Learning Paper",
    now_3_t: "Student Dropout & Academic Success Prediction",
    now_3_d: "Authoring a conference paper on early at-risk student detection under class imbalance using 4,424 student records and 36 academic/socio-economic features from the UCI repository.",
    now_4_tag: "Software & Engineering",
    now_4_t: "Full-Stack Web & Backend System Development",
    now_4_d: "Building end-to-end web applications with scalable RESTful APIs, role-based access control, and relational database architectures using FastAPI, Node.js, ASP.NET Core, and Next.js.",
    proj_title: "Selected Projects",
    filter_all: "All",
    filter_ai: "AI & Vision",
    filter_algo: "Algorithms & Data",
    filter_web: "Full-Stack & DB",
    skills_title: "Technical Skills",
    sk_1: "AI & Computer Vision",
    sk_2: "Data Science & Analytics",
    sk_3: "Backend, Web & Databases",
    sk_4: "Development & Research Tools",
    journey_title: "Experience & Milestones",
    tl_1_t: "NASA Space Apps Challenge — Team Participant (bit2fly)",
    tl_1_d: "Participated in the global hackathon focused on rapid prototyping and problem-solving with Earth and space datasets.",
    tl_2_t: "Software Development Intern — Cabitaş Mühendislik",
    tl_2_d: "Built a Proposal Management System and relational business workflow applications using Claris FileMaker Pro.",
    tl_3_t: "Data Science & ML Bootcamp — HSD Türkiye & TYZA",
    tl_3_d: "Completed an intensive 3-week program, building an end-to-end housing price prediction pipeline and publishing a technical write-up on Medium.",
    tl_4_t: "R&D & Software Intern — Dijimo Teknoloji A.Ş.",
    tl_4_d: "Designed a real-time customer entry-exit counting and crowd analytics prototype for retail spaces using Python, OpenCV, and YOLOv8.",
    tl_5_t: "1st Place Winner — TUA Astro-Hackathon (Captain: STARDEVS)",
    tl_5_d: "Won 1st place out of 17 teams by building a topography-aware A* and Hybrid A* route optimization system for an autonomous lunar rover.",
    goals_title: "Future Goals",
    goals_p1: "Through my upcoming long-term industry internship in Spring 2027, I aim to gain hands-on experience scaling computer vision and machine learning models in production and integrating them into end-to-end systems using backend and full-stack architectures.",
    goals_p2: "Following graduation, I plan to pursue a thesis-based Master's degree in Computer Engineering or Artificial Intelligence, bridging academic research with applied R&D.",
    contact_title: "Let's Build Together",
    contact_desc: "Feel free to reach out directly regarding internship opportunities, R&D collaborations, or technical discussions.",
    copy_text: "Copy",
    copied_text: "Copied ✓",
    footer_note: "Clean design, measurable engineering.",
    detail_btn: "Details →",
    m_problem: "Problem & Objective",
    m_arch: "Architecture & Approach",
    m_outcome: "Outcomes & Takeaways",
    m_repo: "GitHub Repository ↗"
  }
};

let currentLang = "tr";
let currentFilter = "all";

const projectsGrid = document.getElementById("projectsGrid");
const modal = document.getElementById("projectModal");

function renderProjects() {
  const filtered = currentFilter === "all"
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === currentFilter);

  projectsGrid.innerHTML = filtered.map((p) => {
    const title = currentLang === "tr" ? p.titleTr : p.titleEn;
    const summary = currentLang === "tr" ? p.summaryTr : p.summaryEn;
    const badge = currentLang === "tr" ? p.badgeTr : p.badgeEn;
    const metric = currentLang === "tr" ? p.metricTr : p.metricEn;

    return `
      <article class="project-card" data-id="${p.id}" tabindex="0" role="button">
        <div>
          <div class="card-top">
            <span class="tag tag-blue">${badge}</span>
            <span class="mono-muted">${p.date}</span>
          </div>
          <h3>${title}</h3>
          <p>${summary}</p>
        </div>
        <div>
          <div class="project-metric">${metric}</div>
          <div class="project-bottom">
            <div class="mini-tags">
              ${p.tags.map((t) => `<span class="mini-tag">${t}</span>`).join("")}
            </div>
            <span class="detail-cue">${I18N[currentLang].detail_btn}</span>
          </div>
        </div>
      </article>
    `;
  }).join("");

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.id);
      }
    });
  });
}

function openModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;

  document.getElementById("modalCategory").textContent = currentLang === "tr" ? p.badgeTr : p.badgeEn;
  document.getElementById("modalTitle").textContent = currentLang === "tr" ? p.titleTr : p.titleEn;
  document.getElementById("modalSummary").textContent = currentLang === "tr" ? p.summaryTr : p.summaryEn;
  document.getElementById("modalProblem").textContent = currentLang === "tr" ? p.problemTr : p.problemEn;
  document.getElementById("modalArch").textContent = currentLang === "tr" ? p.archTr : p.archEn;
  document.getElementById("modalOutcome").textContent = currentLang === "tr" ? p.outcomeTr : p.outcomeEn;
  document.getElementById("modalGithub").href = p.github;
  document.getElementById("modalTags").innerHTML = p.tags.map((t) => `<span class="chip">${t}</span>`).join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.title = I18N[currentLang].page_title;
  document.getElementById("langLabel").textContent = currentLang === "tr" ? "EN" : "TR";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[currentLang][key]) {
      el.textContent = I18N[currentLang][key];
    }
  });

  renderProjects();
}

// Filtre butonları
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderProjects();
  });
});

// Dil değiştirici
document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "tr" ? "en" : "tr";
  applyLanguage();
});

// Modal kapatma
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// E-posta kopyalama
const copyBtn = document.getElementById("copyEmailBtn");
const copyBadge = document.getElementById("copyBadge");
copyBtn.addEventListener("click", async () => {
  const email = copyBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyBadge.textContent = I18N[currentLang].copied_text;
    setTimeout(() => {
      copyBadge.textContent = I18N[currentLang].copy_text;
    }, 2000);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

applyLanguage();
