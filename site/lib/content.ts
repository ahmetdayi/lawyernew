export type Lang = 'tr' | 'en';
interface Area {
  title: string;
  description: string;
}
interface ApproachStep {
  n: string;
  title: string;
  quote: string;
  body: string;
}
interface Fact {
  value: string;
  label: string;
}
interface Faq {
  q: string;
  a: string;
}
interface Article {
  slug: string;
  category: string;
  title: string;
  time: string;
  intro: string;
  paragraphs: string[];
}
interface SiteContent {
  meta: { title: string; description: string; skipLink: string };
  header: {
    homeAria: string;
    nav: { label: string; id: string }[];
    menuOpen: string;
    menuClosed: string;
    mainMenuAria: string;
    contact: string;
    langLabel: string;
  };
  hero: {
    ariaLabel: string;
    eyebrow: string;
    heading: [string, string];
    scrollCue: string;
    note: string;
  };
  manifesto: {
    eyebrow: string;
    heading: [string, string];
    paragraphs: string[];
    photoAlt: string;
    facts: Fact[];
  };
  expertise: {
    eyebrow: string;
    heading: [string, string];
    intro: string;
    areas: Area[];
  };
  approach: {
    eyebrow: string;
    heading: [string, string];
    intro: string;
    steps: ApproachStep[];
  };
  publications: {
    eyebrow: string;
    heading: string;
    intro: string;
    note: string;
    back: string;
    articles: Article[];
  };
  region: {
    eyebrow: string;
    heading: [string, string];
    body: string;
    districts: string[];
    note: string;
    photoAlt: string;
  };
  faq: {
    eyebrow: string;
    heading: [string, string];
    intro: string;
    items: Faq[];
  };
  contact: {
    eyebrow: string;
    heading: [string, string];
    linkText: string;
    officeName: string;
    officeTagline: string;
    email: string;
    phone: string;
    emailLabel: string;
    phoneLabel: string;
    addressLines: [string, string];
    mapQuery: string;
    mapTitle: string;
    mapOpen: string;
    kvkkLabel: string;
    kvkkHref: string;
    attorneyLabel: string;
    attorneyName: string;
    barLabel: string;
    barName: string;
    registryLabel: string;
    registryNo: string;
    whatsappLabel: string;
    whatsappAria: string;
    whatsappMessage: string;
  };
  footer: {
    homeAria: string;
    logoAlt: string;
    nav: { label: string; href: string }[];
    copyright: string;
    tagline: string;
  };
  common: { close: string };
}
export const content: Record<Lang, SiteContent> = {
  tr: {
    meta: {
      title: 'Diler Hukuk & Danışmanlık | Nevşehir Avukat',
      description:
        'Nevşehir’de miras, kamulaştırma, yabancılar, gayrimenkul, ceza, aile, ticaret ve iş hukuku alanlarında hukuki danışmanlık ve temsil. Diler Hukuk & Danışmanlık.',
      skipLink: 'İçeriğe geç',
    },
    header: {
      homeAria: 'Diler Hukuk ana sayfa',
      nav: [
        { label: 'Hakkımızda', id: 'hakkimizda' },
        { label: 'Çalışma Alanlarımız', id: 'uzmanlik' },
        { label: 'Yaklaşımımız', id: 'yaklasim' },
        { label: 'Yayınlar', id: 'yayinlar' },
        { label: 'SSS', id: 'sss' },
      ],
      menuOpen: 'Kapat −',
      menuClosed: 'Menü +',
      mainMenuAria: 'Ana menü',
      contact: 'İletişim',
      langLabel: 'Dil seçimi',
    },
    hero: {
      ariaLabel: 'Diler Hukuk & Danışmanlık',
      eyebrow: 'NEVŞEHİR AVUKAT · HUKUK & DANIŞMANLIK',
      heading: ['Adalet tesadüfe', 'bırakılmaz.'],
      scrollCue: 'Keşfetmek için kaydırın',
      note: 'HER ŞEY BİR DURUŞLA BAŞLAR.',
    },
    manifesto: {
      eyebrow: '01 / DİLER HUKUK',
      heading: ['Av. Deniz DİLER', 'Kurucu Avukat'],
      paragraphs: [
        '1998 yılında Ankara Çankaya’da dünyaya gelen Av. Deniz DİLER, ilk ve orta öğrenimini Nevşehir’de tamamlamıştır. İlköğrenimini Avanos Mehmet Akif Ersoy Ortaokulu’nda, ortaöğrenimini Altınyıldız Koleji’nde tamamladıktan sonra lise eğitiminin ilk yıllarını Nevşehir Merkez Anadolu Lisesi’nde sürdürmüş, 12. sınıf eğitimini ise Final Temel Lisesi’nde tamamlayarak lise mezuniyetini almıştır.',
        'Hukuk alanındaki akademik kariyerine 2017 yılında Selçuk Üniversitesi Hukuk Fakültesi’nde başlayan Av. Diler, 9 Ağustos 2021 tarihinde bu fakülteden mezun olmuştur. Yasal avukatlık stajını başarıyla tamamlamasının ardından, 15 Aralık 2022 tarihinde ruhsatnamesini alarak Nevşehir Barosu bünyesinde serbest avukatlığa adım atmıştır.',
        'Kurucusu olduğu DİLER HUKUK & DANIŞMANLIK bünyesinde; başta Ceza Hukuku ve Kira Hukuku olmak üzere, Aile Hukuku, Gayrimenkul Uyuşmazlıkları ve şirketler danışmanlığı gibi hukukun temel alanlarında müvekkillerine nitelikli avukatlık ve hukuki danışmanlık hizmeti sunmaktadır. Mesleki faaliyetlerini dürüstlük, şeffaflık ve hukukun üstünlüğü ilkelerinden ödün vermeden, Nevşehir merkezli ofisinde sürdürmektedir.',
      ],
      photoAlt:
        'Cübbesiyle büro masasında oturan Diler Hukuk & Danışmanlık avukatı',
      facts: [
        { value: '5+', label: 'Yıllık deneyim' },
        { value: '100+', label: 'Sonuçlandırılan dosya' },
        { value: '10+', label: 'Kurumsal müvekkil' },
      ],
    },
    expertise: {
      eyebrow: '02 / ÇALIŞMA ALANLARIMIZ',
      heading: ['Farklı meseleler.', 'Tek bir titizlik.'],
      intro:
        'İhtiyacınızı anlıyor, her alanda aynı özeni ve stratejik bakışı sunuyoruz.',
      areas: [
        {
          title: 'Miras Hukuku',
          description:
            'Veraset İlamı, Vasiyetname, Mirastan Feragat, Reddi Miras, Ortaklığın Giderilmesi (İzale-i Şüyu) Davası ve benzeri konularda hukuki destek.',
        },
        {
          title: 'Kamulaştırma Hukuku',
          description:
            'Kamulaştırma Bedelinin Tespiti ve Tescili, Kamulaştırma İşleminin İptali, Kamulaştırmasız El Atma ve Acele Kamulaştırma Davası gibi süreçlerde hukuki temsil.',
        },
        {
          title: 'Yabancılar Hukuku',
          description:
            'Vatandaşlık Başvuruları, İkamet-Çalışma İzni, Sınırdışı Kararları, Uluslararası ve Geçici Koruma gibi işlemlerde danışmanlık.',
        },
        {
          title: 'Gayrimenkul Hukuku',
          description:
            'Taşınmaz işlemleri, kira ilişkileri ve gayrimenkul projelerinde sözleşme ve uyuşmazlık yönetimi.',
        },
        {
          title: 'Ceza Hukuku',
          description:
            'Soruşturma ve kovuşturma süreçlerinin her aşamasında titiz dosya incelemesi ve savunma hazırlığı.',
        },
        {
          title: 'Aile Hukuku',
          description:
            'Boşanma, Nafaka, Mal Rejimi Tasfiyesi, Velayet ve Soybağı gibi davalarda hukuki destek.',
        },
        {
          title: 'Ticaret Hukuku ve Şirketler Hukuku',
          description:
            'Ticari ilişkilerin kuruluşundan uyuşmazlıkların çözümüne kadar, işinizin dinamiklerini gözeten hukuki destek. Şirket kuruluşu, kurumsal yönetim, ortaklık ilişkileri ve sözleşme süreçlerinde bütüncül danışmanlık.',
        },
        {
          title: 'İş Hukuku',
          description:
            'İşveren ve çalışan ilişkileri, iş sözleşmeleri ve iş uyuşmazlıklarında önleyici hukuki yaklaşım.',
        },
      ],
    },
    approach: {
      eyebrow: '03 / YAKLAŞIMIMIZ',
      heading: ['Doğru sorular.', 'Sağlam bir yol haritası.'],
      intro: 'Birlikte atılan her adımda açıklık, özen ve kararlılık.',
      steps: [
        {
          n: '01',
          title: 'Analiz',
          quote:
            'Her hukuki süreç, detaylı bir inceleme ve doğru teşhisle başlar.',
          body: 'Uyuşmazlığın tüm boyutlarını, risklerini ve sunduğu fırsatları somut veriler ve güncel emsal kararlar ışığında titizlikle inceliyoruz.',
        },
        {
          n: '02',
          title: 'Strateji',
          quote: 'Doğru adımlar, hedefe ulaştıran bir planla atılır.',
          body: 'Analiz aşamasında elde ettiğimiz veriler doğrultusunda, müvekkillerimizin hedeflerine en hızlı ve en güvenli yoldan ulaşmasını sağlayacak özel hukuki yol haritaları çiziyoruz.',
        },
        {
          n: '03',
          title: 'Temsil',
          quote:
            'Müvekkillerimizin haklarını, kararlılık ve etik ilkelere bağlılıkla savunuyoruz.',
          body: 'Belirlediğimiz stratejiyi müzakere masasında ve yargı mercileri önünde yetkinlikle uygulayarak haklarınızı en üst düzeyde koruyoruz.',
        },
      ],
    },
    publications: {
      eyebrow: '04 / YAYINLAR',
      heading: 'Hukuka dair.',
      intro: 'Hukuk dünyasına dair yazılar & bilgiler',
      note: 'Bu yazı genel bilgilendirme amacıyla hazırlanmıştır; somut bir olaya ilişkin hukuki değerlendirme veya hukuki danışmanlık niteliği taşımaz.',
      back: 'Tüm yayınlar',
      articles: [
        {
          slug: 'miras-hukuku-nedir',
          category: 'MİRAS HUKUKU',
          title: 'Miras Hukuku Nedir?',
          time: '4 dk okuma',
          intro:
            'Miras hukuku, bir kişinin vefatıyla birlikte malvarlığının, haklarının ve borçlarının mirasçılarına nasıl geçeceğini düzenleyen hukuk dalıdır.',
          paragraphs: [
            'Mirasın kimlere ve hangi oranlarda kalacağı, mirasçıların hakları, vasiyetname, mirasın paylaşılması ve mirasçılar arasındaki uyuşmazlıklar bu alanın temel konuları arasında yer alır.',
            'Mirasçılık durumunun belirlenmesi bakımından mirasçılık belgesi (veraset ilamı) önemli bir belgedir. Bu belge, kimlerin mirasçı olduğunu ve miras paylarını göstermektedir. Birden fazla mirasçının bulunması halinde tereke, mirasçılar arasında paylaşılabilir. Paylaşım sırasında taşınmazlar, banka hesapları, şirket payları, araçlar ve diğer malvarlığı unsurlarının hukuki durumunun ayrı ayrı değerlendirilmesi gerekebilir.',
            'Mirasçılar arasında anlaşma sağlanamadığında ise mirasın paylaşılmasına ilişkin hukuki yollar gündeme gelebilir. Miras bırakanın malvarlığı üzerindeki tasarruf özgürlüğü sınırsız değildir. Kanunda belirlenen koşullar altında bazı mirasçıların saklı pay hakkı bulunmaktadır.',
            'Miras yalnızca malvarlığından değil, belirli durumlarda borçlardan da oluşabilir. Bu nedenle mirasçıların, mirasbırakanın borçları ve terekenin genel durumu hakkında bilgi sahibi olması önemlidir. Mirasın reddi konusunda kanunda öngörülen süreler ve usuller bulunmaktadır. Özellikle mirasın borca batık olabileceği durumlarda, sürelere dikkat edilerek hukuki değerlendirme yapılması gerekir.',
            'Bir taşınır veya taşınmaz üzerinde birden fazla kişinin birlikte hak sahibi olması hâlinde, ortaklar arasındaki ortaklık her zaman anlaşma yoluyla sona erdirilemeyebilir. Bu durumda ortaklardan birinin başvurabileceği hukuki yollardan biri ortaklığın giderilmesi davasıdır. Ortaklığın giderilmesi davası, paylı veya elbirliği mülkiyetine konu olan mal üzerindeki ortaklığın sona erdirilmesini ve ortakların kendi paylarına düşen değere ulaşmasını amaçlar.',
            'Ortaklığın giderilmesi, öncelikle ortaklar arasında anlaşma sağlanarak gerçekleştirilebilir. Anlaşma mümkün olmadığında ise mahkeme yoluna başvurulabilir. Mahkeme, somut olayın ve malın niteliğinin özelliklerine göre ortaklığın aynen taksim yoluyla veya satış suretiyle giderilmesine karar verebilir. Dava sürecinde taşınmazın niteliği, ortakların payları, taşınmazın bölünebilir olup olmadığı ve ekonomik değerinin korunup korunamayacağı gibi birçok husus değerlendirilir.',
            'Özellikle taşınmazın satışına karar verilmesi halinde, satışın gerçekleştirilmesi ve satış bedelinin ortaklara payları oranında dağıtılması sürecin önemli aşamalarındandır.',
          ],
        },
        {
          slug: 'kamulastirma-hukuku-nedir',
          category: 'KAMULAŞTIRMA HUKUKU',
          title: 'Kamulaştırma Hukuku Nedir?',
          time: '7 dk okuma',
          intro:
            'Kamulaştırma hukuku, devletin veya kamu tüzel kişilerinin kamu yararı amacıyla özel mülkiyete konu taşınmazları, bedelini ödemek suretiyle mülkiyetine geçirmesini düzenleyen hukuk dalıdır.',
          paragraphs: [
            "Özellikle yol, hastane, okul, enerji hattı, kentsel dönüşüm ve altyapı projelerinde sıkça karşılaşılan kamulaştırma işlemleri, bireylerin mülkiyet hakkını doğrudan etkilediğinden büyük önem taşımaktadır. Türkiye'de kamulaştırma işlemleri başta Anayasa'nın 46. maddesi ile 2942 sayılı Kamulaştırma Kanunu kapsamında yürütülmektedir.",
            "Kamulaştırmanın Hukuki Dayanağı: Anayasa'ya göre devlet, kamu yararının gerekli kıldığı durumlarda özel mülkiyette bulunan taşınmazları kamulaştırabilir. Ancak bu yetkinin kullanılabilmesi için belirli şartların eksiksiz yerine getirilmesi gerekir. Kamulaştırma işlemleri idarenin tek taraflı işlemleri arasında yer almakla birlikte, mülkiyet hakkına müdahale niteliğinde olduğundan sıkı yargısal denetime tabidir.",
            'Kamulaştırma Şartları Nelerdir?: Bir taşınmazın hukuka uygun şekilde kamulaştırılabilmesi için şu şartların bulunması gerekir: kamu yararı kararının alınmış olması, kamulaştırma işleminin yetkili idare tarafından gerçekleştirilmesi, taşınmaz bedelinin gerçek değer üzerinden belirlenmesi, bedelin hak sahibine ödenmesi ve kanunda öngörülen usul ile prosedürlere uygun hareket edilmesidir. Bu şartlardan herhangi birinin eksik olması durumunda kamulaştırma işleminin iptali gündeme gelebilir. Bu nedenle süreçlerin profesyonel hukuki destek ile yürütülmesi önem taşımaktadır.',
            "Kamulaştırma Süreci Nasıl İşler?: Kamulaştırma süreci genel olarak şu aşamalardan oluşmaktadır: kamu yararı kararının ilgili idare tarafından alınması; kamulaştırılacak taşınmazın tespit edilerek tapu kayıtlarının incelenmesi; idare tarafından taşınmazın değerinin belirlenmesi ve malik ile satın alma görüşmelerinin yapılması; tarafların anlaşamaması halinde idarenin Asliye Hukuk Mahkemesi'nde bedel tespiti ve tescil davası açması; ve mahkemece belirlenen bedelin ödenmesiyle taşınmazın idare adına tescil edilmesi.",
            'Acele Kamulaştırma Nedir?: Acele kamulaştırma, kamu yararının gecikmeye tahammül edemeyeceği durumlarda uygulanan istisnai bir kamulaştırma yöntemidir. Özellikle enerji projeleri, afet durumları ve büyük altyapı yatırımlarında gündeme gelir. Bu yöntemde idare, mahkeme kararıyla taşınmaza hızlı şekilde el koyabilmektedir. Ancak acele kamulaştırma işlemleri de yargı denetimine açıktır ve taşınmaz maliklerinin dava açma hakkı bulunmaktadır.',
            'Kamulaştırmasız El Atma Davaları: İdarenin herhangi bir kamulaştırma işlemi gerçekleştirmeksizin taşınmaza fiilen müdahale etmesi durumunda "kamulaştırmasız el atma" söz konusu olur. Bu durumda taşınmaz sahibi tazminat davası, bedel talebi veya müdahalenin önlenmesi davası gibi hukuki yollara başvurabilmektedir. Kamulaştırmasız el atma davaları, uygulamada en sık karşılaşılan idare hukuku uyuşmazlıkları arasında yer almaktadır.',
            'Kamulaştırma Davalarında Hukuki Destek Neden Önemlidir?: Kamulaştırma işlemleri teknik ve hukuki açıdan karmaşık süreçler içermektedir. Taşınmazın gerçek değerinin belirlenmesi, usulsüz işlemlerin tespiti ve hak kayıplarının önlenmesi açısından sürecin uzman bir avukat tarafından takip edilmesi büyük önem taşır. Özellikle bedel artırımı davaları, kamulaştırma iptal davaları, acele kamulaştırma işlemleri ve kamulaştırmasız el atma davaları alanlarında profesyonel hukuki destek alınması, mülkiyet hakkının etkin şekilde korunmasını sağlar.',
            'Sonuç: Kamulaştırma hukuku, kamu yararı ile bireylerin mülkiyet hakkı arasında denge kurulmasını amaçlayan önemli bir hukuk alanıdır. Kamulaştırma sürecinde yapılan işlemlerin hukuka uygunluğu, taşınmaz maliklerinin hak kaybına uğramaması açısından büyük önem taşımaktadır. Bu nedenle kamulaştırma sürecine ilişkin her aşamanın dikkatle değerlendirilmesi ve gerektiğinde uzman hukuki destek alınması gerekmektedir.',
          ],
        },
        {
          slug: 'yabancilar-hukuku-nedir',
          category: 'YABANCILAR HUKUKU',
          title: 'Yabancılar Hukuku Nedir?',
          time: '6 dk okuma',
          intro:
            'Yabancılar hukuku, bir devletin vatandaşı olmayan kişilerin ülkedeki haklarını, yükümlülüklerini ve hukuki statülerini düzenleyen hukuk dalıdır.',
          paragraphs: [
            "Türkiye'de yabancılar hukuku; ikamet izni, çalışma izni, sınır dışı işlemleri, vatandaşlık başvuruları ve uluslararası koruma süreçleri gibi birçok önemli konuyu kapsamaktadır. Son yıllarda Türkiye'de yaşayan yabancı sayısındaki artış, yabancılar hukukuna ilişkin hukuki danışmanlık ihtiyacını da önemli ölçüde artırmıştır. Özellikle başvuru süreçlerinde yapılan eksik veya hatalı işlemler, ciddi hak kayıplarına neden olabilmektedir.",
            "Türkiye'de Yabancılar Hukukunun Kapsamı: Türkiye'de yabancılar hukukuna ilişkin temel düzenlemeler başta 6458 sayılı Yabancılar ve Uluslararası Koruma Kanunu olmak üzere çeşitli mevzuat hükümleri kapsamında düzenlenmektedir. Bu kapsamda yabancıların Türkiye'ye giriş ve çıkış işlemleri, ikamet izinleri, çalışma izinleri, sınır dışı kararları, tahdit kodları, vatandaşlık başvuruları ile uluslararası koruma ve geçici koruma işlemleri hukuki denetime tabi tutulmaktadır.",
            "Çalışma İzni Başvuruları: Türkiye'de çalışmak isteyen yabancıların çalışma izni alması zorunludur. Çalışma izni başvuruları Çalışma ve Sosyal Güvenlik Bakanlığı nezdinde yürütülmektedir. Eksik evrak, usule aykırı başvuru veya şirket kriterlerinin sağlanmaması halinde başvurular reddedilebilmektedir. Bu nedenle çalışma izni süreçlerinin profesyonel hukuki destek ile yürütülmesi önem taşımaktadır.",
            'Deport Kararı ve Tahdit Kodları: Yabancılar hakkında çeşitli nedenlerle sınır dışı (deport) kararı verilebilmektedir. Ayrıca kişilere giriş yasağı anlamına gelen tahdit kodları uygulanabilmektedir. Özellikle vize ihlali, kaçak çalışma, kamu düzeni gerekçeleri veya sahte belge kullanımı gibi nedenler deport sürecine yol açabilmektedir. Ancak her deport kararı hukuka uygun olmayabilir; idari işlemlere karşı iptal davası açılması ve yürütmenin durdurulması talep edilmesi mümkündür.',
            "Türk Vatandaşlığı Başvurusu: Türkiye'de belirli şartları taşıyan yabancılar Türk vatandaşlığına başvurabilmektedir. Vatandaşlık başvuruları yatırım yoluyla, evlilik yoluyla veya istisnai vatandaşlık kapsamında gerçekleştirilebilmektedir. Başvuru sürecinde eksik belge sunulması veya güvenlik soruşturmaları nedeniyle işlemler uzayabilmektedir. Bu nedenle hukuki sürecin dikkatli şekilde avukat eşliğinde takip edilmesi gerekmektedir.",
            'Yabancılar Hukukunda Hukuki Destek Neden Önemlidir?: Yabancılar hukukunda yapılan usul hataları; ikamet izni reddi, sınır dışı kararı veya giriş yasağı gibi ciddi sonuçlara neden olabilmektedir. Bu nedenle başvuru ve dava süreçlerinin alanında uzman bir avukat desteğiyle yürütülmesi, hak kayıplarının önlenmesi açısından büyük önem taşımaktadır. Özellikle idari başvuruların hazırlanması, dava süreçlerinin yürütülmesi ve itiraz mekanizmalarının doğru kullanılması profesyonel hukuki bilgi gerektirmektedir.',
          ],
        },
        {
          slug: 'gayrimenkul-hukuku-nedir',
          category: 'GAYRİMENKUL HUKUKU',
          title: 'Gayrimenkul Hukuku Nedir?',
          time: '4 dk okuma',
          intro:
            'Gayrimenkuller; satın alma, satış, kiralama, ortaklık, miras, tapu işlemleri ve uyuşmazlıklar bakımından önemli hukuki sonuçlar doğurabilen varlıklardır.',
          paragraphs: [
            'Bu nedenle bir taşınmaza ilişkin işlem yapılmadan önce, taşınmazın hukuki durumunun ve tarafların haklarının dikkatle değerlendirilmesi büyük önem taşır. Gayrimenkul hukuku; taşınmazların mülkiyetine, kullanımına ve devrine ilişkin işlemler ile bu işlemlerden doğan uyuşmazlıkları kapsayan geniş bir hukuk alanıdır.',
            'Gayrimenkul hukukunda taşınmazın mülkiyeti ve tapu kayıtları, satış ve devir işlemleri, kira ilişkileri, ortak mülkiyet, kat mülkiyeti, imar uygulamaları ve taşınmazlardan kaynaklanan uyuşmazlıklar sıklıkla gündeme gelir. Tapu kaydının incelenmesi, taşınmaz üzerindeki ipotek, haciz, intifa gibi hak ve kısıtlamaların belirlenmesi ve satış işleminin hukuki açıdan değerlendirilmesi, taşınmaz işlemlerinin güvenli şekilde gerçekleştirilmesi açısından önemlidir.',
            'Bir taşınmazın birden fazla kişiye ait olması halinde ortakların taşınmazı kullanımı, yönetimi veya paylaşımı konusunda anlaşmazlıklar ortaya çıkabilir. Bu gibi durumlarda ortaklığın giderilmesi, tapu uyuşmazlıkları veya mülkiyete ilişkin diğer hukuki süreçler gündeme gelebilir.',
            'Kira ve Tahliye Uyuşmazlıkları: Gayrimenkul hukukunun önemli alanlarından biri de kira ilişkileridir. Kira bedeli, kira sözleşmesinin sona ermesi, tahliye, kira alacakları ve tarafların sözleşmeden doğan hak ve yükümlülükleri çeşitli uyuşmazlıklara konu olabilir.',
            'Kiralananın tahliyesi, kira ilişkisinin sona erdirilmesiyle ilgili olarak en sık karşılaşılan hukuki süreçlerden biridir. Kiracının kira bedelini ödememesi, kira sözleşmesinin süresinin sona ermesi veya kanunda öngörülen diğer tahliye sebeplerinin ortaya çıkması halinde tahliye süreci gündeme gelebilir. Tahliye sürecinde, tahliye sebebinin doğru belirlenmesi ve kanunda öngörülen usul ile sürelere uyulması büyük önem taşır.',
          ],
        },
        {
          slug: 'aile-hukuku-nedir',
          category: 'AİLE HUKUKU',
          title: 'Aile Hukuku Nedir?',
          time: '4 dk okuma',
          intro:
            'Aile hukuku; evlilik, boşanma, nafaka, velayet, mal paylaşımı ve aile bireyleri arasındaki hukuki ilişkileri düzenleyen hukuk dalıdır.',
          paragraphs: [
            'Aile ilişkilerinin doğası gereği, bu alandaki uyuşmazlıkların hem hukuki hem de kişisel açıdan dikkatle ele alınması gerekir.',
            'Boşanma Süreci: Evlilik birliğinin devamının mümkün olmadığı durumlarda taraflar boşanma yoluna başvurabilir. Boşanmanın çekişmeli veya anlaşmalı olması, sürecin nasıl ilerleyeceğini ve tarafların yerine getirmesi gereken işlemleri etkileyebilir. Boşanma sürecinde yalnızca evliliğin sona ermesi değil; nafaka, velayet, kişisel ilişki, maddi ve manevi tazminat ile mal paylaşımı gibi birçok konu da gündeme gelebilir.',
            'Velayet ve Çocuğun Hakları: Boşanma veya ayrılık halinde çocukların velayetinin hangi ebeveyne bırakılacağı değerlendirilirken temel ölçüt çocuğun üstün yararıdır. Çocuğun yaşı, ihtiyaçları, tarafların yaşam koşulları ve diğer somut şartlar birlikte değerlendirilir. Velayet hakkı kendisine bırakılmayan ebeveyn ile çocuk arasında kişisel ilişki kurulmasına ilişkin düzenlemeler de yapılabilir.',
            'Nafaka: Aile hukukunda nafaka, tarafların ve çocukların ekonomik ihtiyaçlarının karşılanmasına yönelik önemli bir hukuki kurumdur. Tedbir, iştirak, yoksulluk ve yardım nafakası farklı koşullarda gündeme gelebilir. Nafaka taleplerinin değerlendirilmesinde tarafların ekonomik ve sosyal durumları ile somut olayın özellikleri dikkate alınır.',
            'Mal Paylaşımı: Evliliğin sona ermesiyle birlikte eşler arasında mal rejiminin tasfiyesi gündeme gelebilir. Evlilik sırasında edinilen malların hangi mal rejimine tabi olduğu ve eşlerin bu mallar üzerindeki hakları somut olayın koşullarına göre belirlenir. Mal paylaşımına ilişkin uyuşmazlıklarda taşınmazlar, araçlar, banka hesapları ve diğer malvarlığı unsurlarının hukuki durumunun ayrı ayrı değerlendirilmesi gerekebilir.',
          ],
        },
        {
          slug: 'ceza-hukuku-nedir',
          category: 'CEZA HUKUKU',
          title: 'Ceza Hukuku Nedir?',
          time: '3 dk okuma',
          intro:
            'Ceza hukuku, toplum düzenini bozan ve suç teşkil eden fiilleri belirleyen, bu fiillere uygulanacak yaptırımları (ceza ve güvenlik tedbirleri) düzenleyen kamu hukuku dalıdır.',
          paragraphs: [
            'Temel amacı; kamu düzenini korumak, suç işlenmesini önlemek ve kişilerin hak ve özgürlüklerini güvence altına almaktır.',
            'Ceza yargılaması iki ana evreden oluşur. Soruşturma Evresi: Suç şüphesinin öğrenilmesiyle başlar. Cumhuriyet savcısının önderliğinde kolluk kuvvetleri (polis/jandarma) delilleri toplar. Şüphe yeterli seviyeye ulaşırsa iddianame düzenlenir; aksi halde takipsizlik (KYOK) kararı verilir.',
            'Kovuşturma Evresi: İddianamenin mahkeme tarafından kabul edilmesiyle başlar. Şüpheli artık "sanık" sıfatını alır. Yargılama yapılır, deliller tartışılır ve mahkeme bir hüküm (beraat, ceza vb.) verir.',
            "Türk Ceza Hukuku'nda yaptırımlar Hapis Cezası ve Adli Para Cezası olmak üzere iki ana gruba ayrılır. Güvenlik Tedbirleri: Belli haklardan yoksun bırakılma, çocuklara özgü tedbirler veya akıl hastalarına özgü tedavi süreçleri gibi amaç odaklı yaptırımlardır.",
          ],
        },
        {
          slug: 'aihm-basvurulari-ve-yeniden-yargilama',
          category: 'İNSAN HAKLARI HUKUKU',
          title:
            'AİHM Başvuruları ve AİHM Kararları Sonrasında Yeniden Yargılama',
          time: '4 dk okuma',
          intro:
            "Avrupa İnsan Hakları Mahkemesi'ne (AİHM) bireysel başvuru, Avrupa İnsan Hakları Sözleşmesi (AİHS) ile güvence altına alınan temel hak ve özgürlüklerin ulusal hukukta etkili biçimde korunamadığı durumlarda başvurulabilecek uluslararası nitelikte bir insan hakları denetim mekanizmasıdır.",
          paragraphs: [
            "Bununla birlikte AİHM, ulusal mahkemelerin üzerinde yer alan bir temyiz veya istinaf mercii değildir. Mahkemenin temel işlevi, taraf devletlerin Sözleşme'den doğan yükümlülüklerine uyup uymadığını denetlemektir.",
            "Bu nedenle AİHM'e başvuru sürecinin en önemli özelliklerinden biri, başvurucunun öncelikle iç hukuk yollarını tüketmiş olmasıdır. AİHS m. 35 uyarınca Mahkeme, kural olarak ancak iç hukuk yollarının tüketilmesinden sonra yapılan başvuruları inceleyebilir. AİHM'in güncel kabul edilebilirlik rehberinde de iç hukuk yollarının tüketilmesi ilkesinin, ulusal makamların ileri sürülen ihlali önleme veya giderme imkânına sahip olmasını sağlamak amacı taşıdığı belirtilmektedir.",
            'Bu sistemin doğal sonucu olarak AİHM başvurusu ile AİHM kararı sonrasında gündeme gelen yeniden yargılama kurumu birbirinden ayrılmalıdır. İlkinde amaç, uluslararası düzeyde ihlal tespitinin sağlanması iken; ikincisinde amaç, tespit edilen ihlalin ulusal hukuk düzeninde ve somut başvurucu bakımından giderilmesidir.',
            'Sonuç olarak AİHM başvurusu, yalnızca uluslararası düzeyde bir ihlal tespiti elde etme aracı olarak değil; gerekli koşulların oluşması halinde, ulusal hukukta ihlalin sonuçlarının ortadan kaldırılmasına yönelik bir sürecin başlangıcı olarak da değerlendirilmelidir. Özellikle ceza yargılamalarında AİHM kararının gerekçesi ile CMK m. 311 hükmü arasındaki bağlantının doğru kurulması, yeniden yargılama talebinin başarı şansını doğrudan etkileyen en önemli hukuki unsurlardan biridir.',
          ],
        },
      ],
    },
    region: {
      eyebrow: '05 / NEVŞEHİR VE İLÇELERİ',
      heading: ['Kapadokya’nın kalbinde,', 'her ilçeye yakın.'],
      body: 'Büromuz, Kapadokya’nın ortasında, Nevşehir Merkez’de bulunuyor. Avanos’tan Kozaklı’ya, Ürgüp’ten Derinkuyu’ya kadar Nevşehir’in her ilçesinden gelen hukuki talepleri aynı dikkatle dinliyoruz. İlk değerlendirmeyi telefonla yapabilir, yüz yüze görüşmeyi büromuzda planlayabiliriz.',
      districts: [
        'Merkez',
        'Acıgöl',
        'Avanos',
        'Derinkuyu',
        'Gülşehir',
        'Hacıbektaş',
        'Kozaklı',
        'Ürgüp',
      ],
      note: 'Tek büromuz Nevşehir Merkez’dedir; ilçelerde şube veya irtibat ofisimiz bulunmamaktadır.',
      photoAlt:
        'Kapadokya’da peribacaları ve vadilerin üzerinde süzülen sıcak hava balonları',
    },
    faq: {
      eyebrow: '06 / SIKÇA SORULAN SORULAR',
      heading: ['Aklınızdaki sorular,', 'kısa yanıtlar.'],
      intro:
        'Büromuza ulaşmadan önce en sık merak edilen konuları sizin için derledik.',
      items: [
        {
          q: 'Görüşme için nasıl randevu alabilirim?',
          a: 'Bizi telefonla arayabilir, aynı numaraya WhatsApp’tan yazabilir ya da e-posta gönderebilirsiniz. Görüşmenin günü, saati ve büroda mı yoksa telefonla mı yapılacağı ilk temasta birlikte belirlenir.',
        },
        {
          q: 'İfadeye çağrıldım; avukatla gitmem gerekir mi?',
          a: 'Kolluk veya savcılıkta ifade verirken avukat yardımından yararlanma ve susma hakkınız vardır; bu haklar ifade alınmadan önce size hatırlatılmak zorundadır. Bazı durumlarda avukat bulunması zaten zorunludur. İfadeye gitmeden önce bir avukatla görüşmek, hakkınızdaki iddiayı ve vereceğiniz cevapların sonuçlarını anlamanıza yardımcı olur.',
        },
        {
          q: 'Kira artışı ya da tahliye konusunda anlaşmazlık yaşıyorum; nereden başlamalıyım?',
          a: 'Önce kira sözleşmenizi, ödeme dekontlarınızı ve taraflar arasındaki yazışmaları bir araya getirin. İhtarname, kira tespit veya tahliye davası gibi yollardan hangisinin uygun olduğu; sözleşmenin süresine ve somut duruma göre değişir. Kira uyuşmazlıklarının çoğunda dava açmadan önce arabulucuya başvurmak zorunludur; bu aşamayı da birlikte planlıyoruz.',
        },
        {
          q: 'Görüşmeye gelirken yanımda neler olmalı?',
          a: 'Kimliğinizle birlikte konuyla ilgili elinizdeki belgeleri getirmeniz yeterlidir: sözleşmeler, tapu veya kira belgeleri, size ulaşan tebligatlar, mahkeme ya da savcılık evrakı ve varsa dosya numarası. Süreli bir tebligat aldıysanız tebliğ tarihini mutlaka belirtin; bazı itiraz ve başvuru süreleri çok kısadır.',
        },
        {
          q: 'Ürgüp, Avanos ya da başka bir ilçede yaşıyorum; büroya gelmem gerekir mi?',
          a: 'İlk değerlendirmeyi telefonla yapabilir, belgelerinizi daha sonra paylaşabilirsiniz. Nevşehir’in tüm ilçelerinden gelen talepleri karşılıyoruz; yüz yüze görüşmeler ise Nevşehir Merkez’deki büromuzda yapılır.',
        },
        {
          q: 'Avukatlık ücreti nasıl belirleniyor?',
          a: 'Ücret; işin türüne, kapsamına ve gerektireceği emeğe göre belirlenir ve Türkiye Barolar Birliği’nin her yıl yayımladığı Avukatlık Asgari Ücret Tarifesi’nin altında olamaz. Ücret ve ödeme koşulları, çalışmaya başlamadan önce yazılı olarak netleştirilir.',
        },
        {
          q: 'WhatsApp’tan yazarken nelere dikkat etmeliyim?',
          a: 'İlk mesajınızda adınızı, konunun kısa bir özetini ve varsa yaklaşan bir süre ya da duruşma tarihini yazmanız yeterlidir. Kimlik fotoğrafı, sağlık raporu gibi hassas belgeleri veya dosyanın tamamını göndermeden önce, belgelerin nasıl paylaşılacağını büromuzla netleştirmenizi öneririz.',
        },
      ],
    },
    contact: {
      eyebrow: '07 / İLETİŞİM',
      heading: ['Bir konuşmayla', 'başlayalım.'],
      linkText: 'Hukuki sürecinizi birlikte değerlendirelim',
      officeName: 'DİLER HUKUK & DANIŞMANLIK',
      officeTagline: 'Hukuki danışmanlık & temsil',
      email: 'avdenizdiler@yandex.com',
      phone: '0 506 560 03 50',
      emailLabel: 'E-posta',
      phoneLabel: 'Telefon',
      addressLines: [
        'Herikli Mah. Mustafa Parmaksız Cd. No:29/7 (Doğa İş Merkezi)',
        'Merkez / NEVŞEHİR',
      ],
      mapQuery: 'Doğa İş Merkezi, Mustafa Parmaksız Cd. No:29, Nevşehir',
      mapTitle: 'Büro konumu — Google Haritalar',
      mapOpen: 'Google Haritalar’da aç',
      attorneyLabel: 'Avukat',
      attorneyName: 'Av. Deniz DİLER',
      barLabel: 'Baro',
      barName: 'Nevşehir Barosu',
      registryLabel: 'Sicil No',
      registryNo: '545',
      whatsappLabel: 'WhatsApp',
      whatsappAria: 'WhatsApp üzerinden yazın',
      whatsappMessage:
        'Merhaba, görüşme talebim hakkında bilgi almak istiyorum.',
      kvkkLabel: 'KVKK Aydınlatma Metni',
      kvkkHref: 'https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-',
    },
    footer: {
      homeAria: 'Başa dön',
      logoAlt: 'Diler Hukuk & Danışmanlık logosu',
      nav: [
        { label: 'Hakkımızda', href: '/#hakkimizda' },
        { label: 'Çalışma Alanlarımız', href: '/#uzmanlik' },
        { label: 'Nevşehir ve İlçeleri', href: '/#nevsehir' },
        { label: 'SSS', href: '/#sss' },
        { label: 'İletişim', href: '/#iletisim' },
        { label: 'Başa dön ↑', href: '#' },
      ],
      copyright: '© 2026 Diler Hukuk & Danışmanlık.',
      tagline: 'Hukuk · Strateji · Güven',
    },
    common: { close: 'Kapat ×' },
  },
  en: {
    meta: {
      title: 'Diler Law & Consultancy | Law Firm in Nevşehir',
      description:
        'Legal counsel and representation in Nevşehir, Türkiye: inheritance, expropriation, foreigners’ law, real estate, criminal, family, commercial and labor law. Diler Law & Consultancy.',
      skipLink: 'Skip to content',
    },
    header: {
      homeAria: 'Diler Law homepage',
      nav: [
        { label: 'About Us', id: 'hakkimizda' },
        { label: 'Practice Areas', id: 'uzmanlik' },
        { label: 'Our Approach', id: 'yaklasim' },
        { label: 'Insights', id: 'yayinlar' },
        { label: 'FAQ', id: 'sss' },
      ],
      menuOpen: 'Close −',
      menuClosed: 'Menu +',
      mainMenuAria: 'Main menu',
      contact: 'Contact',
      langLabel: 'Language selection',
    },
    hero: {
      ariaLabel: 'Diler Law & Consultancy',
      eyebrow: 'NEVŞEHİR ATTORNEY · LAW & CONSULTANCY',
      heading: ['Justice is never', 'left to chance.'],
      scrollCue: 'Scroll to explore',
      note: 'IT ALL STARTS WITH TAKING A STAND.',
    },
    manifesto: {
      eyebrow: '01 / DİLER LAW',
      heading: ['Att. Deniz DİLER', 'Founding Attorney'],
      paragraphs: [
        'Born in Çankaya, Ankara in 1998, Att. Deniz DİLER completed primary and secondary education in Nevşehir. After attending Avanos Mehmet Akif Ersoy Middle School and Altınyıldız College, Diler spent the first years of high school at Nevşehir Merkez Anatolian High School and completed the 12th grade at Final Temel High School, graduating from there.',
        'Att. Diler began legal studies at Selçuk University Faculty of Law in 2017 and graduated on 9 August 2021. After successfully completing the statutory legal internship, Diler obtained a licence to practise on 15 December 2022 and began independent practice as a member of the Nevşehir Bar Association.',
        'At Diler Law & Consultancy, which Diler founded, clients receive qualified legal representation and counsel across core areas of law — chiefly Criminal Law and Lease Law, as well as Family Law, Real Estate Disputes and corporate advisory. The practice is carried out from the firm’s Nevşehir-based office, without compromise on the principles of integrity, transparency and the rule of law.',
      ],
      photoAlt:
        'Diler Law & Consultancy attorney in robes, seated at the office desk',
      facts: [
        { value: '5+', label: 'Years of experience' },
        { value: '100+', label: 'Cases concluded' },
        { value: '10+', label: 'Corporate clients' },
      ],
    },
    expertise: {
      eyebrow: '02 / PRACTICE AREAS',
      heading: ['Different matters.', 'One standard of care.'],
      intro:
        'We understand your needs and bring the same care and strategic perspective to every field.',
      areas: [
        {
          title: 'Inheritance Law',
          description:
            'Legal support on certificates of inheritance, wills, waiver of inheritance, disclaimer of inheritance, partition (izale-i şüyu) actions and related matters.',
        },
        {
          title: 'Expropriation Law',
          description:
            'Legal representation in proceedings such as determination and registration of expropriation compensation, annulment of expropriation, de facto seizure, and urgent expropriation actions.',
        },
        {
          title: 'Foreigners’ Law',
          description:
            'Advisory services on citizenship applications, residence and work permits, deportation decisions, and international and temporary protection matters.',
        },
        {
          title: 'Real Estate Law',
          description:
            'Contract and dispute management in real property transactions, lease relationships, and real estate projects.',
        },
        {
          title: 'Criminal Law',
          description:
            'Meticulous case review and defense preparation at every stage of the investigation and prosecution process.',
        },
        {
          title: 'Family Law',
          description:
            'Legal support in divorce, alimony, division of marital property, custody, and parentage cases.',
        },
        {
          title: 'Commercial and Corporate Law',
          description:
            'Legal support attuned to your business dynamics, from the formation of commercial relationships through to dispute resolution. Comprehensive advisory on company formation, corporate governance, partnership relations, and contract processes.',
        },
        {
          title: 'Labor Law',
          description:
            'A preventive legal approach to employer-employee relations, employment contracts, and labor disputes.',
        },
      ],
    },
    approach: {
      eyebrow: '03 / OUR APPROACH',
      heading: ['The right questions.', 'A solid roadmap.'],
      intro: 'Clarity, care, and resolve in every step we take together.',
      steps: [
        {
          n: '01',
          title: 'Analysis',
          quote:
            'Every legal process begins with thorough review and an accurate diagnosis.',
          body: 'We meticulously examine every dimension of the dispute, along with its risks and opportunities, in light of concrete evidence and current case law.',
        },
        {
          n: '02',
          title: 'Strategy',
          quote:
            'The right steps are taken with a plan that leads to the goal.',
          body: 'Based on the findings from our analysis, we design bespoke legal roadmaps that lead our clients to their goals by the fastest and safest route.',
        },
        {
          n: '03',
          title: 'Representation',
          quote:
            'We defend our clients’ rights with determination and unwavering commitment to ethical principles.',
          body: 'We competently apply the strategy we have set both at the negotiating table and before the courts, protecting your rights to the fullest extent.',
        },
      ],
    },
    publications: {
      eyebrow: '04 / INSIGHTS',
      heading: 'On the law.',
      intro: 'Articles & insights from the world of law',
      note: 'This article is provided for general information only; it is not a legal assessment of any specific matter and does not constitute legal advice.',
      back: 'All publications',
      articles: [
        {
          slug: 'miras-hukuku-nedir',
          category: 'INHERITANCE LAW',
          title: 'What Is Inheritance Law?',
          time: '4 min read',
          intro:
            'Inheritance law is the branch of law that governs how a deceased person’s assets, rights, and debts pass to their heirs.',
          paragraphs: [
            'Who inherits and in what proportions, the rights of heirs, wills, the distribution of the estate, and disputes among heirs are among the core subjects of this field.',
            'The certificate of inheritance is an important document for determining heirship status. This document shows who the heirs are and their respective shares. Where there is more than one heir, the estate may be divided among them. During distribution, the legal status of real property, bank accounts, company shares, vehicles, and other assets may need to be assessed separately.',
            'When heirs cannot reach an agreement, legal remedies concerning the distribution of the estate may come into play. The testator’s freedom to dispose of their estate is not unlimited; under conditions set out by law, certain heirs are entitled to a reserved share.',
            'An estate may consist not only of assets but, in certain cases, of debts as well. It is therefore important for heirs to be informed about the deceased’s debts and the overall state of the estate. The law sets out specific time limits and procedures for disclaiming an inheritance. Particularly where an estate may be over-indebted, a legal assessment must be made with careful attention to these deadlines.',
            'Where more than one person jointly holds rights over movable or immovable property, the co-ownership among them cannot always be terminated by agreement. In such cases, one legal remedy available to a co-owner is an action for partition. A partition action aims to terminate the co-ownership of property held in shared or joint ownership and to enable each co-owner to receive the value corresponding to their share.',
            'Partition may first be achieved through an agreement among the co-owners. Where agreement is not possible, recourse may be had to the courts. Depending on the specifics of the case and the nature of the property, the court may order partition either in kind or through sale. During the proceedings, numerous factors are assessed, including the nature of the property, the shares of the co-owners, whether the property can be divided, and whether its economic value can be preserved.',
            'Where the sale of the property is ordered, carrying out the sale and distributing the proceeds among the co-owners in proportion to their shares are key stages of the process.',
          ],
        },
        {
          slug: 'kamulastirma-hukuku-nedir',
          category: 'EXPROPRIATION LAW',
          title: 'What Is Expropriation Law?',
          time: '7 min read',
          intro:
            'Expropriation law is the branch of law that governs the process by which the state or public legal entities acquire ownership of privately owned real property for a public purpose, in exchange for payment of compensation.',
          paragraphs: [
            "Expropriation, frequently encountered in road, hospital, school, energy transmission, urban regeneration, and infrastructure projects, is of great importance as it directly affects individuals' property rights. In Turkey, expropriation proceedings are primarily carried out under Article 46 of the Constitution and Law No. 2942 on Expropriation.",
            'Legal Basis for Expropriation: Under the Constitution, the state may expropriate privately owned real property where required by the public interest. However, exercising this authority requires that certain conditions be fully satisfied. Although expropriation is a unilateral administrative act, it constitutes an interference with the right to property and is therefore subject to strict judicial review.',
            'What Are the Conditions for Expropriation?: For a property to be lawfully expropriated, the following conditions must be met: a public interest decision must have been made, the expropriation must be carried out by the competent administrative authority, the compensation must be determined at the property’s true value, the compensation must be paid to the rightful owner, and the procedures prescribed by law must be followed. If any of these conditions is missing, the expropriation may be subject to annulment. For this reason, it is important that these processes be conducted with professional legal support.',
            'How Does the Expropriation Process Work?: The expropriation process generally consists of the following stages: the relevant administrative authority adopts a public interest decision; the property to be expropriated is identified and its land registry records are examined; the administration determines the value of the property and negotiates a purchase with the owner; if the parties fail to reach an agreement, the administration files an action for determination of compensation and registration before the Civil Court of First Instance; and, upon payment of the compensation determined by the court, the property is registered in the name of the administration.',
            'What Is Urgent Expropriation?: Urgent expropriation is an exceptional method applied where the public interest cannot tolerate delay. It typically arises in energy projects, disaster situations, and major infrastructure investments. Under this method, the administration may take rapid possession of the property by court order. However, urgent expropriation is likewise subject to judicial review, and property owners retain the right to bring legal action.',
            'De Facto Seizure Actions: "De facto (unauthorized) seizure" occurs when the administration physically interferes with a property without carrying out any expropriation procedure. In such cases, the property owner may pursue legal remedies such as a compensation claim, a claim for payment, or an action to prevent the interference. De facto seizure actions are among the most commonly encountered administrative law disputes in practice.',
            'Why Is Legal Support Important in Expropriation Cases?: Expropriation proceedings involve technically and legally complex processes. Having the process followed by an expert lawyer is of great importance for determining the property’s true value, identifying procedural irregularities, and preventing loss of rights. Obtaining professional legal support, particularly in compensation-increase actions, expropriation annulment actions, urgent expropriation proceedings, and de facto seizure actions, ensures the effective protection of property rights.',
            'Conclusion: Expropriation law is an important field that seeks to strike a balance between the public interest and individuals’ property rights. The lawfulness of the actions taken during the expropriation process is of great importance in ensuring that property owners do not suffer a loss of rights. For this reason, every stage of the expropriation process should be carefully assessed, and expert legal support should be obtained where necessary.',
          ],
        },
        {
          slug: 'yabancilar-hukuku-nedir',
          category: 'FOREIGNERS’ LAW',
          title: 'What Is Foreigners’ Law?',
          time: '6 min read',
          intro:
            'Foreigners’ law is the branch of law that governs the rights, obligations, and legal status within a country of persons who are not citizens of that state.',
          paragraphs: [
            "In Turkey, foreigners' law covers many important matters such as residence permits, work permits, deportation procedures, citizenship applications, and international protection processes. The rise in recent years in the number of foreign nationals living in Turkey has significantly increased the need for legal advice in this field. Incomplete or erroneous actions during application processes, in particular, can lead to serious loss of rights.",
            "Scope of Foreigners' Law in Turkey: The core rules governing foreigners' law in Turkey are set out primarily in Law No. 6458 on Foreigners and International Protection, along with various other legislative provisions. Within this framework, foreign nationals' entry into and exit from Turkey, residence permits, work permits, deportation decisions, restriction codes, citizenship applications, and international and temporary protection procedures are all subject to legal oversight.",
            'Work Permit Applications: Foreign nationals wishing to work in Turkey are required to obtain a work permit. Work permit applications are processed by the Ministry of Labor and Social Security. Applications may be rejected due to missing documents, procedural non-compliance, or failure to meet company criteria. For this reason, it is important that work permit processes be conducted with professional legal support.',
            'Deportation Decisions and Restriction Codes: Foreign nationals may be subject to a deportation decision for various reasons. Restriction codes, which amount to an entry ban, may also be applied. Reasons such as visa violations, unauthorized work, grounds of public order, or the use of forged documents can, in particular, lead to deportation proceedings. However, not every deportation decision is lawful; it is possible to bring an annulment action against such administrative acts and to request a stay of execution.',
            'Turkish Citizenship Applications: Foreign nationals meeting certain conditions may apply for Turkish citizenship. Citizenship applications can be made through investment, through marriage, or under exceptional citizenship provisions. The process may be prolonged due to incomplete documentation or security background checks. For this reason, the legal process should be carefully followed with the assistance of a lawyer.',
            'Why Is Legal Support Important in Foreigners’ Law?: Procedural errors in foreigners’ law matters can lead to serious consequences such as the refusal of a residence permit, a deportation decision, or an entry ban. For this reason, having application and litigation processes carried out with the support of a lawyer specialized in this field is of great importance for preventing loss of rights. In particular, preparing administrative applications, conducting litigation, and correctly using objection mechanisms all require professional legal knowledge.',
          ],
        },
        {
          slug: 'gayrimenkul-hukuku-nedir',
          category: 'REAL ESTATE LAW',
          title: 'What Is Real Estate Law?',
          time: '4 min read',
          intro:
            'Real estate assets can give rise to significant legal consequences in terms of purchase, sale, leasing, co-ownership, inheritance, title deed transactions, and disputes.',
          paragraphs: [
            'For this reason, before carrying out any transaction relating to a property, it is of great importance to carefully assess its legal status and the rights of the parties involved. Real estate law is a broad field covering transactions related to the ownership, use, and transfer of real property, as well as disputes arising from such transactions.',
            'In real estate law, matters such as property ownership and title deed records, sale and transfer transactions, lease relationships, co-ownership, condominium ownership, zoning applications, and disputes arising from real property frequently come up. Reviewing the title deed record, identifying encumbrances and restrictions on the property such as mortgages, liens, or usufruct rights, and legally assessing the sale transaction are important for carrying out real estate transactions securely.',
            'Where a property is jointly owned by more than one person, disputes may arise among the co-owners regarding its use, management, or division. In such cases, partition actions, title deed disputes, or other legal proceedings related to ownership may come into play.',
            'Rental and Eviction Disputes: Lease relationships are one of the important areas of real estate law. Rent amounts, the termination of lease agreements, eviction, rent receivables, and the parties’ contractual rights and obligations can all give rise to various disputes.',
            'Eviction of the leased property is one of the most common legal processes relating to the termination of a lease relationship. Eviction proceedings may arise where the tenant fails to pay rent, the term of the lease expires, or other statutory grounds for eviction occur. In the eviction process, it is of great importance to correctly identify the ground for eviction and to comply with the procedures and time limits prescribed by law.',
          ],
        },
        {
          slug: 'aile-hukuku-nedir',
          category: 'FAMILY LAW',
          title: 'What Is Family Law?',
          time: '4 min read',
          intro:
            'Family law is the branch of law that governs marriage, divorce, alimony, custody, division of property, and the legal relationships among family members.',
          paragraphs: [
            'Given the nature of family relationships, disputes in this field must be handled carefully, both from a legal and a personal standpoint.',
            'The Divorce Process: Where the continuation of the marital union is no longer possible, the parties may seek a divorce. Whether the divorce is contested or uncontested can affect how the process unfolds and the steps the parties must take. The divorce process may involve not only the dissolution of the marriage itself but also a range of other matters, such as alimony, custody, personal contact, material and moral compensation, and division of property.',
            'Custody and Children’s Rights: In deciding which parent is granted custody of the children in the event of divorce or separation, the primary criterion is the best interests of the child. The child’s age, needs, the parties’ living conditions, and other concrete circumstances are assessed together. Arrangements may also be made for personal contact between the child and the parent who is not granted custody.',
            'Alimony: In family law, alimony is an important legal institution intended to meet the economic needs of the parties and their children. Interim, child support, poverty, and assistance alimony may arise under different circumstances. In assessing alimony claims, the parties’ economic and social circumstances, together with the specific features of the case, are taken into account.',
            'Division of Property: With the dissolution of the marriage, the liquidation of the matrimonial property regime between the spouses may come into play. Which property regime governs the assets acquired during the marriage, and the spouses’ rights over those assets, are determined according to the circumstances of the specific case. In disputes over division of property, the legal status of real property, vehicles, bank accounts, and other assets may need to be assessed separately.',
          ],
        },
        {
          slug: 'ceza-hukuku-nedir',
          category: 'CRIMINAL LAW',
          title: 'What Is Criminal Law?',
          time: '3 min read',
          intro:
            'Criminal law is a branch of public law that defines acts which disturb public order and constitute offenses, and that regulates the sanctions (penalties and security measures) applicable to those acts.',
          paragraphs: [
            'Its primary purpose is to protect public order, prevent the commission of offenses, and safeguard individuals’ rights and freedoms.',
            'Criminal proceedings consist of two main stages. The Investigation Stage: This begins upon learning of a suspected offense. Under the direction of the public prosecutor, law enforcement (police/gendarmerie) gathers evidence. If the level of suspicion is sufficient, an indictment is prepared; otherwise, a decision of non-prosecution is issued.',
            'The Prosecution Stage: This begins once the indictment is accepted by the court. The suspect then acquires the status of "defendant." The trial is conducted, the evidence is examined, and the court renders a judgment (acquittal, conviction, etc.).',
            'Under Turkish criminal law, sanctions fall into two main categories: imprisonment and judicial fines. Security Measures: These are purpose-oriented sanctions such as deprivation of certain rights, measures specific to minors, or treatment processes specific to persons with mental illness.',
          ],
        },
        {
          slug: 'aihm-basvurulari-ve-yeniden-yargilama',
          category: 'HUMAN RIGHTS LAW',
          title: 'ECtHR Applications and Retrial Following ECtHR Judgments',
          time: '4 min read',
          intro:
            'An individual application to the European Court of Human Rights (ECtHR) is an international human rights review mechanism available where the fundamental rights and freedoms guaranteed by the European Convention on Human Rights (ECHR) cannot be effectively protected under domestic law.',
          paragraphs: [
            'That said, the ECtHR is not an appellate or cassation body sitting above domestic courts. The Court’s core function is to review whether states parties comply with their obligations under the Convention.',
            'For this reason, one of the most important features of the ECtHR application process is that the applicant must first have exhausted domestic remedies. Under Article 35 of the ECHR, the Court may, as a rule, only examine applications made after domestic remedies have been exhausted. The Court’s current admissibility guide likewise states that the exhaustion-of-domestic-remedies rule is intended to afford the national authorities the opportunity to prevent or put right the alleged violation.',
            'As a natural consequence of this system, an ECtHR application must be distinguished from the retrial mechanism that comes into play following an ECtHR judgment. The purpose of the former is to obtain a finding of violation at the international level, whereas the purpose of the latter is to remedy the violation found, within the domestic legal order and for the specific applicant.',
            'In conclusion, an application to the ECtHR should be regarded not merely as a means of obtaining a finding of violation at the international level, but also, where the necessary conditions are met, as the starting point of a process aimed at eliminating the consequences of the violation under domestic law. In criminal proceedings in particular, correctly establishing the link between the reasoning of the ECtHR judgment and Article 311 of the Code of Criminal Procedure (CMK) is one of the most important legal factors directly affecting the likelihood of success of a retrial request.',
          ],
        },
      ],
    },
    region: {
      eyebrow: '05 / NEVŞEHİR & DISTRICTS',
      heading: ['In the heart of Cappadocia,', 'close to every district.'],
      body: 'Our office is in central Nevşehir, in the middle of Cappadocia. From Avanos to Kozaklı and from Ürgüp to Derinkuyu, we give legal enquiries from every district of the province the same attention. An initial assessment can be made by phone, and in-person meetings can be arranged at our office.',
      districts: [
        'Merkez',
        'Acıgöl',
        'Avanos',
        'Derinkuyu',
        'Gülşehir',
        'Hacıbektaş',
        'Kozaklı',
        'Ürgüp',
      ],
      note: 'Our only office is in central Nevşehir; we have no branch or liaison office in the districts.',
      photoAlt:
        'Hot air balloons drifting over the fairy chimneys and valleys of Cappadocia',
    },
    faq: {
      eyebrow: '06 / FREQUENTLY ASKED QUESTIONS',
      heading: ['Your questions,', 'brief answers.'],
      intro:
        'We have gathered the topics people most often ask about before contacting our office.',
      items: [
        {
          q: 'How can I book a consultation?',
          a: 'You can call us, message the same number on WhatsApp or send an email. The day and time of the meeting, and whether it takes place at the office or by phone, are agreed at first contact.',
        },
        {
          q: 'I have been summoned to give a statement; do I need a lawyer with me?',
          a: 'When giving a statement to the police or the public prosecutor, you have the right to legal assistance and the right to remain silent, and you must be reminded of these rights before the statement is taken. In some cases the presence of a lawyer is mandatory. Speaking with a lawyer beforehand helps you understand the allegation against you and the consequences of your answers.',
        },
        {
          q: 'I am in a dispute over a rent increase or an eviction; where should I start?',
          a: 'First gather your lease, payment receipts and any correspondence between the parties. Whether a formal notice, a rent determination action or an eviction action is the right route depends on the term of the lease and the specific circumstances. For most rental disputes, applying to a mediator is mandatory before filing a lawsuit; we plan that stage with you as well.',
        },
        {
          q: 'What should I bring to the meeting?',
          a: 'Bring your ID together with any documents related to the matter: contracts, title deed or lease documents, notifications you have received, court or prosecution papers and the case number if there is one. If you have received a notification with a deadline, be sure to mention the date it was served; some objection and application periods are very short.',
        },
        {
          q: 'I live in Ürgüp, Avanos or another district; do I need to come to the office?',
          a: 'The initial assessment can be made by phone and your documents shared afterwards. We take on matters from every district of Nevşehir; in-person meetings are held at our office in central Nevşehir.',
        },
        {
          q: 'How are attorney fees determined?',
          a: 'Fees depend on the type and scope of the work and the effort it requires, and cannot be lower than the Minimum Attorney Fee Tariff published annually by the Union of Turkish Bar Associations. Fees and payment terms are agreed in writing before the work begins.',
        },
        {
          q: 'What should I keep in mind when messaging on WhatsApp?',
          a: 'In your first message, your name, a brief summary of the matter and any upcoming deadline or hearing date are enough. Before sending sensitive documents such as ID photos or medical reports, or the whole case file, we recommend agreeing with our office on how documents will be shared.',
        },
      ],
    },
    contact: {
      eyebrow: '07 / CONTACT',
      heading: ['Let’s start with', 'a conversation.'],
      linkText: 'Let’s assess your legal matter together',
      officeName: 'DİLER LAW & CONSULTANCY',
      officeTagline: 'Legal counsel & representation',
      email: 'avdenizdiler@yandex.com',
      phone: '0 506 560 03 50',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      addressLines: [
        'Herikli Mah. Mustafa Parmaksız Cd. No:29/7 (Doğa İş Merkezi)',
        'Merkez / Nevşehir, Türkiye',
      ],
      mapQuery: 'Doğa İş Merkezi, Mustafa Parmaksız Cd. No:29, Nevşehir',
      mapTitle: 'Office location — Google Maps',
      mapOpen: 'Open in Google Maps',
      attorneyLabel: 'Attorney',
      attorneyName: 'Att. Deniz DİLER',
      barLabel: 'Bar Association',
      barName: 'Nevşehir Bar Association',
      registryLabel: 'Registration No.',
      registryNo: '545',
      whatsappLabel: 'WhatsApp',
      whatsappAria: 'Message us on WhatsApp',
      whatsappMessage:
        'Hello, I would like some information about arranging a consultation.',
      kvkkLabel: 'KVKK Privacy Notice',
      kvkkHref: 'https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-',
    },
    footer: {
      homeAria: 'Back to top',
      logoAlt: 'Diler Law & Consultancy logo',
      nav: [
        { label: 'About Us', href: '/#hakkimizda' },
        { label: 'Practice Areas', href: '/#uzmanlik' },
        { label: 'Nevşehir & Districts', href: '/#nevsehir' },
        { label: 'FAQ', href: '/#sss' },
        { label: 'Contact', href: '/#iletisim' },
        { label: 'Back to top ↑', href: '#' },
      ],
      copyright: '© 2026 Diler Law & Consultancy.',
      tagline: 'Law · Strategy · Trust',
    },
    common: { close: 'Close ×' },
  },
};
