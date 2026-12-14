import type { SiteImage } from "./rooms";

/**
 * Bolu'da gezilecek yerler. Metinler genel kaynaklarda yer alan bilgilere dayanır;
 * yayına almadan önce müşteriyle birlikte gözden geçirilmesi önerilir.
 *
 * TODO(müşteri): her yer için villadan sürüş süresi (fromHotel) eklenecek.
 * Fotoğraflar açık lisanslıdır; "credit" bilgisi yer sayfasının altında gösterilir (lisans gereği kaldırılmamalı).
 */
export type Place = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  lede: string;
  fromHotel?: string;
  season: string;
  facts: { label: string; value: string }[];
  sections: { heading: string; body: string[] }[];
  tips: string[];
  images: SiteImage[];
  keywords: string[];
};

export const places: Place[] = [
  {
    slug: "kartalkaya",
    name: "Kartalkaya",
    metaTitle: "Kartalkaya Kayak Merkezi Rehberi: Sezon, Pistler, Ulaşım",
    metaDescription:
      "Kartalkaya kayak merkezi hakkında bilmeniz gerekenler: kayak sezonu, pistler, ulaşım, Köroğlu Dağları'nın hikâyesi ve Kartalkaya yakınında konaklama.",
    lede: "Köroğlu Dağları'nın yamacında, İstanbul ile Ankara'nın ortasında bir kayak merkezi. Kışın toz karıyla, yazın serin yaylalarıyla bilinir.",
    season: "Kayak sezonu genellikle aralık ortasından mart sonuna kadar sürer; kar durumuna göre değişir.",
    facts: [
      { label: "Konum", value: "Köroğlu Dağları, Bolu" },
      { label: "Bolu merkeze", value: "Yaklaşık 40 km" },
      { label: "En iyi zaman", value: "Ocak – şubat" },
      { label: "Ne için", value: "Kayak, snowboard, kış yürüyüşü" },
    ],
    sections: [
      {
        heading: "Köroğlu Dağları ve bir efsane",
        body: [
          "Kartalkaya'nın bulunduğu sıradağlar adını, Bolu Beyi'ne kafa tutan halk kahramanı Köroğlu'ndan alır. Destana göre Köroğlu bu dağlarda yaşamış, Çamlıbel'deki kalesinden Bolu Beyi'ne meydan okumuştur. Bölgede pek çok tepe, yayla ve köy adı bu hikâyeye bağlanır.",
          "Bugün aynı yamaçlar, ladin ve sarıçam ormanlarının arasından açılan pistleriyle Türkiye'nin en çok bilinen kayak merkezlerinden birine ev sahipliği yapıyor.",
        ],
      },
      {
        heading: "Kayak ve snowboard",
        body: [
          "Pistler acemi, orta ve ileri seviyeye göre ayrılır; ilk kez kayak yapacaklar için eğitim alanları ve kayak okulları bulunur. Ekipman kiralama tesislerde yapılabilir.",
          "Kartalkaya'nın karı kuru ve hafif olmasıyla bilinir. Hafta sonları ve yarıyıl tatilinde yoğunluk artar; daha sakin bir gün için hafta içini tercih edebilirsiniz.",
        ],
      },
      {
        heading: "Nasıl gidilir",
        body: [
          "Bolu'ya İstanbul ve Ankara'dan otoyolla ulaşılır. Bolu'dan Kartalkaya yoluna sapıldıktan sonra yol dağa doğru tırmanır; kış aylarında zincir ya da kış lastiği bulundurmanız gerekir.",
          "Kar yağışlı günlerde yola çıkmadan önce yol durumunu kontrol edin.",
        ],
      },
    ],
    tips: [
      "Kış lastiği ve zincir mutlaka yanınızda olsun.",
      "Güneş gözlüğü ve güneş kremi unutmayın; karda güneş sert yansır.",
      "Pistlerin açık olup olmadığını sabah erkenden kontrol edin.",
    ],
    images: [
      { src: "/images/rehber/kartalkaya-kis.jpg", alt: "Kartalkaya'da karla kaplı kayak pisti ve teleski hattı", credit: { author: "Ozge Utan", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", source: "https://commons.wikimedia.org/wiki/File:Kartalkaya.jpg" } },
    ],
    keywords: ["Kartalkaya", "Kartalkaya kayak merkezi", "Bolu kayak", "Kartalkaya kiralık villa", "Köroğlu Dağları"],
  },
  {
    slug: "golcuk",
    name: "Gölcük",
    metaTitle: "Gölcük Tabiat Parkı Bolu: Yürüyüş, Piknik ve Gezi Rehberi",
    metaDescription:
      "Bolu Gölcük Tabiat Parkı gezi rehberi: göl çevresinde yürüyüş, piknik, mevsimlere göre Gölcük ve ulaşım bilgileri.",
    lede: "Bolu'ya en yakın kaçış. Ormanla çevrili küçük bir göl, çevresinde yürüyüş yolu ve her mevsim değişen renkler.",
    season: "Her mevsim açık. Sonbaharda yaprak renkleri, kışın karlı manzarası ile ayrı güzel.",
    facts: [
      { label: "Konum", value: "Bolu merkezin güneyi" },
      { label: "Bolu merkeze", value: "Yaklaşık 15 km" },
      { label: "En iyi zaman", value: "Ekim – kasım" },
      { label: "Ne için", value: "Yürüyüş, piknik, fotoğraf" },
    ],
    sections: [
      {
        heading: "Gölcük'te bir gün",
        body: [
          "Gölcük Tabiat Parkı, Bolu şehir merkezine kısa bir sürüş mesafesinde, kayın ve meşe ağaçlarıyla çevrili bir göl etrafında kurulu. Gölün çevresini dolaşan yürüyüş yolu düz ve kolay; çocuklarla rahatça yürünebilir.",
          "Göl kenarındaki ahşap köşk, parkın en çok fotoğraflanan noktası. Piknik alanları ve kafeler gün boyu kalmayı kolaylaştırır.",
        ],
      },
      {
        heading: "Mevsimler",
        body: [
          "İlkbahar ve yazın serin bir orman havası, sonbaharda sarı ve kızılın her tonu, kışın ise donmuş göl yüzeyi ve karla kaplı ağaçlar. Gölcük her mevsim başka bir yer gibi görünür.",
        ],
      },
    ],
    tips: [
      "Hafta sonu öğleden sonra kalabalık olur; sabah erken gidin.",
      "Sonbaharda en iyi renkler ekim sonu ve kasım başında.",
      "Göl çevresinde yürüyüş için rahat ayakkabı yeterli.",
    ],
    images: [
      { src: "/images/rehber/golcuk-1.jpg", alt: "Gölcük Tabiat Parkı'nda göl kenarındaki ahşap köşk ve sonbahar renkleri", credit: { author: "Kindarcato", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Golcuk%2CBolu4.jpg" } },
      { src: "/images/rehber/golcuk-2.jpg", alt: "Kışın karla kaplı ağaçlar arasında Gölcük köşkü", credit: { author: "Omerograf", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Bolu_Golcuk.jpg" } },
    ],
    keywords: ["Gölcük Tabiat Parkı", "Bolu Gölcük", "Bolu gezilecek yerler", "Gölcük piknik"],
  },
  {
    slug: "abant",
    name: "Abant",
    metaTitle: "Abant Gölü Gezi Rehberi: Yürüyüş Parkuru, Mevsimler, Ulaşım",
    metaDescription:
      "Abant Gölü Tabiat Parkı gezi rehberi: göl çevresi yürüyüş parkuru, Abant alabalığı, fayton turları ve en iyi ziyaret zamanı.",
    lede: "Ormanla çevrili, yaklaşık 1300 metrede bir dağ gölü. Etrafında dolaşan yürüyüş yolu, Bolu'nun en sevilen gezi rotalarından biridir.",
    season: "Her mevsim. Kar yağdığında göl çevresi kartpostal gibi olur; yazın serin bir kaçış.",
    facts: [
      { label: "Konum", value: "Bolu merkezin güneybatısı" },
      { label: "Rakım", value: "Yaklaşık 1300 m" },
      { label: "En iyi zaman", value: "Sonbahar ve kış" },
      { label: "Ne için", value: "Göl çevresi yürüyüşü, fayton, fotoğraf" },
    ],
    sections: [
      {
        heading: "Bir heyelanın yarattığı göl",
        body: [
          "Abant Gölü, bir vadinin heyelanla önünün kapanması sonucu oluşmuş bir set gölüdür. Çevresi karaçam, sarıçam ve kayın ormanlarıyla kaplıdır ve göl, tabiat parkı olarak koruma altındadır.",
          "Gölde yaşayan Abant alabalığı yalnızca bu göle özgüdür; bu yüzden gölde avlanmak yasaktır.",
        ],
      },
      {
        heading: "Göl çevresinde yürüyüş",
        body: [
          "Gölün çevresini dolaşan yol yaklaşık 7 kilometredir ve büyük bölümü düzdür. Yürümek istemeyenler için göl çevresinde fayton ve at turları yapılır.",
          "Kışın göl kenarı karla kaplanır; yürüyüş yolu çoğu zaman açık kalır ama kaygan olabilir.",
        ],
      },
    ],
    tips: [
      "Göl çevresi yürüyüşü için yaklaşık iki saat ayırın.",
      "Kışın yol için kış lastiği gerekir.",
      "Hafta içi gidebilirseniz göl çok daha sakin.",
    ],
    images: [
      { src: "/images/rehber/abant-1.jpg", alt: "Sonbaharda Abant Gölü'nün havadan görünümü", credit: { author: "Eyeintheair", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Bolu_Abant_Tabiat_Park%C4%B1_Havadan_G%C3%B6r%C3%BCn%C3%BCm_Sonbahar_-_T%C3%BCrkiye.jpg" } },
      { src: "/images/rehber/abant-2.jpg", alt: "Abant Gölü çevresinde karlı manzara", credit: { author: "MUSTAFANURAL", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Snow_on_the_Lake_Abant.jpg" } },
    ],
    keywords: ["Abant Gölü", "Abant", "Abant yürüyüş parkuru", "Bolu Abant", "Bolu gezilecek yerler"],
  },
  {
    slug: "yedigoller",
    name: "Yedigöller",
    metaTitle: "Yedigöller Milli Parkı Rehberi: Göller, Sonbahar, Ulaşım",
    metaDescription:
      "Yedigöller Milli Parkı gezi rehberi: yedi gölün isimleri ve oluşumu, sonbaharda Yedigöller, kamp ve ulaşım bilgileri.",
    lede: "Ormanın içinde, birbirine akan yedi göl. Sonbaharda Türkiye'nin en çok fotoğraflanan yerlerinden biri.",
    season: "Mayıs – kasım arası en uygun dönem. Kışın kar nedeniyle yol kapanabilir.",
    facts: [
      { label: "Konum", value: "Bolu merkezin kuzeyi" },
      { label: "Statü", value: "Milli park (1965)" },
      { label: "En iyi zaman", value: "Ekim sonu – kasım başı" },
      { label: "Ne için", value: "Sonbahar renkleri, kamp, fotoğraf" },
    ],
    sections: [
      {
        heading: "Yedi göl, tek vadi",
        body: [
          "Yedigöller, eski heyelanların vadiyi farklı noktalardan kapatmasıyla oluşmuş, birbirine dere ve şelalelerle bağlanan yedi küçük gölden oluşur: Büyükgöl, Deringöl, Nazlıgöl, Seringöl, Sazlıgöl, İncegöl ve Küçükgöl.",
          "Alan 1965 yılında milli park ilan edildi. Kayın, gürgen, meşe ve ladin ormanlarıyla çevrili gölleri saatlerce yürüyerek dolaşabilirsiniz.",
        ],
      },
      {
        heading: "Sonbaharda Yedigöller",
        body: [
          "Ekim ortasından kasım başına kadar orman sarı, turuncu ve kızılın her tonuna bürünür; göllerin durgun yüzeyi bu renkleri ikiye katlar. Fotoğrafçılar için bu birkaç hafta yılın en kalabalık dönemidir.",
        ],
      },
      {
        heading: "Nasıl gidilir",
        body: [
          "Yedigöller'e Bolu merkezden kuzeye uzanan orman yoluyla ulaşılır. Yolun bir kısmı virajlı ve dar; kışın kar nedeniyle kapanabilir, bu yüzden aralık–nisan arasında yola çıkmadan önce durumu sorun.",
        ],
      },
    ],
    tips: [
      "Sonbaharda hafta sonu erken saatte varın; otopark dolar.",
      "Parkta yürüyüş için su geçirmez ayakkabı önerilir.",
      "Yolda yakıt alacak yer yok; depoyu Bolu'da doldurun.",
    ],
    images: [
      { src: "/images/rehber/yedigoller-1.jpg", alt: "Yedigöller'de sonbahar renklerinin göle yansıması", credit: { author: "A.Savin", license: "Free Art License", licenseUrl: "https://artlibre.org/licence/lal/en/", source: "https://commons.wikimedia.org/wiki/File:TR_Yedig%C3%B6ller_asv2021-10_img16.jpg" } },
      { src: "/images/rehber/yedigoller-2.jpg", alt: "Yedigöller'de göl üzerindeki iskele", credit: { author: "Elnur Ahmadov", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Yedig%C3%B6ller_Mill%C3%AE_Park%C4%B1_iskele_ve_yans%C4%B1ma.jpg" } },
    ],
    keywords: ["Yedigöller", "Yedigöller Milli Parkı", "Yedigöller sonbahar", "Bolu gezilecek yerler"],
  },
  {
    slug: "mudurnu",
    name: "Mudurnu",
    metaTitle: "Mudurnu Gezi Rehberi: Tarihi Konaklar, Saat Kulesi, Çarşı",
    metaDescription: "Mudurnu gezi rehberi: Osmanlı dönemi konakları, Saat Kulesi, Yıldırım Bayezid Camii, ilçede ne yenir ve ne zaman gidilir.",
    lede: "Ahşap konakları, ahilik geleneğini yaşatan çarşısı ve ağır akan temposuyla bir sakin şehir.",
    season: "Yıl boyu gidilir; yürüyüş için en rahat dönemler ilkbahar ve sonbahar.",
    facts: [
      {
        label: "Konum",
        value: "Mudurnu ilçesi, Bolu"
      },
      {
        label: "Bolu merkeze",
        value: "Yaklaşık 50 km"
      },
      {
        label: "Unvan",
        value: "Cittaslow (sakin şehir)"
      },
      {
        label: "Ne için",
        value: "Tarihi doku, çarşı, yerel lezzet"
      }
    ],
    sections: [
      {
        heading: "Çarşıda yarım gün",
        body: [
          "Çarşının çevresindeki eski evler, Saat Kulesi ve Yıldırım Bayezid Camii birbirine yürüme mesafesinde. Acele etmeden dolaşmak için en az yarım gün ayırın.",
          "Sofrada alabalık tava ve keşli erişte öne çıkar; kahvaltıda kızılcık reçelini denemeye değer."
        ]
      },
      {
        heading: "Yakındaki doğa durakları",
        body: [
          "Sülüklü Göl ve Akkaya Travertenleri ilçeye yakındır. Abant ile aynı güne de sığdırılabilir."
        ]
      }
    ],
    tips: [
      "Abant ile aynı günde planlayabilirsiniz.",
      "Konak ve müze saatleri mevsime göre değişebilir; gitmeden önce teyit edin."
    ],
    images: [
      {
        src: "/images/rehber/mudurnu-1.jpg",
        alt: "Mudurnu'da beyaz cepheli tarihi konak",
        credit: {
          author: "Dosseman",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          source: "https://commons.wikimedia.org/wiki/File:Mudurnu_june_2019_2844.jpg"
        }
      },
      {
        src: "/images/rehber/mudurnu-2.jpg",
        alt: "Mudurnu'nun vadideki evlerine yukarıdan bakış",
        credit: {
          author: "Dosseman",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          source: "https://commons.wikimedia.org/wiki/File:Mudurnu_june_2019_2825_panorama.jpg"
        }
      }
    ],
    keywords: [
      "Mudurnu",
      "Mudurnu gezilecek yerler",
      "Mudurnu konakları",
      "Bolu gezilecek yerler"
    ]
  },
  {
    slug: "goynuk",
    name: "Göynük",
    metaTitle: "Göynük Gezi Rehberi: Tarihi Evler, Zafer Kulesi, Uğut Tatlısı",
    metaDescription: "Göynük gezi rehberi: koruma altındaki konaklar, Akşemseddin Türbesi, Zafer Kulesi ve coğrafi işaretli uğut tatlısı.",
    lede: "Yamaca dizilmiş konaklarıyla, yürüyüş hızında keşfedilecek bir sakin şehir.",
    season: "İlkbahar ve yaz ayları; hafta içi daha sakin.",
    facts: [
      {
        label: "Konum",
        value: "Göynük ilçesi, Bolu"
      },
      {
        label: "Unvan",
        value: "Cittaslow (sakin şehir)"
      },
      {
        label: "Ne için",
        value: "Tarihi konaklar, türbe, çarşı"
      },
      {
        label: "Yöresel tat",
        value: "Uğut tatlısı"
      }
    ],
    sections: [
      {
        heading: "Konakların arasında",
        body: [
          "Günün büyük kısmı tarihi sokaklarda yürümekle, çarşıda oyalanmakla ve konak müzelerini gezmekle geçer. Akşemseddin Türbesi, Hacı Ali Paşa Konağı ve ilçeye tepeden bakan Zafer Kulesi başlıca duraklar."
        ]
      },
      {
        heading: "Uğut tatlısı",
        body: [
          "Çimlendirilmiş buğdaydan, şeker eklenmeden yapılan uğut tatlısı Göynük'e özgüdür ve coğrafi işaretlidir."
        ]
      }
    ],
    tips: [
      "Yürüyerek gezin; tarihi sokaklarda araç girişi kısıtlı olabilir.",
      "Mudurnu ile birlikte iki duraklı bir gün olarak planlayabilirsiniz."
    ],
    images: [
      {
        src: "/images/rehber/goynuk-1.jpg",
        alt: "Göynük'ün yamaca dizilmiş kırmızı çatılı evleri",
        credit: {
          author: "fatihset",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0",
          source: "https://commons.wikimedia.org/wiki/File:G%C3%B6yn%C3%BCk_-_panoramio_-_fatihset.jpg"
        }
      },
      {
        src: "/images/rehber/goynuk-2.jpg",
        alt: "Göynük Gazi Süleyman Paşa Camii'nin içi",
        credit: {
          author: "Engin Mutlu 58",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          source: "https://commons.wikimedia.org/wiki/File:Bolu_G%C3%B6yn%C3%BCk_Gazi_S%C3%BCleyman_Pa%C5%9Fa_Camii.jpg"
        }
      }
    ],
    keywords: [
      "Göynük",
      "Göynük gezilecek yerler",
      "uğut tatlısı",
      "Bolu gezilecek yerler"
    ]
  },
  {
    slug: "mengen",
    name: "Mengen",
    metaTitle: "Mengen Gezi Rehberi: Aşçılar İlçesi ve Aşçılık Festivali",
    metaDescription: "Mengen gezi rehberi: aşçılık geleneği, Uluslararası Mengen Aşçılık ve Turizm Festivali, ilçede ne yenir.",
    lede: "Aşçılığın ata mesleği sayıldığı ilçe. İyi bir öğle yemeği için yola çıkmaya değer.",
    season: "Festival için yaz sonu; yaylalar için yaz ayları.",
    facts: [
      {
        label: "Konum",
        value: "Mengen ilçesi, Bolu"
      },
      {
        label: "Bilinen yanı",
        value: "Aşçılık geleneği"
      },
      {
        label: "Festival",
        value: "1981'den beri, yaz sonu"
      },
      {
        label: "Ne için",
        value: "Yemek, yayla, köy manzarası"
      }
    ],
    sections: [
      {
        heading: "Saray mutfağına uzanan gelenek",
        body: [
          "Mengenli aşçıların geçmişinin Osmanlı saray mutfağına kadar uzandığı anlatılır. İlçede Mengen pilavı ve kaldırık dolması gibi yöresel tatları deneyebilirsiniz."
        ]
      },
      {
        heading: "Aşçılık festivali",
        body: [
          "Uluslararası Mengen Aşçılık ve Turizm Festivali her yıl yaz sonunda yapılır. Tarihi her yıl değiştiği için belediye duyurularına bakın."
        ]
      }
    ],
    tips: [
      "Öğle yemeğini ilçede planlayın.",
      "Festival günlerinde konaklamayı erken ayırtın."
    ],
    images: [
      {
        src: "/images/rehber/mengen-1.jpg",
        alt: "Mengen'in Akören köyü ve çevresindeki tepeler",
        credit: {
          author: "Yiğitalp Yalçın",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          source: "https://commons.wikimedia.org/wiki/File:Bolu_Mengen_Ak%C3%B6ren_K%C3%B6y%C3%BC.jpg"
        }
      }
    ],
    keywords: [
      "Mengen",
      "Mengen aşçılık festivali",
      "Bolu yemekleri",
      "Bolu gezilecek yerler"
    ]
  },
  {
    slug: "suluklu-gol",
    name: "Sülüklü Göl",
    metaTitle: "Sülüklü Göl Rehberi: Kamp, Fotoğraf ve Doğa Yürüyüşü",
    metaDescription: "Mudurnu'daki Sülüklü Göl rehberi: göl nasıl oluştu, su altında kalan ağaçlar, kamp ve fotoğraf için ipuçları.",
    lede: "Suyun içinden yükselen ağaç gövdeleriyle, Abant'a göre çok daha sakin bir göl.",
    season: "İlkbahar ve sonbahar.",
    facts: [
      {
        label: "Konum",
        value: "Mudurnu ilçesi"
      },
      {
        label: "Oluşumu",
        value: "Deprem sonrası çökme"
      },
      {
        label: "En iyi zaman",
        value: "İlkbahar ve sonbahar"
      },
      {
        label: "Ne için",
        value: "Kamp, fotoğraf, yürüyüş"
      }
    ],
    sections: [
      {
        heading: "Suyun içindeki orman",
        body: [
          "Anlatıldığına göre göl, bir depremin ardından zeminin çökmesiyle oluştu ve ağaçların bir kısmı su altında kaldı. Bugün gölü fotoğrafçılar ve kampçılar için ilginç yapan da bu görüntü."
        ]
      },
      {
        heading: "Sakin bir gün",
        body: [
          "Kalabalıktan uzak bir yürüyüş ve kamp arayanlar için Abant'a iyi bir seçenek."
        ]
      }
    ],
    tips: [
      "Kamp kuralları ve ateş yasakları dönemsel olarak değişebilir; önceden öğrenin.",
      "Çöpünüzü geri götürün."
    ],
    images: [
      {
        src: "/images/rehber/suluklu-1.jpg",
        alt: "Sülüklü Göl'de sudan yükselen ağaç gövdeleri ve arkada kayalıklar",
        credit: {
          author: "Thecatcherintherye",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          source: "https://commons.wikimedia.org/wiki/File:S%C3%BCl%C3%BCkl%C3%BC_G%C3%B6l-201908.jpg"
        }
      },
      {
        src: "/images/rehber/suluklu-2.jpg",
        alt: "Ormanla çevrili Sülüklü Göl'e yukarıdan bakış",
        credit: {
          author: "Acar54",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
          source: "https://commons.wikimedia.org/wiki/File:S%C3%BCl%C3%BCkl%C3%BC_G%C3%B6l_1.jpg"
        }
      }
    ],
    keywords: [
      "Sülüklü Göl",
      "Mudurnu Sülüklü Göl",
      "Bolu kamp",
      "Bolu gezilecek yerler"
    ]
  },
  {
    slug: "seben-kaya-evleri",
    name: "Seben Kaya Evleri",
    metaTitle: "Seben Kaya Evleri Rehberi: Kaya Oyma Yapılar ve Mağaralar",
    metaDescription: "Seben kaya evleri rehberi: Muslar, Solaklar, Kabak ve Musasofular köylerindeki kaya evleri, koruma kuralları ve ipuçları.",
    lede: "Kayaların içine oyulmuş evler ve mağaralar; Bolu'nun az bilinen duraklarından biri.",
    season: "İlkbahar ve sonbahar.",
    facts: [
      {
        label: "Konum",
        value: "Seben ilçesi köyleri"
      },
      {
        label: "Statü",
        value: "Birinci derece doğal sit"
      },
      {
        label: "En iyi zaman",
        value: "İlkbahar ve sonbahar"
      },
      {
        label: "Ne için",
        value: "Kaya yapıları, fotoğraf"
      }
    ],
    sections: [
      {
        heading: "Nerede görülür",
        body: [
          "Kaya evleri ve mağaralar Seben'in Muslar, Solaklar, Kabak ve Musasofular köylerinde bulunur."
        ]
      },
      {
        heading: "Gezerken",
        body: [
          "Alan koruma altında. Kaya yapılarına zarar vermeyin, işaretli yollarda kalın ve mümkünse yerel rehberlerden bilgi alın."
        ]
      }
    ],
    tips: [
      "Yolu önceden harita üzerinden kontrol edin.",
      "Sit alanından taş ya da parça almayın."
    ],
    images: [
      {
        src: "/images/rehber/seben-1.jpg",
        alt: "Seben'de kayaya oyulmuş evler",
        credit: {
          author: "Necmettin Sobutay",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
          source: "https://commons.wikimedia.org/wiki/File:Seben_Kaya_Evleri_2022-11-05_13.56.26_1791981178.jpg"
        }
      }
    ],
    keywords: [
      "Seben kaya evleri",
      "Seben",
      "Bolu gezilecek yerler"
    ]
  },
  {
    slug: "bolu-dagi",
    name: "Bolu Dağı",
    metaTitle: "Bolu Dağı ve Tüneli: Yol Durumu ve Kış İpuçları",
    metaDescription: "Bolu Dağı geçidi ve tüneli: İstanbul–Ankara yolundaki konumu, D-100 alternatifi ve kışın yola çıkarken dikkat edilecekler.",
    lede: "İstanbul ile Ankara arasındaki yolun en bilinen geçidi; kışın karlı ormanın içinden geçersiniz.",
    season: "İlkbahar ve yaz rahat; kışın yola çıkmadan önce yol durumuna bakın.",
    facts: [
      {
        label: "Hat",
        value: "Gümüşova–Gerede otoyolu"
      },
      {
        label: "Tünel uzunluğu",
        value: "Yaklaşık 2,9 km"
      },
      {
        label: "Alternatif",
        value: "D-100 eski yol"
      },
      {
        label: "Ne için",
        value: "Ulaşım, mola, kış manzarası"
      }
    ],
    sections: [
      {
        heading: "Geçit ve tünel",
        body: [
          "Otoyoldaki Bolu Dağı Tüneli, iki büyük şehirden Bolu'ya ulaşımı kolaylaştırır."
        ]
      },
      {
        heading: "Kış ve bakım dönemleri",
        body: [
          "Kar, sis, heyelan ya da bakım çalışması nedeniyle tünel ve geçit zaman zaman kısmen veya tamamen kapanabilir; trafik eski D-100 yoluna verilir."
        ]
      }
    ],
    tips: [
      "Yola çıkmadan önce Karayolları Genel Müdürlüğü duyurularına bakın.",
      "Uzun yolda mola vermeyi unutmayın."
    ],
    images: [
      {
        src: "/images/rehber/boludagi-1.jpg",
        alt: "Bolu Dağı'nda karlı orman ve yol",
        credit: {
          author: "Hamdigumus",
          license: "CC0",
          licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en",
          source: "https://commons.wikimedia.org/wiki/File:Bolu_Da%C4%9F%C4%B1_ve_Kar.jpg"
        }
      }
    ],
    keywords: [
      "Bolu Dağı",
      "Bolu Tüneli",
      "Bolu yol durumu"
    ]
  },
];

export const getPlace = (slug: string) => places.find((p) => p.slug === slug);
