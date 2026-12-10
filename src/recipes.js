export const pantryGroups = [
  {
    name: 'Sebzeler',
    emoji: '🥬',
    items: [['Domates', '🍅'], ['Soğan', '🧅'], ['Patates', '🥔'], ['Biber', '🫑'], ['Patlıcan', '🍆'], ['Havuç', '🥕'], ['Sarımsak', '🧄'], ['Kabak', '🥒'], ['Ispanak', '🌿'], ['Mantar', '🍄'], ['Marul', '🥬'], ['Salatalık', '🥒'], ['Karnabahar', '🥦'], ['Lahana', '🥬'], ['Taze fasulye', '🫛'], ['Balkabağı', '🎃'], ['Pırasa', '🥬'], ['Elma', '🍎'], ['Ayva', '🍐']],
  },
  {
    name: 'Bakliyat & Tahıllar',
    emoji: '🌾',
    items: [['Kırmızı mercimek', '🫘'], ['Yeşil mercimek', '🫘'], ['Nohut', '🫘'], ['Kuru fasulye', '🫘'], ['Pirinç', '🍚'], ['Bulgur', '🌾'], ['Bezelye', '🫛'], ['Makarna', '🍝'], ['Un', '🌾'], ['Erişte', '🍜'], ['Arpa şehriye', '🍜'], ['Tel şehriye', '🍜'], ['İrmik', '🌾'], ['Ekmek', '🍞'], ['Galeta unu', '🌾'], ['Yulaf', '🥣'], ['Mantı', '🥟'], ['Buğday', '🌾'], ['Lazanya yaprağı', '🍝'], ['Tarhana', '🥣']],
  },
  {
    name: 'Süt & Kahvaltılık',
    emoji: '🥛',
    items: [['Yumurta', '🥚'], ['Beyaz peynir', '🧀'], ['Kaşar peyniri', '🧀'], ['Yoğurt', '🥣'], ['Süt', '🥛'], ['Tereyağı', '🧈'], ['Krema', '🥛'], ['Kaymak', '🥛'], ['Şeker', '🍬'], ['Pudra şekeri', '🍬'], ['Kabartma tozu', '🧁'], ['Vanilin', '✨'], ['Kakao', '🍫'], ['Tarçın', '🟤'], ['Badem', '🥜']],
  },
  {
    name: 'Et & Tavuk',
    emoji: '🍗',
    items: [['Tavuk', '🍗'], ['Kıyma', '🥩'], ['Sucuk', '🌭'], ['Dana kuşbaşı', '🥩'], ['Ton balığı', '🐟']],
  },
  {
    name: 'Baharat & Soslar',
    emoji: '🧂',
    items: [['Sıvı yağ', '🫒'], ['Zeytinyağı', '🫒'], ['Domates salçası', '🥫'], ['Biber salçası', '🥫'], ['Pul biber', '🌶️'], ['Karabiber', '⚫'], ['Kimyon', '🟤'], ['Nane', '🌿'], ['Limon', '🍋'], ['Maydanoz', '🌿'], ['Dereotu', '🌿'], ['Kekik', '🌿'], ['Tahin', '🥜'], ['Pekmez', '🍯'], ['Kuş üzümü', '🍇'], ['Ceviz', '🥜'], ['Kuru nane', '🌿']],
  },
  {
    name: 'Hamur & Diğer',
    emoji: '🫓',
    items: [['Yufka', '🫓'], ['Lavaş', '🫓'], ['Ekmek kadayıfı', '🍞'], ['Güllaç yaprağı', '🌸'], ['Bisküvi', '🍪'], ['Ceviz', '🥜'], ['Kuş üzümü', '🍇'], ['Tahin', '🥜'], ['Pekmez', '🍯'], ['Kekik', '🌿']],
  },
]

const ingredientAmounts = {
  'Ayva': '2 adet orta boy ayva (yaklaşık 500 gr)',
  'Balkabağı': '750 gr ayıklanmış balkabağı',
  'Badem': '8-10 adet bütün badem (üzeri için)',
  'Bezelye': '1 su bardağı (150 gr) taze veya dondurulmuş bezelye',
  'Arpa şehriye': '1/2 su bardağı (75 gr) arpa şehriye',
  'Beyaz peynir': '100 gr beyaz peynir',
  'Biber': '2 adet orta boy yeşil biber',
  'Biber salçası': '1 yemek kaşığı biber salçası',
  'Bisküvi': '200 gr sade petibör bisküvi',
  'Bulgur': '1 su bardağı (200 gr) pilavlık bulgur',
  'Buğday': '1/2 su bardağı (100 gr) aşurelik buğday',
  'Ceviz': '1/2 su bardağı (60 gr) iri çekilmiş ceviz',
  'Dana kuşbaşı': '500 gr dana kuşbaşı et',
  'Dereotu': '1/2 demet taze dereotu',
  'Domates': '3 adet orta boy olgun domates (yaklaşık 450 gr)',
  'Domates salçası': '1 yemek kaşığı domates salçası',
  'Ekmek': '4 dilim bayat veya tost ekmeği',
  'Ekmek kadayıfı': '250 gr hazır ekmek kadayıfı',
  'Elma': '2 adet orta boy elma',
  'Erişte': '250 gr erişte',
  'Güllaç yaprağı': '6 adet güllaç yaprağı',
  'Havuç': '2 adet orta boy havuç (yaklaşık 200 gr)',
  'Ispanak': '500 gr taze ıspanak',
  'Kabak': '2 adet orta boy kabak (yaklaşık 500 gr)',
  'Kabartma tozu': '1 paket kabartma tozu (10 gr)',
  'Kakao': '2 yemek kaşığı kakao',
  'Karabiber': '1/2 çay kaşığı karabiber',
  'Karnabahar': '1 küçük boy karnabahar (yaklaşık 700 gr)',
  'Kaymak': '100 gr kaymak',
  'Kaşar peyniri': '100 gr rendelenmiş kaşar peyniri',
  'Kekik': '1 çay kaşığı kekik',
  'Kimyon': '1 çay kaşığı kimyon',
  'Krema': '200 ml krema',
  'Kuru fasulye': '1,5 su bardağı (300 gr) kuru fasulye',
  'Kuş üzümü': '2 yemek kaşığı kuş üzümü',
  'Kırmızı mercimek': '1 su bardağı (200 gr) kırmızı mercimek',
  'Kıyma': '300 gr orta yağlı dana kıyma',
  'Lavaş': '2 adet büyük lavaş',
  'Limon': '1 adet limonun suyu',
  'Makarna': '300 gr kuru makarna',
  'Mantar': '300 gr kültür mantarı',
  'Mantı': '300 gr hazır veya ev yapımı mantı',
  'Maydanoz': '1/2 demet taze maydanoz',
  'Nane': '1 tatlı kaşığı kuru nane',
  'Nohut': '1,5 su bardağı (300 gr) haşlanmış nohut',
  'Patates': '3 adet orta boy patates (yaklaşık 600 gr)',
  'Patlıcan': '2 adet orta boy patlıcan (yaklaşık 500 gr)',
  'Pekmez': '3 yemek kaşığı pekmez',
  'Pirinç': '1 su bardağı (200 gr) pirinç',
  'Pul biber': '1 çay kaşığı pul biber',
  'Pırasa': '2 adet orta boy pırasa (yaklaşık 400 gr)',
  'Salatalık': '1 adet orta boy salatalık',
  'Sarımsak': '2 diş sarımsak',
  'Soğan': '1 adet orta boy kuru soğan',
  'Sucuk': '100 gr sucuk',
  'Süt': '500 ml süt',
  'Sıvı yağ': '3 yemek kaşığı sıvı yağ',
  'Tahin': '2 yemek kaşığı tahin',
  'Tarhana': '3 yemek kaşığı tarhana',
  'Tarçın': '1/2 çay kaşığı tarçın',
  'Tavuk': '500 gr kuşbaşı tavuk göğsü',
  'Taze fasulye': '500 gr taze fasulye',
  'Tel şehriye': '1/2 su bardağı (75 gr) tel şehriye',
  'Tereyağı': '2 yemek kaşığı (30 gr) tereyağı',
  'Ton balığı': '1 kutu ton balığı (süzülmüş yaklaşık 160 gr)',
  'Un': '2 yemek kaşığı un',
  'Yeşil mercimek': '1 su bardağı (200 gr) yeşil mercimek',
  'Yoğurt': '1 su bardağı (200 gr) yoğurt',
  'Yufka': '2 adet hazır yufka',
  'Yumurta': '3 adet orta boy yumurta',
  'Zeytinyağı': '3 yemek kaşığı zeytinyağı',
  'İrmik': '1 su bardağı (180 gr) irmik',
  'Lahana': '1/2 orta boy beyaz lahana (yaklaşık 600 gr)',
  'Şeker': '1/2 su bardağı (100 gr) toz şeker',
}

const chefTips = {
  Menemen: 'Domatesleri ekledikten sonra suyunu biraz çektirin; yumurtayı en son kırıp fazla karıştırmazsanız daha yumuşak kalır.',
  'Mercimek Çorbası': 'Mercimeği pişirmeden önce berrak su çıkana kadar yıkayın; blenderdan sonra pürüzsüzlük için çorbayı süzgeçten geçirebilirsiniz.',
  'Domatesli Makarna': 'Makarnayı süzerken yarım çay bardağı haşlama suyu ayırın; sosu makarnaya daha iyi bağlar.',
  'Tavuk Sote': 'Tavukları tavaya tek kat halinde alın; tavayı doldurmak etin kızarmak yerine sulanmasına neden olur.',
  Mücver: 'Rendelenmiş kabağın suyunu avuçlarınızla iyice sıkın; böylece mücver dağılmaz ve daha iyi kızarır.',
  Kısır: 'Bulguru sıcak suyla ıslatın ama fazla su koymayın; tane tane kalması için şiştikten sonra çatalla havalandırın.',
  Karnıyarık: 'Patlıcanları tuzlu suda 15 dakika bekletip kurulamak acılığını alır ve kızartırken daha az yağ çekmesini sağlar.',
  'Pirinç Pilavı': 'Pirinci ılık suda 15 dakika bekletip durulayın; suyu ekledikten sonra kapağı açmadan kısık ateşte pişirin.',
  'Nohut Yemeği': 'Kuru nohut kullanıyorsanız bir gece önceden ıslatıp suyunu değiştirin; tuzu haşlandıktan sonra ekleyin.',
  'Kuru Fasulye': 'Fasulyeyi bir gece ıslatın ve haşlama suyunu dökün; salçalı sosla buluşturunca kısık ateşte ağır ağır pişirin.',
  Cacık: 'Yoğurdu soğuk suyla azar azar açın; salatalığın sulanacağını hesaba katarak kıvamı servis öncesi ayarlayın.',
  'Tavuklu Pilav': 'Pilav suyunda tavuk haşlama suyu kullanın; nişastası yıkanmış pirinçleri tane tane kalmaları için iyi süzdürün.',
  'Yayla Çorbası': 'Yoğurt terbiyesine sıcak çorbadan azar azar ekleyerek ılıştırın; tencereye aktarırken sürekli karıştırmak kesilmeyi önler.',
  'Mercimek Köftesi': 'Bulguru mercimeğin sıcağında kapağı kapalı şekilde şişirin; harcı el yakmayacak sıcaklığa gelince yoğurun.',
  'Kıymalı Biber Dolması': 'Biberleri ağzına kadar doldurmayın; pirinç pişerken şişeceği için üstte boşluk bırakın.',
  'Tavuklu Şehriye Çorbası': 'Tavuk suyunu süzerek kullanın; şehriyeyi servise yakın eklemek çorbanın fazla koyulaşmasını önler.',
  'Körili Tavuklu Makarna': 'Kremayı ekledikten sonra sosu kaynatmayın; kısık ateşte 2-3 dakika ısıtmak pürüzsüz kalmasını sağlar.',
  'Tarhana Çorbası': 'Tarhanayı tencereye almadan önce soğuk suyla pürüzsüzce açın; sıcak sıvıya birden eklemek topaklanmasına yol açar.',
  'Şehriye Çorbası': 'Şehriyeyi çorbaya servis etmeden 8-10 dakika önce ekleyin; bekledikçe su çekeceği için gerekirse biraz sıcak suyla açın.',
  'Kaşarlı Tost': 'Ekmeğin dışına ince tereyağı sürün ve tost makinesini önceden ısıtın; kaşar erirken ekmek daha eşit kızarır.',
  Pankek: 'Hamuru fazla çırpmayın; tavaya döktükten sonra üstü göz göz olunca yalnızca bir kez çevirin.',
  Pişi: 'Yağı orta sıcaklıkta tutun; çok kızgın yağ dışını yakıp içini hamur bırakabilir.',
  Sütlaç: 'Dibi tutmaması için sütü ekledikten sonra ara ara karıştırın; soğudukça kıvamının koyulaşacağını unutmayın.',
  'Fırın Sütlaç': 'Kaseleri fırın tepsisine dizip tepsiye biraz sıcak su ekleyin; üstleri daha eşit renk alır.',
  'İrmik Helvası': 'İrmiği kısık ateşte sürekli karıştırarak kavurun; rengi yavaş değişince yanmadan fındıksı aroma kazanır.',
  'Un Helvası': 'Unu acele etmeden kısık ateşte kavurun ve başından ayrılmayın; rengi fındık kabuğuna dönünce şerbeti ekleyin.',
  Revani: 'Şerbet soğuk, revani ılık olmalı; şerbeti kepçeyle azar azar döküp çekmesi için en az 1 saat dinlendirin.',
  'Mozaik Pasta': 'Bisküvileri toz etmeyin, iri parçalar bırakın; dilimlemeden önce buzlukta en az 2 saat sertleştirin.',
  'Kabak Tatlısı': 'Kabağı şekerle tencerede birkaç saat bekletin; kendi suyunu saldığı için çok az suyla dağılmadan pişer.',
  'Ayva Tatlısı': 'Ayva çekirdeklerini tencereye eklemek doğal rengini koyulaştırır; kısık ateşte kapağı kapalı pişirin.',
  'İmam Bayıldı': 'Soğanlı harcı acele etmeden zeytinyağında yumuşatın; yemeği soğutup dinlendirmek lezzetini belirginleştirir.',
  'Etli Yaprak Sarma': 'Sarmaları tencereye sıkıca ve ek yeri alta gelecek şekilde dizin; üzerine tabak kapatmak açılmalarını önler.',
  'Zeytinyağlı Yaprak Sarma': 'Pirinçli içi tamamen pişirmeden yaprağa sarın; soğuyunca zeytinyağlıların aroması daha iyi oturur.',
  'Hünkar Beğendi': 'Patlıcanı közledikten sonra sıcakken kapalı kapta 5 dakika bekletin; kabuğu kolay soyulur ve köz kokusu kalır.',
  'Tas Kebabı': 'Eti tencereye tek seferde yığmayın; önce yüksek ateşte mühürleyip sonra kapağı kapalı kısık ateşte yumuşatın.',
}

const ingredientTips = {
  'Kırmızı mercimek': 'Mercimeği birkaç kez yıkayın; pişerken yüzeyde oluşan köpüğü almak çorbanın daha berrak olmasını sağlar.',
  'Yeşil mercimek': 'Mercimeği ayrı tencerede yarı yumuşayana kadar haşlayıp suyunu süzün; böylece yemeğin rengi daha temiz kalır.',
  Nohut: 'Kuru nohut kullanıyorsanız bir gece önceden ıslatıp suyunu değiştirin; tuzu yumuşadıktan sonra ekleyin.',
  'Kuru fasulye': 'Fasulyeyi bir gece ıslatıp haşlama suyunu dökün; salçalı sosla kısık ateşte pişirmek lezzetini artırır.',
  Pirinç: 'Pirinci berrak su çıkana kadar yıkayın ve suyunu ekledikten sonra kapağı açmadan kısık ateşte pişirin.',
  Bulgur: 'Bulguru eklemeden önce kavurmak aromasını artırır; sıcak suyu ölçülü ekleyip kapağı kapalı dinlendirin.',
  Tavuk: 'Tavukları pişirmeden önce kurulayın ve tavayı kalabalıklaştırmayın; bu sayede suyunu bırakmadan güzelce kızarır.',
  'Dana kuşbaşı': 'Eti oda sıcaklığına yaklaştırıp kızgın tencerede partiler halinde mühürleyin; pişerken kapağı kapatıp yumuşatın.',
  Kıyma: 'Kıymayı tavaya yayarak suyunu salıp çekene kadar kavurun; salçayı etin rengi döndükten sonra ekleyin.',
  Kabak: 'Kabağı rendeledikten sonra suyunu iyice sıkın; sote yapıyorsanız tavayı fazla doldurmayın.',
  Patlıcan: 'Patlıcanı tuzlayıp 15 dakika bekletin ve pişirmeden önce kurulayın; daha az yağ çeker.',
  Patates: 'Patatesleri eşit büyüklükte doğrayın; böylece aynı sürede pişer ve diri ya da dağılmış parçalar kalmaz.',
  Yumurta: 'Yumurtaları oda sıcaklığında kullanın; tavada pişirirken ateşi kısık tutmak daha yumuşak bir sonuç verir.',
  Yoğurt: 'Yoğurdu sıcak karışıma ekleyecekseniz önce birkaç kaşık sıcak sıvıyla ılıştırın; kesilme riskini azaltır.',
  Makarna: 'Makarnayı bol tuzlu suda diri kalacak şekilde haşlayın; süzmeden önce bir kepçe haşlama suyu ayırın.',
  Mantı: 'Mantıyı taşırmadan, kaynayan bol suda haşlayın; pişince süzüp bekletmeden sosuyla buluşturun.',
  'Taze fasulye': 'Fasulyeleri benzer uzunlukta kesin; tencereye çok su eklemeyin, kendi suyunda ağır ağır pişsin.',
  Ispanak: 'Ispanağı birkaç kez bol suda yıkayıp kumundan arındırın; tencereye eklemeden önce iyice süzdürün.',
  Karnabahar: 'Çiçekleri eşit büyüklükte ayırın; haşlarken dağılmamaları için diri kalacak şekilde pişirin.',
  Mantar: 'Mantarları yıkamak yerine nemli bezle silin; yüksek ateşte ve küçük partiler halinde soteleyin.',
  Havuç: 'Havuçları eşit kalınlıkta rendeleyin veya doğrayın; tavada renkleri canlı kalana kadar pişirin.',
  Un: 'Unu sıvıya azar azar ekleyip çırpın; böylece hamur veya çorbada topaklanma olmaz.',
  İrmik: 'İrmiği orta-kısık ateşte sürekli karıştırın; rengi yavaş değiştikçe yanmadan kavrulur.',
  Yufka: 'Yufkayı kurumaması için kullanmadığınız sırada temiz bir bezle örtün; iç harcı çok sulu bırakmayın.',
  Limon: 'Limonu kesmeden önce tezgâhta bastırarak yuvarlayın; daha fazla suyunu kolayca çıkarırsınız.',
  Süt: 'Sütlü karışımları orta-kısık ateşte ve sık karıştırarak pişirin; dibi tutmadan kıvam alır.',
  Şeker: 'Şerbeti karıştırarak şeker tamamen eriyene kadar ısıtın; kaynadıktan sonra tarifin istediği kıvama gelmesini bekleyin.',
}

const makeDetailedSteps = (name, ingredients, steps) => {
  const title = name.toLocaleLowerCase('tr-TR')
  const isCold = /cacık|kısır|salata|tarator|mezesi|dürüm/.test(title)
  const isDessert = /sütlaç|helva|revani|pasta|kurabiye|tatlı|kazandibi|güllaç|muhallebi|kadayıf|şekerpare/.test(title)
  const isSoup = /çorba/.test(title)
  const isRice = /pilav/.test(title)
  const hasVegetables = ingredients.some((item) => ['Domates', 'Soğan', 'Biber', 'Patates', 'Kabak', 'Patlıcan', 'Havuç', 'Ispanak', 'Mantar', 'Karnabahar', 'Taze fasulye', 'Balkabağı', 'Bezelye'].includes(item))
  const prepNotes = []
  if (hasVegetables) prepNotes.push('sebzeleri yıkayıp tarifte istenen boyutta doğrayın')
  const rinseableIngredients = ingredients.filter((item) => ['Pirinç', 'Kırmızı mercimek', 'Yeşil mercimek', 'Bulgur'].includes(item))
  if (rinseableIngredients.length) {
    prepNotes.push(`${rinseableIngredients.map((item) => item.toLocaleLowerCase('tr-TR')).join(' ve ')} berrak su çıkana kadar yıkayıp süzün`)
  }
  if (ingredients.some((item) => ['Tavuk', 'Dana kuşbaşı', 'Kıyma'].includes(item))) {
    prepNotes.push('eti kullanmadan önce kâğıt havluyla kurulayın')
  }
  const prep = `Malzemeleri tarifteki ölçülerle hazırlayın${prepNotes.length ? `; ${prepNotes.join('; ')}` : ''}. ${isCold ? 'Servis kâsesini ve soğutma kabını önceden hazırlayın.' : isDessert ? 'Karıştırma kabını ve servis tepsisini tezgâha çıkarın.' : 'Tencere veya tavayı hazırlayıp pişirme sırasını önceden belirleyin.'}`

  const expanded = steps.map((step) => {
    const text = step.toLocaleLowerCase('tr-TR')
    if (/şerbet/.test(text)) {
      return `${step} Şerbeti kepçeyle azar azar gezdirin; tatlının çekmesi için dilimlemeden önce en az 1 saat oda sıcaklığında dinlendirin.`
    }
    if (/fırın|fırında|fırına|fırınla/.test(text)) {
      const hasTemperature = /\d{3}\s*°c/.test(text)
      const hasDuration = /\d+\s*(?:-|–| ila )\s*\d+\s*(?:dakika|dk)|\d+\s*(?:dakika|dk)/.test(text)
      if (hasTemperature && hasDuration) {
        return `${step} Fırını bu sıcaklığa önceden getirin ve tepsiyi orta rafa koyun; son dakikalarda rengini kontrol edin.`
      }
      if (hasTemperature) {
        const bakeTime = /şekerpare/.test(title) ? '20-25 dakika' : '25-30 dakika'
        return `${step} Fırını önceden bu sıcaklığa getirin; ${bakeTime} sonra rengini ve pişmesini kontrol edin.`
      }
      const ovenTip = /sütlaç/.test(title)
        ? 'Önceden ısıtılmış 220°C fırında üstü kızarana kadar 8-12 dakika izleyin.'
        : /tavuk|baget/.test(title)
          ? 'Önceden ısıtılmış 200°C fırında 40-45 dakika pişirin; tavuğun içi tamamen pişmiş olmalı.'
          : /güveç|musakka|karnıyarık|oturtma|izmir köfte/.test(title)
            ? 'Önceden ısıtılmış 180°C fırında 35-45 dakika, sebzeler yumuşayıp sos kaynayana kadar pişirin.'
            : /şekerpare/.test(title)
              ? 'Önceden ısıtılmış 180°C fırında 20-25 dakika, altları hafifçe kızarana kadar pişirin.'
              : 'Önceden ısıtılmış 180°C fırında 25-30 dakika pişirin; üzeri altın rengi alınca kontrol edin.'
      return `${step} ${ovenTip}`
    }
    if (/közle/.test(text)) {
      return `${step} Patlıcanları maşa ile çevirerek ocak alevinde veya kızgın döküm tavada her yanı yumuşayana kadar közleyin; sıcakken kapalı kapta 5 dakika bekletmek kabuğunu kolay soydurur.`
    }
    if (/kızart/.test(text)) {
      return `${step} Yağı orta ateşte ısıtın; börek veya mücverleri tavaya sıkıştırmadan partiler hâlinde, her yüzü altın rengi olana kadar kızartıp kâğıt havlu üzerinde süzdürün.`
    }
    if (/gözleme|krep/.test(title) && /tavada|pişir/.test(text)) {
      return `${step} Yağsız veya çok hafif yağlanmış tavayı orta ateşte ısıtın; her yüzünü yaklaşık 1-2 dakika, kahverengi benekler oluşana kadar pişirin.`
    }
    if (/yufka/.test(text) && /harç|katla|kapat/.test(text)) {
      return `${step} İç harcı yufkanın ortasına ve kenarlardan taşmayacak şekilde yayın; kat yerlerini hafifçe bastırarak kapatın.`
    }
    if (/makarna|erişte|şehriye|mantı/.test(text) && /haşla|kaynat/.test(text)) {
      return `${step} Kaynar tuzlu suyu canlı kaynamada tutun; paket süresinin 1 dakika öncesinde tadıp diri kalınca süzün, sos için yarım su bardağı haşlama suyu ayırın.`
    }
    if (/tavuk|tavuğ/.test(text) && /haşla|kaynat/.test(text)) {
      const duration = /but/.test(text) ? '25-30 dakika' : '18-22 dakika'
      return `${step} Kaynamaya başlayınca köpüğü alın ve kısık ateşte ${duration} pişirin; en kalın parçayı kesince içi tamamen beyaz olmalı.`
    }
    if (isSoup && /şehriye|erişte/.test(text) && /pişir|yumuşa/.test(text)) {
      return `${step} Çorba hafifçe kaynarken orta-kısık ateşte 8-10 dakika pişirin; şehriye yumuşayınca ocaktan alın.`
    }
    if (/haşla|kaynat/.test(text)) {
      const duration = /mercimek/.test(text)
        ? '10-12 dakika'
        : /nohut|fasulye|buğday/.test(text)
          ? '35-50 dakika; süre önceden ıslatmaya göre değişir'
          : /pirin[cç]/.test(text) && isRice
            ? '12-15 dakika'
            : /patates/.test(text)
              ? '15-20 dakika'
              : '8-10 dakika'
      const finish = /pirin[cç]/.test(text) && isRice
        ? 'suyunu çekince ocaktan alın'
        : /patates/.test(text)
          ? 'bıçağın ucu rahatça girince süzün'
          : /makarna|erişte|şehriye|mantı/.test(text)
            ? 'diri kalınca süzün'
            : 'malzeme yumuşayınca kontrol edin'
      return `${step} Kaynadıktan sonra ateşi kısın; ${duration} pişirip ${finish}.`
    }
    if (/şekil ver/.test(text) && /mercimek köftesi/.test(title)) {
      return `${step} Harç el yakmayacak sıcaklığa gelince avuç içinde sıkıp oval şekil verin; elinizi hafifçe ıslatmak yapışmayı önler.`
    }
    if (/mühürle/.test(text)) {
      return `${step} Tencereyi iyice kızdırın ve eti tek kat hâlinde, gerekirse partilerle 2-3 dakika mühürleyin; suyunu salmadan renk alsın.`
    }
    if (/kavur|sotele/.test(text)) {
      const sauteTip = /pirin[cç]|şehriye/.test(text)
        ? 'Orta ateşte 2-3 dakika kavurun; taneler yağla kaplanıp hafifçe renk alınca sıcak suyu ekleyin.'
        : /kıyma|tavuk|kuşbaşı/.test(text)
          ? 'Orta-yüksek ateşte 6-8 dakika kavurun; kıyma tamamen renk değiştirene veya etin dışı mühürlenene kadar karıştırın.'
          : /soğan/.test(text)
            ? 'Orta ateşte 4-5 dakika, soğan şeffaflaşıp yumuşayana kadar kavurun.'
            : /salça/.test(text)
              ? 'Orta ateşte 1-2 dakika kavurun; salçanın çiğ kokusu çıkınca sıvıyı ekleyin.'
              : 'Orta ateşte 3-4 dakika, malzeme hafifçe yumuşayana kadar ara sıra karıştırın.'
      return `${step} ${sauteTip}`
    }
    if (/blender/.test(text)) {
      return `${step} Sıçramayı önlemek için tencereyi ocaktan alın; blender başlığını karışımın içinde tutup kısa aralıklarla çalıştırın.`
    }
    if (/suyunu sal/.test(text)) {
      return `${step} Orta ateşte kapağı açık 5-7 dakika pişirin; domatesin fazla suyu buharlaşınca sonraki aşamaya geçin.`
    }
    if (/tarhana/.test(title) && /soğuk suyla aç/.test(text)) {
      return `${step} Soğuk suyu azar azar ekleyip tel çırpıcıyla pürüzsüz olana kadar açın; topak kalmaması için tencereye eklerken karıştırın.`
    }
    if (/cacık/.test(title) && /yoğurt|yoğurd/.test(text)) {
      return `${step} Soğuk suyu azar azar ekleyip çırpın; salatalık suyunu bırakacağı için kıvamı servis öncesi yeniden kontrol edin.`
    }
    if (/dinlen|şişmeye/.test(text) && /kısır/.test(title)) {
      return `${step} Üzerini kapatıp 10-15 dakika bekletin; bulgur yumuşayınca çatalla havalandırın.`
    }
    if (/şişmeye/.test(text) && /mercimek köftesi/.test(title)) {
      return `${step} Tencerenin kapağını kapatıp 15-20 dakika bekletin; bulgur şişince harcı el yakmayacak sıcaklığa gelene kadar soğutun.`
    }
    if (/soğuk servis/.test(text) || (isCold && /karıştır|harman|yoğur/.test(text))) {
      return `${step} Malzemeleri ezmeden karıştırın; servis öncesi buzdolabında 15 dakika dinlendirip soğuk sunun.`
    }
    if (/buzdolab|soğut|sertleş/.test(text)) {
      const chillTime = /mozaik pasta/.test(title) ? 'en az 2 saat' : 'en az 1 saat'
      return `${step} Kabı kapatıp buzdolabında ${chillTime} bekletin; servis etmeden önce kıvamını kontrol edin.`
    }
    if (/yumurta/.test(text) && /piş|kır|dök/.test(text)) {
      return `${step} Kısık ateşte 3-5 dakika pişirin; yumurta beyazı toparlanınca ocaktan alıp kurumadan servis edin.`
    }
    if (isRice && /suyunu çek|demlen|pilav/.test(text)) {
      return `${step} Kaynayınca ateşi en kısığa alın; kapağı açmadan 12-15 dakika pişirin, ardından ocak kapalıyken 10 dakika demlendirin.`
    }
    if (isDessert && /hamur|kabartma tozu|un.*(ekle|karıştır)/.test(text)) {
      return `${step} Hamuru yalnızca malzemeler birleşene kadar yoğurun; fazla yoğurmak hamur işini sertleştirebilir.`
    }
    if (/doğray|doğra[,.; ]|rendeley|dilimle|soy|ayıkl|temizle/.test(text)) {
      return `${step} Parçaları benzer büyüklükte kesin; bu, pişme sürelerinin eşit olmasına yardımcı olur.`
    }
    if (/karıştır|harman|yoğur|sar|doldur|katla/.test(text)) {
      return `${step} Malzemeler eşit dağılınca durun; harcı fazla ezmemek dokusunu korur.`
    }
    if (/çorba/.test(title) && /kıvam al|yumuşayana kadar pişir|karıştırarak pişir/.test(text)) {
      return `${step} Kaynadıktan sonra kısık ateşte 12-15 dakika pişirin; dibi tutmaması için ara sıra karıştırın.`
    }
    if (isSoup && /sıcak su|tencereye al/.test(text)) {
      return `${step} Önce orta-yüksek ateşte kaynama noktasına getirin; ardından kısık ateşte malzemeler yumuşayana kadar pişirin.`
    }
    if (/pişir|yumuş|suyunu çek|kıvam/.test(text)) {
      const cookTip = isSoup
        ? 'Kaynadıktan sonra kısık ateşte 10-15 dakika pişirin; dibi tutmaması için ara sıra karıştırın.'
        : /et|kebap|yemek/.test(title)
          ? 'Kapağı kapalı kısık ateşte 15-20 dakika pişirin; et ve sebzeler yumuşayınca kontrol edin.'
          : 'Orta-kısık ateşte 5-8 dakika pişirin; kıvamını ara sıra kontrol edin ve gerekirse karıştırın.'
      return `${step} ${cookTip}`
    }
    if (isCold) {
      return `${step} Tadı kontrol edip tuz ve limonu ayarlayın; malzemelerin diri kalması için nazikçe karıştırın.`
    }
    return `${step} Malzemelerin eşit dağıldığını kontrol edin ve bir sonraki aşamaya geçmeden önce tadına bakın.`
  })

  const finish = isCold
    ? 'Tuzunu, limonunu ve baharatını damak tadınıza göre ayarlayın; servise kadar buzdolabında soğuk tutun.'
    : isRice
      ? 'Ocağı kapatıp kapağın altına temiz bir bez koyarak 10 dakika demlendirin; sonra pilavı çatalla nazikçe havalandırın.'
      : isDessert
        ? /şerbet|şekerpare|revani|kadayıf/.test(title)
          ? 'Şerbetini tamamen çektiğinden emin olun; tatlıyı oda sıcaklığında soğutup dilimleyin.'
          : 'Tatlıyı servis etmeden önce tamamen soğutup kıvamının oturmasını bekleyin.'
        : isSoup
          ? 'Tuzunu ve kıvamını kontrol edin; çorbayı sıcak servis ederken limon veya kıyılmış yeşillik ekleyin.'
          : /makarna|erişte/.test(title)
            ? 'Makarnayı sosuyla bekletmeden servis edin; kıvam koyulaşırsa ayırdığınız haşlama suyundan azar azar ekleyin.'
          : 'Pişme kontrolü yapıp tuzunu ve baharatını ayarlayın; servis etmeden önce birkaç dakika dinlendirin.'
  return [prep, ...expanded, finish]
}

const estimateCalories = (name, ingredients) => {
  const title = name.toLocaleLowerCase('tr-TR')
  if (/çorba/.test(title)) return 190
  if (/sütlaç|helva|revani|pasta|kurabiye|tatlı|kazandibi|güllaç|muhallebi|kadayıf/.test(title)) return 340
  if (/cacık|salata|kısır|tarator|mezesi/.test(title)) return 230
  if (/makarna|pilav|erişte/.test(title)) return 370
  if (ingredients.includes('Tavuk') || ingredients.includes('Kıyma') || ingredients.includes('Dana kuşbaşı')) return 410
  if (/yumurta|omlet|menemen|tost|ekmek/.test(title)) return 310
  return 320
}

export const recipeCategories = [
  'Tümü',
  'Ana Yemekler',
  'Çorbalar',
  'Kahvaltılık & Hamur İşi',
  'Pilav & Makarna',
  'Tatlılar',
]

const breakfastAndDoughRecipes = new Set([
  'Menemen', 'Mücver', 'Kısır', 'Cacık', 'Patates Salatası', 'Peynirli Omlet',
  'Sigara Böreği', 'Havuç Tarator', 'Patatesli Yumurta', 'Kaşarlı Mantar',
  'Sucuklu Yumurta', 'Sebzeli Omlet', 'Kabak Mücveri Yoğurtlu', 'Kaşarlı Tost',
  'Yumurtalı Ekmek', 'Peynirli Krep', 'Pişi', 'Peynirli Gözleme', 'Lorlu Menemen',
  'Peynirli Patates Mücveri', 'Yoğurtlu Kabak Mezesi', 'Kıymalı Yufka Böreği',
  'Patatesli Gözleme',
])

const getRecipeCategory = (name) => {
  const title = name.toLocaleLowerCase('tr-TR')
  if (/çorba/.test(title)) return 'Çorbalar'
  if (/sütlaç|helva|revani|pasta|kurabiye|tatlı|kazandibi|güllaç|muhallebi|kadayıf|şekerpare/.test(title)) return 'Tatlılar'
  if (/makarna|pilav|erişte/.test(title)) return 'Pilav & Makarna'
  if (breakfastAndDoughRecipes.has(name)) return 'Kahvaltılık & Hamur İşi'
  return 'Ana Yemekler'
}

const r = (name, emoji, minutes, level, cost, ingredients, steps, amountOverrides = {}) => ({
  id: name.toLocaleLowerCase('tr-TR').replaceAll(' ', '-'),
  name,
  category: getRecipeCategory(name),
  emoji,
  minutes,
  level,
  cost,
  ingredients,
  ingredientAmounts: Object.fromEntries(ingredients.map((ingredient) => [
    ingredient,
    amountOverrides[ingredient] || ingredientAmounts[ingredient] || `1 porsiyonluk ölçüde ${ingredient.toLocaleLowerCase('tr-TR')}`,
  ])),
  steps: makeDetailedSteps(name, ingredients, steps),
  servings: '3-4 Kişilik',
  calories: estimateCalories(name, ingredients),
  tip: chefTips[name] || ingredients.map((ingredient) => ingredientTips[ingredient]).find(Boolean)
    || 'Malzemeleri tencereye eklerken ateşi kontrollü tutun ve pişme kıvamını ara ara kontrol edin.',
})

export const recipes = [
  r('Menemen', '🍳', 15, 'Kolay', 'Ekonomik', ['Yumurta', 'Domates', 'Biber', 'Soğan', 'Sıvı yağ'], ['Soğanı ve biberi yağda yumuşayana kadar kavur.', 'Doğranmış domatesleri ekleyip suyunu salmasını bekle.', 'Yumurtaları kır, hafifçe karıştır ve sıcak servis et.']),
  r('Mercimek Çorbası', '🥣', 35, 'Kolay', 'Ekonomik', ['Kırmızı mercimek', 'Soğan', 'Havuç', 'Patates', 'Sıvı yağ', 'Kimyon'], ['Soğanı yağda kavur; küp doğranmış havuç ve patatesi ekle.', 'Yıkanmış mercimek ve üzerini geçecek kadar suyu tencereye al.', 'Sebzeler yumuşayınca blenderdan geçir, kimyonla tatlandır.']),
  r('Domatesli Makarna', '🍝', 20, 'Kolay', 'Ekonomik', ['Makarna', 'Domates', 'Sarımsak', 'Zeytinyağı', 'Kaşar peyniri'], ['Makarnayı tuzlu kaynar suda paket süresince haşla.', 'Sarımsağı zeytinyağında çevir, doğranmış domatesi ekleyip sosu pişir.', 'Makarnayı sosla karıştır; üzerine kaşar rendele.']),
  r('Tavuk Sote', '🍗', 30, 'Kolay', 'Orta', ['Tavuk', 'Soğan', 'Biber', 'Domates', 'Domates salçası', 'Sıvı yağ'], ['Tavukları küp doğrayıp kızgın yağda suyunu çekene dek pişir.', 'Soğan ve biberi ekleyip birkaç dakika kavur.', 'Domates ile salçayı ekle, kapağı kapalı şekilde pişir.']),
  r('Mücver', '🥒', 30, 'Orta', 'Ekonomik', ['Kabak', 'Yumurta', 'Un', 'Beyaz peynir', 'Dereotu', 'Sıvı yağ'], ['Kabakları rendele, fazla suyunu güzelce sık.', 'Yumurta, un, ezilmiş peynir ve dereotuyla karıştır.', 'Karışımdan kaşık kaşık alıp tavada iki yüzünü kızart.']),
  r('Kısır', '🥗', 25, 'Kolay', 'Ekonomik', ['Bulgur', 'Domates salçası', 'Biber salçası', 'Limon', 'Maydanoz', 'Zeytinyağı'], ['İnce bulguru sıcak suyla ıslatıp üzerini kapat; yumuşayana dek dinlendir.', 'Salçaları ve zeytinyağını ekleyerek bulguru güzelce yoğur.', 'Limon suyu ve ince kıyılmış maydanozla harmanla.']),
  r('Karnıyarık', '🍆', 55, 'Orta', 'Orta', ['Patlıcan', 'Kıyma', 'Soğan', 'Domates', 'Biber', 'Domates salçası'], ['Patlıcanları alacalı soyup kızart veya fırında yumuşat.', 'Soğan ve kıymayı kavur; domates ve salçayla iç harcı hazırla.', 'Patlıcanları yarıp harçla doldur, az su ekleyip fırında pişir.']),
  r('Patates Oturtma', '🥘', 50, 'Orta', 'Orta', ['Patates', 'Kıyma', 'Soğan', 'Domates salçası', 'Domates', 'Sıvı yağ'], ['Patatesleri halka halka dilimleyip fırın kabına diz.', 'Kıymayı soğanla kavurup salça ve domatesle karıştır.', 'Harcı patateslerin üzerine yay, biraz su ekleyip fırınla.']),
  r('Pirinç Pilavı', '🍚', 25, 'Kolay', 'Ekonomik', ['Pirinç', 'Tereyağı', 'Sıvı yağ'], ['Pirinci ılık suda bekletip nişastası gidene kadar yıka.', 'Tereyağı ve sıvı yağda pirinçleri birkaç dakika kavur.', 'Sıcak su ekle; kısık ateşte suyunu çekince demlendir.']),
  r('Nohut Yemeği', '🫘', 50, 'Kolay', 'Ekonomik', ['Nohut', 'Soğan', 'Domates salçası', 'Sıvı yağ', 'Pul biber'], ['Islatılmış nohudu yumuşayana kadar haşla.', 'Soğanı kavur, salça ve pul biberi ilave et.', 'Nohutları ve sıcak suyu ekleyip kısık ateşte pişir.']),
  r('Kuru Fasulye', '🫘', 60, 'Kolay', 'Ekonomik', ['Kuru fasulye', 'Soğan', 'Domates salçası', 'Sıvı yağ', 'Biber salçası'], ['Bir gece önceden ıslatılmış fasulyeleri haşla.', 'Soğanı yağda kavurup domates ve biber salçasını ekle.', 'Fasulyeleri ve sıcak suyu ilave edip yumuşayana dek pişir.']),
  r('Ispanak Yemeği', '🥬', 35, 'Kolay', 'Ekonomik', ['Ispanak', 'Soğan', 'Pirinç', 'Domates salçası', 'Sıvı yağ'], ['Ispanakları ayıklayıp bol suyla yıka ve doğra.', 'Soğanı kavurup salçayı, ardından ıspanakları ilave et.', 'Biraz su ve pirinç ekleyip pirinçler yumuşayana kadar pişir.']),
  r('Cacık', '🥣', 10, 'Kolay', 'Ekonomik', ['Yoğurt', 'Salatalık', 'Sarımsak', 'Nane'], ['Salatalığı minik küpler halinde doğra veya rendele.', 'Yoğurdu soğuk suyla açıp ezilmiş sarımsakla karıştır.', 'Salatalık ve naneyi ekleyip soğuk servis et.']),
  r('Patates Salatası', '🥔', 25, 'Kolay', 'Ekonomik', ['Patates', 'Maydanoz', 'Limon', 'Zeytinyağı', 'Soğan'], ['Patatesleri yumuşayana kadar haşlayıp küp küp kes.', 'İnce kıyılmış soğan ve maydanozla harmanla.', 'Limon suyu ve zeytinyağı gezdirip servis et.']),
  r('Peynirli Omlet', '🍳', 10, 'Kolay', 'Ekonomik', ['Yumurta', 'Beyaz peynir', 'Tereyağı'], ['Yumurtaları bir kasede çırpıp ufalanmış peyniri ekle.', 'Tereyağını tavada erit ve karışımı tavaya dök.', 'Kısık ateşte omlet toparlanınca ikiye katla.']),
  r('Sigara Böreği', '🧀', 25, 'Orta', 'Orta', ['Yufka', 'Beyaz peynir', 'Maydanoz', 'Sıvı yağ'], ['Peyniri ufalayıp ince kıyılmış maydanozla karıştır.', 'Yufkaya iç harcı koyup kenarlarını kapatarak sıkıca sar.', 'Börekleri kızgın yağda altın rengi olana dek kızart.']),
  r('Kabak Sote', '🥒', 25, 'Kolay', 'Ekonomik', ['Kabak', 'Soğan', 'Domates', 'Sarımsak', 'Zeytinyağı'], ['Soğanı ve sarımsağı zeytinyağında hafifçe kavur.', 'Doğranmış kabakları ekleyip yüksek ateşte birkaç dakika çevir.', 'Domatesi ekle, kapağı kapalı olarak sebzeler yumuşayana dek pişir.']),
  r('Havuç Tarator', '🥕', 15, 'Kolay', 'Ekonomik', ['Havuç', 'Yoğurt', 'Sarımsak', 'Zeytinyağı'], ['Rendelenmiş havuçları zeytinyağında yumuşayana kadar kavur.', 'Havuçlar soğuyunca sarımsaklı yoğurtla karıştır.', 'Üzerine biraz zeytinyağı gezdirerek servis et.']),
  r('Tavuklu Pilav', '🍗', 40, 'Kolay', 'Orta', ['Tavuk', 'Pirinç', 'Tereyağı', 'Sıvı yağ'], ['Tavuğu haşla; suyunu ayırıp etlerini didikle.', 'Yıkanmış pirinci tereyağı ve sıvı yağda kavur.', 'Tavuk suyunu ekle; demlenen pilavı didiklenmiş tavukla servis et.']),
  r('Kıymalı Makarna', '🍝', 25, 'Kolay', 'Orta', ['Makarna', 'Kıyma', 'Soğan', 'Domates salçası', 'Sıvı yağ'], ['Makarnayı tuzlu suda haşla.', 'Kıymayı ve soğanı yağda kavurup salçayı ekle.', 'Makarnayı kıymalı sosla karıştırıp sıcak servis et.']),
  r('Fırında Makarna', '🧀', 35, 'Kolay', 'Orta', ['Makarna', 'Süt', 'Kaşar peyniri', 'Yumurta', 'Tereyağı'], ['Makarnayı haşlayıp süz ve fırın kabına aktar.', 'Süt, yumurta ve eritilmiş tereyağını çırparak üzerine dök.', 'Kaşar serpip üzeri kızarana dek fırınla.']),
  r('Sebzeli Bulgur Pilavı', '🍅', 30, 'Kolay', 'Ekonomik', ['Bulgur', 'Domates', 'Biber', 'Soğan', 'Domates salçası'], ['Soğan ve biberi yağda kavur, salça ve doğranmış domatesi ekle.', 'Bulguru ilave edip kısa süre kavur.', 'Sıcak su ekleyip bulgur suyunu çekene kadar pişir.']),
  r('Mercimek Köftesi', '🫘', 40, 'Orta', 'Ekonomik', ['Kırmızı mercimek', 'Bulgur', 'Soğan', 'Domates salçası', 'Maydanoz', 'Limon'], ['Mercimeği suyla haşlayıp suyunu çekmeye yakın ocaktan al.', 'Bulguru ekleyip kapağı kapalı şekilde şişmeye bırak.', 'Soğan-salça kavurmasını ve maydanozu katıp şekil ver; limonla sun.']),
  r('Yayla Çorbası', '🥣', 35, 'Orta', 'Ekonomik', ['Yoğurt', 'Pirinç', 'Un', 'Tereyağı', 'Nane'], ['Pirinci bol suda yumuşayana kadar haşla.', 'Yoğurt ve unu çırpıp sıcak sudan ekleyerek ılıt; tencereye karıştırarak dök.', 'Kaynamaya başlayınca tereyağında yakılmış nane gezdir.']),
  r('Ezogelin Çorbası', '🍲', 40, 'Kolay', 'Ekonomik', ['Kırmızı mercimek', 'Bulgur', 'Pirinç', 'Soğan', 'Domates salçası', 'Nane'], ['Mercimek, bulgur ve pirinci yıkayıp tencerede suyla haşla.', 'Soğanı kavurup salçayı ekleyerek çorbaya karıştır.', 'Bakliyatlar yumuşayınca nane ve pul biberle tatlandır.']),
  r('Kıymalı Karnabahar', '🥘', 40, 'Kolay', 'Orta', ['Karnabahar', 'Kıyma', 'Soğan', 'Domates salçası', 'Domates', 'Sıvı yağ'], ['Kıymayı soğanla yağda kavurup salçayı ekle.', 'Karnabahar çiçeklerini ve doğranmış domatesi tencereye al.', 'Az sıcak su ekle; kısık ateşte sebzeler yumuşayana kadar pişir.']),
  r('Fırında Mücver', '🥒', 40, 'Kolay', 'Ekonomik', ['Kabak', 'Yumurta', 'Un', 'Beyaz peynir', 'Dereotu'], ['Rendelenmiş kabağın suyunu sıkıp yumurta ve unla karıştır.', 'Ufalanmış peynir ve dereotunu ekleyip karışımı yağlanmış kaba yay.', 'Üzeri kızarıp içi pişene kadar fırınla.']),
  r('Patlıcan Musakka', '🍆', 50, 'Orta', 'Orta', ['Patlıcan', 'Kıyma', 'Soğan', 'Domates', 'Domates salçası'], ['Patlıcanları dilimleyip tavada ya da fırında hafifçe kızart.', 'Kıymayı soğanla kavurup domates ve salçayla sos hazırla.', 'Kat kat dizip az su ekle; fırında pişir.']),
  r('Patatesli Yumurta', '🥔', 20, 'Kolay', 'Ekonomik', ['Patates', 'Yumurta', 'Sıvı yağ', 'Pul biber'], ['Patatesleri küp doğrayıp tavada yumuşayana dek kızart.', 'Çırpılmış yumurtaları patateslerin üzerine dök.', 'Yumurtalar pişince pul biber serperek servis et.']),
  r('Kaşarlı Mantar', '🍄', 20, 'Kolay', 'Orta', ['Mantar', 'Kaşar peyniri', 'Tereyağı', 'Sarımsak'], ['Mantarları temizleyip dilimle, sarımsağı ince kıy.', 'Tereyağında mantarlar suyunu çekene kadar sotele.', 'Üzerine kaşar ekle, kapağı kapatıp peynir eriyene kadar pişir.']),
  r('Sucuklu Yumurta', '🍳', 12, 'Kolay', 'Orta', ['Sucuk', 'Yumurta', 'Tereyağı'], ['Sucukları dilimleyip tavada tereyağıyla hafifçe pişir.', 'Yumurtaları sucukların arasına kır.', 'Tavanın kapağını kapatıp yumurtalar istediğin kıvama gelince servis et.']),
  r('Zeytinyağlı Taze Fasulye', '🫒', 45, 'Kolay', 'Ekonomik', ['Taze fasulye', 'Soğan', 'Domates', 'Zeytinyağı', 'Domates salçası'], ['Soğanı zeytinyağında yumuşayana kadar kavur.', 'Doğranmış fasulyeyi, domates ve az salçayı ekle.', 'Kısık ateşte tencerenin kapağı kapalı olarak pişir.']),
  r('Nohutlu Pirinç Pilavı', '🍚', 30, 'Kolay', 'Ekonomik', ['Pirinç', 'Nohut', 'Tereyağı', 'Sıvı yağ'], ['Yıkanmış pirinci tereyağı ve sıvı yağda kavur.', 'Haşlanmış nohudu ve sıcak suyu pirince ekle.', 'Kısık ateşte suyunu çekince demlendirip karıştır.']),
  r('Kıymalı Ispanak', '🥬', 35, 'Kolay', 'Orta', ['Ispanak', 'Kıyma', 'Soğan', 'Domates salçası', 'Sıvı yağ'], ['Kıymayı soğanla birlikte yağda kavur.', 'Salça ve yıkanmış doğranmış ıspanakları ekleyip karıştır.', 'Az su ekleyerek ıspanaklar yumuşayana kadar pişir.']),
  r('Domates Çorbası', '🍅', 25, 'Kolay', 'Ekonomik', ['Domates', 'Un', 'Tereyağı', 'Süt', 'Kaşar peyniri'], ['Tereyağında unu kokusu çıkana kadar kavur.', 'Rendelenmiş domatesleri ekleyip birkaç dakika pişir.', 'Süt ve sıcak suyu yavaşça ekle; çorbayı karıştırarak pişir, kaşarla sun.']),
  r('Yoğurtlu Makarna', '🍝', 20, 'Kolay', 'Ekonomik', ['Makarna', 'Yoğurt', 'Sarımsak', 'Tereyağı', 'Nane'], ['Makarnayı tuzlu suda haşla ve süz.', 'Yoğurdu ezilmiş sarımsakla karıştırıp makarnanın üzerine dök.', 'Tereyağında naneyi kızdırıp yoğurdun üzerinde gezdir.']),
  r('Sebzeli Omlet', '🍳', 15, 'Kolay', 'Ekonomik', ['Yumurta', 'Biber', 'Domates', 'Soğan', 'Sıvı yağ'], ['Soğan ve biberi küçük doğrayıp yağda yumuşat.', 'Doğranmış domatesi ekle ve suyunu biraz çektir.', 'Çırpılmış yumurtaları ekle; kapağı kapalı olarak pişir.']),
  r('Kabak Mücveri Yoğurtlu', '🥒', 30, 'Orta', 'Ekonomik', ['Kabak', 'Yumurta', 'Un', 'Yoğurt', 'Sarımsak'], ['Rendelenmiş kabağın suyunu sıkıp yumurta ve unla karıştır.', 'Karışımdan kaşıkla alıp tavada iki yüzünü kızart.', 'Sarımsaklı yoğurtla birlikte servis et.']),
  r('Kıymalı Biber Dolması', '🫑', 55, 'Orta', 'Orta', ['Biber', 'Kıyma', 'Pirinç', 'Soğan', 'Domates salçası'], ['Kıyma, yıkanmış pirinç, soğan ve salçayı çiğden karıştır.', 'Biberlerin içini temizleyip harçla gevşekçe doldur.', 'Tencereye diz, üzerine sıcak su ekle ve kısık ateşte pişir.']),
  r('Tarhana Çorbası', '🥣', 25, 'Kolay', 'Ekonomik', ['Tarhana', 'Domates salçası', 'Tereyağı', 'Nane'], ['Tarhanayı bir kasede soğuk suyla açıp topakları ez.', 'Tereyağında salçayı kavur, tarhanayı ve sıcak suyu yavaşça ekle.', 'Karıştırarak kıvam alana dek pişir, nane serperek servis et.']),
  r('Şehriye Çorbası', '🍲', 20, 'Kolay', 'Ekonomik', ['Tel şehriye', 'Domates salçası', 'Tereyağı', 'Nane'], ['Tereyağında salçayı kısa süre kavur.', 'Sıcak suyu ekleyip kaynat, tel şehriyeyi tencereye al.', 'Şehriyeler yumuşayınca nane ve karabiberle tatlandır.']),
  r('Tavuklu Şehriye Çorbası', '🍲', 30, 'Kolay', 'Orta', ['Tavuk', 'Tel şehriye', 'Limon', 'Maydanoz'], ['Tavuğu haşla, suyunu süzüp etini didikle.', 'Tavuk suyunu kaynatıp şehriyeyi ekle ve yumuşayana kadar pişir.', 'Didiklenmiş tavuk, limon ve kıyılmış maydanozla servis et.']),
  r('Sebze Çorbası', '🥕', 35, 'Kolay', 'Ekonomik', ['Patates', 'Havuç', 'Kabak', 'Soğan', 'Tereyağı'], ['Soğanı tereyağında yumuşatıp doğranmış sebzeleri ekle.', 'Üzerini geçecek kadar su ilave edip sebzeler yumuşayana dek pişir.', 'Dilersen blenderdan geçirip sıcak servis et.']),
  r('Balkabağı Çorbası', '🎃', 35, 'Kolay', 'Ekonomik', ['Balkabağı', 'Soğan', 'Süt', 'Tereyağı', 'Karabiber'], ['Soğanı tereyağında kavur, küp doğranmış balkabağını ekle.', 'Üzerini az geçecek kadar su ilave edip kabak yumuşayana kadar pişir.', 'Blenderdan geçir, sütle kıvamını açıp karabiberle tatlandır.']),
  r('Pırasa Çorbası', '🥣', 30, 'Kolay', 'Ekonomik', ['Pırasa', 'Patates', 'Havuç', 'Tereyağı', 'Süt'], ['Pırasayı ince doğrayıp tereyağında hafifçe kavur.', 'Küp doğranmış patates ve havucu ekle, üzerini geçecek kadar su koy.', 'Sebzeler yumuşayınca blenderdan geçirip sütle servis et.']),
  r('Mantar Çorbası', '🍄', 30, 'Kolay', 'Orta', ['Mantar', 'Un', 'Süt', 'Tereyağı', 'Karabiber'], ['Dilimlenmiş mantarları tereyağında suyunu çekene kadar sotele.', 'Unu ekleyip kokusu çıkana kadar kavur, sütü ve sıcak suyu yavaşça ilave et.', 'Karıştırarak kıvam alana dek pişir, karabiber ekle.']),
  r('Yoğurtlu Buğday Çorbası', '🥣', 45, 'Kolay', 'Ekonomik', ['Buğday', 'Nohut', 'Yoğurt', 'Un', 'Nane'], ['Önceden ıslatılmış buğdayı ve haşlanmış nohudu yumuşayana kadar pişir.', 'Yoğurt ve unu çırpıp çorbanın sıcak suyuyla ılıştır.', 'Karışımı tencereye ekleyip kesilmemesi için karıştır; nane serp.']),
  r('Orman Kebabı', '🥘', 90, 'Orta', 'Orta', ['Dana kuşbaşı', 'Patates', 'Havuç', 'Bezelye', 'Soğan', 'Domates salçası', 'Sıvı yağ'], ['Eti kurulayarak kızgın tencerede partiler hâlinde mühürle.', 'Soğanı ve salçayı ekleyip kokusu çıkana kadar kavur; sıcak su koyup eti kısık ateşte yumuşat.', 'Küp doğranmış patates ve havucu ekle; son 10 dakikada bezelyeyi katıp sebzeler pişince servis et.']),
  r('Fırında Tavuk Baget', '🍗', 65, 'Kolay', 'Orta', ['Tavuk', 'Patates', 'Yoğurt', 'Domates salçası', 'Sarımsak', 'Zeytinyağı', 'Kekik'], ['Bagetleri kâğıt havluyla kurula; patatesleri elma dilim doğra.', 'Yoğurt, salça, ezilmiş sarımsak, zeytinyağı ve kekiği karıştırıp bagetlere yedir; 20 dakika dinlendir.', 'Patateslerle tepsiye dizip önceden ısıtılmış fırında pişir; tavuk tamamen pişince sıcak servis et.'], { Tavuk: '8 adet tavuk baget (yaklaşık 1,2 kg)' }),
  r('Kaşarlı Tost', '🥪', 10, 'Kolay', 'Ekonomik', ['Ekmek', 'Kaşar peyniri', 'Tereyağı'], ['Ekmek dilimlerinin arasına kaşar peyniri yerleştir.', 'Dış yüzeylerine ince bir kat tereyağı sür.', 'Tost makinesinde peynir eriyip ekmek kızarana kadar pişir.']),
  r('Yumurtalı Ekmek', '🍳', 15, 'Kolay', 'Ekonomik', ['Ekmek', 'Yumurta', 'Sıvı yağ'], ['Yumurtaları geniş bir kasede çırp.', 'Ekmek dilimlerini yumurtaya önlü arkalı batır.', 'Az yağlı tavada iki yüzünü altın rengi olana dek kızart.']),
  r('Patatesli Gözleme', '🫓', 35, 'Kolay', 'Ekonomik', ['Yufka', 'Patates', 'Soğan', 'Tereyağı', 'Pul biber'], ['Patatesleri haşlayıp ezin; ince doğranmış soğanı tereyağında yumuşatıp patates ve pul biberle karıştır.', 'Harcı yufkaların yarısına paylaştırıp kapatın; kenarlarını bastırarak kapatın.', 'Yağsız tavada orta ateşte iki yüzünü beneklenene kadar pişirin; üzerine az tereyağı sürüp sıcak servis edin.']),
  r('Sebzeli Erişte', '🍜', 20, 'Kolay', 'Ekonomik', ['Erişte', 'Havuç', 'Biber', 'Soğan', 'Sıvı yağ'], ['Erişteyi kaynar suda yumuşayana kadar haşla.', 'Doğranmış sebzeleri yağda diri kalacak şekilde sotele.', 'Süzülen erişteyi sebzelerle harmanla.']),
  r('Peynirli Krep', '🥞', 25, 'Kolay', 'Ekonomik', ['Yumurta', 'Süt', 'Un', 'Beyaz peynir', 'Sıvı yağ'], ['Yumurta, süt ve unu pürüzsüz olana dek çırp.', 'Az yağlanmış tavaya ince bir kepçe karışım döküp iki yüzünü pişir.', 'Krepleri ufalanmış beyaz peynirle doldurup katla.']),
  r('Sebzeli Güveç', '🥘', 60, 'Kolay', 'Ekonomik', ['Patlıcan', 'Kabak', 'Patates', 'Domates', 'Biber', 'Soğan', 'Sarımsak', 'Zeytinyağı'], ['Sebzeleri iri ve benzer büyüklükte doğrayıp güveç kabına kat kat yerleştir.', 'Zeytinyağını gezdir; ezilmiş sarımsak, tuz, karabiber ve yarım su bardağı sıcak su ekle.', 'Kapağı kapalı olarak 180°C fırında sebzeler yumuşayana kadar 45-55 dakika pişir.']),
  r('Pişi', '🍩', 40, 'Orta', 'Ekonomik', ['Un', 'Yoğurt', 'Kabartma tozu', 'Sıvı yağ'], ['Un, yoğurt ve kabartma tozunu yumuşak bir hamur olana kadar yoğur.', 'Hamuru kısa süre dinlendirip küçük parçalara ayır ve aç.', 'Kızgın yağda iki tarafını da kızartıp sıcak servis et.']),
  r('Peynirli Gözleme', '🫓', 25, 'Kolay', 'Ekonomik', ['Yufka', 'Beyaz peynir', 'Maydanoz', 'Tereyağı'], ['Peyniri ufalayıp ince kıyılmış maydanozla karıştır.', 'İç harcı yufkaya koyup kenarlarını kapatarak katla.', 'Yağsız tavada iki yüzünü pişir, üzerine tereyağı sür.']),
  r('Lorlu Menemen', '🍳', 18, 'Kolay', 'Ekonomik', ['Yumurta', 'Domates', 'Biber', 'Beyaz peynir', 'Sıvı yağ'], ['Biberi sıvı yağda yumuşayana kadar sotele.', 'Domatesi ekleyip suyunu biraz çektir.', 'Yumurtaları ve ufalanmış lor peynirini ekleyip pişir.']),
  r('Peynirli Patates Mücveri', '🥔', 30, 'Orta', 'Ekonomik', ['Patates', 'Yumurta', 'Un', 'Beyaz peynir', 'Sıvı yağ'], ['Patatesleri rendeleyip fazla suyunu sık.', 'Yumurta, un ve ufalanmış peyniri patatese karıştır.', 'Kaşıkla tavaya alıp iki yüzü kızarana kadar pişir.']),
  r('Sütlaç', '🍚', 50, 'Kolay', 'Ekonomik', ['Pirinç', 'Süt', 'Şeker', 'Tarçın'], ['Pirinci az suyla yumuşayana kadar haşla.', 'Sütü ve şekeri ekleyip kısık ateşte karıştırarak kıvam aldır.', 'Kaselere bölüştürüp soğut; tarçın serperek servis et.']),
  r('Fırın Sütlaç', '🍮', 65, 'Orta', 'Ekonomik', ['Pirinç', 'Süt', 'Şeker', 'Un'], ['Pirinci suda yumuşayana kadar haşla, süt ve şekeri ekle.', 'Az suda açılmış unu karıştırarak ekleyip kıvam alana dek pişir.', 'Fırına dayanıklı kaselere paylaştırıp üstleri kızarana kadar fırınla.']),
  r('İrmik Helvası', '🍯', 30, 'Kolay', 'Ekonomik', ['İrmik', 'Tereyağı', 'Süt', 'Şeker'], ['Süt ve şekeri ısıtıp şeker eriyince ocaktan al.', 'İrmiği tereyağında kısık ateşte rengi dönene kadar kavur.', 'Sıcak sütü dikkatlice ekle; kapağı kapalı olarak demlendir.']),
  r('Un Helvası', '🍯', 35, 'Orta', 'Ekonomik', ['Un', 'Tereyağı', 'Süt', 'Şeker'], ['Süt ve şekeri ısıtıp şeker eriyince kenara al.', 'Unu tereyağında kısık ateşte sürekli karıştırarak altın rengi olana dek kavur.', 'Şerbeti dikkatlice ekleyip karıştır; helvayı dinlendirerek servis et.']),
  r('Revani', '🍰', 50, 'Orta', 'Ekonomik', ['İrmik', 'Yumurta', 'Yoğurt', 'Un', 'Şeker', 'Kabartma tozu'], ['Yumurta ve şekeri çırpıp yoğurt, irmik ve unu ekle.', 'Kabartma tozunu karıştırıp hamuru yağlanmış tepsiye dök ve pişir.', 'Soğuk şerbeti ılık tatlının üzerine döküp dinlendir.']),
  r('Mozaik Pasta', '🍫', 25, 'Kolay', 'Ekonomik', ['Bisküvi', 'Kakao', 'Süt', 'Tereyağı', 'Şeker'], ['Süt, kakao, şeker ve eritilmiş tereyağını karıştır.', 'Ufalanmış bisküvileri sosla harmanlayıp streç filme sar.', 'Buzdolabında sertleşene kadar soğut, dilimleyerek servis et.']),
  r('Elmalı Kurabiye', '🍎', 55, 'Orta', 'Ekonomik', ['Elma', 'Un', 'Tereyağı', 'Şeker', 'Tarçın'], ['Rendelenmiş elmayı şeker ve tarçınla suyunu çekene kadar pişir.', 'Un ve tereyağını yoğurup hamuru aç, küçük parçalar kes.', 'Elmalı harcı koyup kapat; kurabiyeler pişince pudra şekeri serp.']),
  r('Kabak Tatlısı', '🎃', 50, 'Kolay', 'Ekonomik', ['Balkabağı', 'Şeker', 'Ceviz'], ['Balkabağını dilimleyip tencereye diz ve üzerine şekeri serp.', 'Kapağı kapalı olarak suyunu salıp yumuşayana kadar kısık ateşte pişir.', 'Soğutup cevizle servis et.']),
  r('Ayva Tatlısı', '🍐', 70, 'Orta', 'Ekonomik', ['Ayva', 'Şeker', 'Tarçın', 'Ceviz'], ['Ayvaları ikiye bölüp çekirdeklerini çıkar ve tencereye yerleştir.', 'Üzerine şeker, az su ve ayva çekirdeklerini ekleyip kapağı kapat.', 'Kısık ateşte yumuşayana kadar pişirip ceviz ve tarçınla sun.']),
  r('Kazandibi', '🍮', 55, 'Orta', 'Ekonomik', ['Süt', 'Şeker', 'Un', 'Tereyağı'], ['Süt, şeker ve unu çırparak koyulaşana dek pişir.', 'Tereyağıyla yağlanmış tavaya ince bir kat muhallebi yayıp tabanını yak.', 'Kalan muhallebiyi ekleyip soğut; ters çevirerek dilimle.']),
  r('Güllaç', '🌸', 30, 'Kolay', 'Orta', ['Güllaç yaprağı', 'Süt', 'Şeker', 'Ceviz'], ['Süt ve şekeri ılıtıp şeker eriyene kadar karıştır.', 'Güllaç yapraklarını sütle ıslatarak kat kat tepsiye yerleştir.', 'Aralara ceviz serpip kalan sütü dök; soğuk servis et.']),
  r('Ayvalı Muhallebi', '🍐', 40, 'Kolay', 'Ekonomik', ['Ayva', 'Süt', 'Şeker', 'Un'], ['Ayvayı rendeleyip az suyla yumuşayana kadar pişir.', 'Süt, şeker ve unu çırparak muhallebi kıvamına gelene dek pişir.', 'Muhallebiyi kaselere paylaştırıp ayva püresiyle soğuk servis et.']),
  r('İmam Bayıldı', '🍆', 60, 'Orta', 'Ekonomik', ['Patlıcan', 'Soğan', 'Domates', 'Sarımsak', 'Zeytinyağı'], ['Patlıcanları alacalı soyup ortalarını yar ve hafifçe yumuşat.', 'Soğan, sarımsak ve domatesi zeytinyağında pişirerek iç harcı hazırla.', 'Patlıcanları harçla doldurup az suyla kısık ateşte pişir; soğuk servis et.']),
  r('Etli Yaprak Sarma', '🍃', 75, 'Orta', 'Orta', ['Kıyma', 'Pirinç', 'Soğan', 'Domates salçası', 'Limon'], ['Kıyma, yıkanmış pirinç, soğan ve salçayı iç harç olarak karıştır.', 'Asma yapraklarına harç koyup ince rulolar şeklinde sar.', 'Tencereye dizip üzerine limon ve sıcak su ekleyerek pişir.']),
  r('Zeytinyağlı Yaprak Sarma', '🍃', 80, 'Orta', 'Ekonomik', ['Pirinç', 'Soğan', 'Zeytinyağı', 'Kuş üzümü', 'Limon'], ['Soğanı zeytinyağında kavurup pirinç ve kuş üzümünü ekle.', 'Pirinçleri kısa süre kavurup az sıcak suyla hafifçe yumuşat.', 'İç harcı yapraklara sar, tencereye diz ve limonlu suyla pişir.']),
  r('Hünkar Beğendi', '🥘', 75, 'Orta', 'Orta', ['Patlıcan', 'Dana kuşbaşı', 'Soğan', 'Domates salçası', 'Kaşar peyniri', 'Süt', 'Un'], ['Patlıcanları közleyip kabuklarını soy ve ezin.', 'Tereyağında un kavur, süt ve kaşar ekleyip patlıcanla beğendi hazırla.', 'Kuşbaşı eti soğan ve salçayla pişirip beğendinin üzerinde servis et.']),
  r('Tas Kebabı', '🥘', 80, 'Orta', 'Orta', ['Dana kuşbaşı', 'Patates', 'Havuç', 'Soğan', 'Domates salçası'], ['Kuşbaşı eti tencerede suyunu salıp çekene dek pişir.', 'Soğan ve salçayı ekleyip kavur; küp doğranmış patates ve havucu ilave et.', 'Üzerini geçecek kadar sıcak su koyup et ve sebzeler yumuşayana dek pişir.']),
  r('İzmir Köfte', '🍢', 60, 'Orta', 'Orta', ['Kıyma', 'Ekmek', 'Yumurta', 'Patates', 'Domates salçası', 'Domates'], ['Kıyma, ufalanmış ekmek ve yumurtayla köfte harcını yoğurup şekil ver.', 'Köfteleri ve patatesleri tepsiye diz.', 'Salçalı sıcak suyu ve domatesi ekleyip fırında pişir.']),
  r('Kıymalı Kabak Dolması', '🥒', 60, 'Orta', 'Orta', ['Kabak', 'Kıyma', 'Pirinç', 'Soğan', 'Domates salçası'], ['Kabakları ortadan bölüp içlerini dikkatlice oy.', 'Kıyma, pirinç, soğan ve salçayı karıştırıp kabakları doldur.', 'Tencereye dizip az salçalı sıcak suyla içi pişene kadar pişir.']),
  r('Etli Nohut', '🥘', 75, 'Orta', 'Orta', ['Nohut', 'Dana kuşbaşı', 'Soğan', 'Domates salçası', 'Sıvı yağ'], ['Kuşbaşı eti tencerede suyunu çekene kadar kavur.', 'Soğan ve salçayı ekleyip kavur, önceden ıslatılmış nohudu ilave et.', 'Sıcak su ekleyip nohut ve et yumuşayana dek pişir.']),
  r('Kıymalı Mantı', '🥟', 50, 'Orta', 'Orta', ['Mantı', 'Yoğurt', 'Sarımsak', 'Tereyağı', 'Pul biber'], ['Mantıyı tuzlu kaynar suda hamuru yumuşayana kadar haşla.', 'Sarımsağı ezip yoğurtla karıştır.', 'Mantıyı süzüp sarımsaklı yoğurtla ve pul biberli tereyağıyla servis et.']),
  r('Erişteli Yeşil Mercimek', '🍲', 40, 'Kolay', 'Ekonomik', ['Yeşil mercimek', 'Erişte', 'Soğan', 'Domates salçası', 'Sıvı yağ'], ['Yeşil mercimeği ayrı bir tencerede yumuşayana dek haşla.', 'Soğanı yağda kavurup salça ve sıcak suyu ekle.', 'Mercimek ve erişteyi ilave edip erişteler pişene kadar kaynat.']),
  r('Kuru Köfte', '🍢', 30, 'Orta', 'Orta', ['Kıyma', 'Ekmek', 'Yumurta', 'Soğan', 'Kimyon'], ['Soğanı rendeleyip suyunu sık; kıyma, ekmek ve baharatla yoğur.', 'Harçtan yassı köfteler yapıp kısa süre dinlendir.', 'Az yağlı tavada iki tarafını da tamamen pişir.']),
  r('Patlıcanlı Bulgur Pilavı', '🍆', 40, 'Kolay', 'Ekonomik', ['Patlıcan', 'Bulgur', 'Domates', 'Soğan', 'Domates salçası'], ['Patlıcanları küp doğrayıp az yağda hafifçe kızart.', 'Soğan, domates ve salçayı kavurup bulguru ekle.', 'Sıcak suyu ilave edip kısık ateşte suyunu çekene dek pişir.']),
  r('Fırında Sebzeli Tavuk', '🍗', 60, 'Kolay', 'Orta', ['Tavuk', 'Patates', 'Havuç', 'Biber', 'Domates salçası', 'Sıvı yağ'], ['Tavuk ve sebzeleri iri parçalar halinde doğrayıp fırın kabına al.', 'Salçayı sıvı yağ ve suyla açıp malzemelerin üzerine dök.', 'Üzerini kapatıp fırında pişir; son bölümde kapağı açarak kızart.']),
  r('Pazı Sarması', '🍃', 65, 'Orta', 'Ekonomik', ['Pirinç', 'Soğan', 'Domates salçası', 'Maydanoz', 'Limon'], ['Pazı yapraklarını kısa süre sıcak suda yumuşatıp süz.', 'Pirinç, soğan, salça ve maydanozla iç harcı hazırla.', 'Yapraklara sarıp tencereye diz, az su ve limonla pişir.']),
  r('Fırında Sebzeli Makarna', '🍝', 45, 'Kolay', 'Ekonomik', ['Makarna', 'Kabak', 'Domates', 'Kaşar peyniri', 'Zeytinyağı'], ['Makarnayı haşlayıp süz, kabakları ince doğra.', 'Makarna ve kabakları domates ve zeytinyağıyla harmanla.', 'Kaşar serpip fırında üzeri kızarana dek pişir.']),
  r('Lahana Sarması', '🥬', 75, 'Orta', 'Ekonomik', ['Lahana', 'Pirinç', 'Kıyma', 'Soğan', 'Domates salçası', 'Limon'], ['Lahana yapraklarını ayırıp kaynar suda yumuşayana dek haşla.', 'Kıyma, pirinç, soğan ve salçayla iç harç hazırla.', 'Yaprakları sarıp tencereye diz; sıcak su ekleyip pişir.']),
  r('Kıymalı Yufka Böreği', '🥧', 50, 'Orta', 'Orta', ['Yufka', 'Kıyma', 'Soğan', 'Yoğurt', 'Yumurta'], ['Kıymayı soğanla kavurup iç harcı hazırla.', 'Yoğurt ve yumurtayı çırp; tepsiye serilen yufka katlarına sür.', 'Kıymalı harcı katlara yay, üstünü kapatıp üzeri kızarana dek fırınla.']),
  r('Ekmek Kadayıfı', '🍯', 55, 'Orta', 'Orta', ['Ekmek kadayıfı', 'Şeker', 'Kaymak'], ['Ekmek kadayıfını ambalajındaki şekilde ıslatıp yumuşat.', 'Şekeri suyla kaynatıp sıcak şerbeti kadayıfa yavaşça dök.', 'Şerbetini çekince dilimle, kaymakla servis et.']),
  r('Tavuklu Nohutlu Pilav', '🍗', 45, 'Kolay', 'Orta', ['Tavuk', 'Pirinç', 'Nohut', 'Tereyağı'], ['Tavuğu haşlayıp suyunu pilav için ayır ve eti didikle.', 'Pirinci tereyağında kavurup haşlanmış nohudu ve tavuk suyunu ekle.', 'Pilavı demlendirip tavuk etleriyle birlikte servis et.']),
  r('Fırında Patates', '🥔', 40, 'Kolay', 'Ekonomik', ['Patates', 'Zeytinyağı', 'Kekik', 'Pul biber'], ['Patatesleri elma dilim şeklinde doğrayıp yıka ve kurula.', 'Zeytinyağı, kekik ve pul biberle harmanla.', 'Yağlı kağıt serili tepside kızarana kadar fırınla.']),
  r('Havuçlu Pirinç Pilavı', '🍚', 30, 'Kolay', 'Ekonomik', ['Pirinç', 'Havuç', 'Tereyağı', 'Sıvı yağ'], ['Rendelenmiş havucu tereyağı ve sıvı yağda yumuşat.', 'Yıkanmış pirinci ekleyip birkaç dakika kavur.', 'Sıcak su ilave edip kapağı kapalı şekilde suyunu çekene kadar pişir.']),
  r('Ali Nazik', '🍆', 45, 'Orta', 'Orta', ['Patlıcan', 'Yoğurt', 'Sarımsak', 'Kıyma', 'Tereyağı', 'Domates salçası', 'Pul biber'], ['Patlıcanları közleyip kabuklarını sıcakken soyun ve ince kıyın.', 'Süzme yoğurdu ezilmiş sarımsakla karıştırıp ılıyan patlıcanla buluşturun.', 'Kıymayı tereyağında kavurup salça ve pul biber ekleyin; sarımsaklı patlıcanlı yoğurdun üzerine sıcak servis edin.']),
  r('Şehriyeli Tavuk Suyu Çorbası', '🍲', 40, 'Kolay', 'Orta', ['Tavuk', 'Tel şehriye', 'Soğan', 'Havuç', 'Maydanoz', 'Limon'], ['Tavuğu soğanla birlikte soğuk suya alın; kaynayınca köpüğünü alın ve kısık ateşte tamamen pişene kadar haşlayın.', 'Tavuğu didikleyip süzülmüş suyuna tel şehriye ile rendelenmiş havucu ekleyin; şehriye yumuşayana kadar pişirin.', 'Didiklenmiş tavuğu katın; limon ve maydanozla tatlandırıp sıcak servis edin.'], { Tavuk: '400 gr kemiksiz tavuk göğsü veya 2 tavuk butu' }),
  r('Yoğurtlu Kabak Mezesi', '🥒', 20, 'Kolay', 'Ekonomik', ['Kabak', 'Yoğurt', 'Sarımsak', 'Zeytinyağı', 'Dereotu'], ['Kabakları rendeleyip zeytinyağında yumuşayana kadar sotele.', 'Tamamen soğuyunca ezilmiş sarımsak ve yoğurtla karıştır.', 'Dereotuyla süsleyip soğuk servis et.']),
  r('Fırında Karnabahar', '🥦', 40, 'Kolay', 'Ekonomik', ['Karnabahar', 'Yoğurt', 'Yumurta', 'Un', 'Kaşar peyniri'], ['Karnabahar çiçeklerini az diri kalacak şekilde haşlayıp süz.', 'Yoğurt, yumurta ve unu çırparak sosu hazırla.', 'Karnabaharın üzerine dök, kaşar serpip fırında kızart.']),
  r('Şekerpare', '🍪', 55, 'Orta', 'Ekonomik', ['Un', 'İrmik', 'Tereyağı', 'Yumurta', 'Şeker', 'Kabartma tozu', 'Limon', 'Badem'], ['Yumuşamış tereyağı, yumurta, irmik ve unu kabartma tozuyla birleştirip yumuşak hamur yoğurun.', 'Ceviz büyüklüğünde parçaları oval şekillendirip tepsiye dizin; ortalarına badem bastırın ve 180°C fırında altın rengi olana kadar pişirin.', 'Şeker ve limonla kaynatıp ılıttığınız şerbeti sıcak şekerparelere dökün; çekmesi için en az 1 saat dinlendirin.'], { Un: '2,5 su bardağı (300 gr) un', İrmik: '3 yemek kaşığı (30 gr) irmik', Tereyağı: '125 gr oda sıcaklığında tereyağı', Yumurta: '1 adet orta boy yumurta', Şeker: 'Şerbet için 2 su bardağı (400 gr) toz şeker', 'Kabartma tozu': '1 paket kabartma tozu (10 gr)', Limon: '1/2 adet limonun suyu' }),
  r('Şehriyeli Pirinç Pilavı', '🍚', 25, 'Kolay', 'Ekonomik', ['Pirinç', 'Arpa şehriye', 'Tereyağı', 'Sıvı yağ'], ['Pirinci ılık suda 15 dakika bekletip suyu berraklaşana kadar yıkayın.', 'Tereyağı ve sıvı yağda arpa şehriyeyi rengi dönene kadar kavurun; süzülmüş pirinci ekleyip 2-3 dakika çevirin.', 'Ölçülü sıcak suyu ve tuzu ekleyin; kapağı kapalı kısık ateşte suyunu çekene kadar pişirip 10 dakika demlendirin.']),
  r('Bulgur Pilavı', '🍅', 30, 'Kolay', 'Ekonomik', ['Bulgur', 'Soğan', 'Domates salçası', 'Domates', 'Sıvı yağ'], ['Soğanı küçük doğrayıp sıvı yağda orta ateşte yumuşatın; salçayı ekleyip 1 dakika kavurun.', 'Küp doğranmış domatesi ve bulguru ekleyip 2-3 dakika karıştırarak kavurun.', 'Sıcak su ve tuz ekleyip kapağı kapalı kısık ateşte suyunu çekene kadar pişirin; 10 dakika dinlendirin.']),
  r('Salçalı Makarna', '🍝', 20, 'Kolay', 'Ekonomik', ['Makarna', 'Domates salçası', 'Tereyağı', 'Sıvı yağ', 'Sarımsak'], ['Makarnayı bol tuzlu kaynar suda paket süresinden 1 dakika kısa haşlayın; süzerken bir kepçe suyunu ayırın.', 'Tereyağı ve sıvı yağda ince doğranmış sarımsağı kısa süre çevirin; salçayı ekleyip kokusu çıkana kadar kavurun.', 'Ayırdığınız makarna suyundan birkaç kaşıkla sosu açın; makarnayı tavaya alıp harmanlayarak sıcak servis edin.']),
]

export const substitutions = {
  'Tereyağı': 'Sıvı yağ veya zeytinyağı kullanabilirsin.',
  'Sıvı yağ': 'Varsa zeytinyağı ya da eritilmiş tereyağı da olur.',
  'Zeytinyağı': 'Sıvı yağ kullanabilirsin.',
  'Krema': '1 kaşık un + süt ile benzer kıvam verebilirsin.',
  'Süt': 'Biraz su veya varsa yoğurdu sulandırarak kullanabilirsin.',
  'Yumurta': 'Bağlayıcı olarak 1 kaşık yoğurt kullanmayı deneyebilirsin.',
  'Domates': 'Biraz domates salçası ve suyla lezzet katabilirsin.',
  'Beyaz peynir': 'Kaşar peyniri veya lor peyniri kullanabilirsin.',
  'Kaşar peyniri': 'Beyaz peynir ekleyebilir veya peynirsiz yapabilirsin.',
  'Kıyma': 'İnce doğranmış mantar veya haşlanmış mercimek deneyebilirsin.',
  'Maydanoz': 'Varsa dereotu ya da taze nane kullanabilirsin.',
  'Un': 'İnce çekilmiş yulaf veya mısır nişastası kullanabilirsin.',
  'Limon': 'Elma sirkesi tarifine ferahlık katar.',
  'Soğan': 'Az miktarda soğan tozu ya da pırasa kullanabilirsin.',
  'Biber': 'Varsa közlenmiş biber veya biraz pul biber kullanabilirsin.',
  'Kırmızı mercimek': 'Sarı mercimek de güzel bir alternatif olur.',
  'Havuç': 'Bir parça balkabağıyla tatlılık katabilir veya havucu atlayabilirsin.',
  'Patates': 'Tatlı patates ya da kereviz kökü kullanabilirsin.',
  'Kimyon': 'Karabiber ve az kişnişle benzer bir aroma yakalayabilirsin.',
  'Makarna': 'Varsa erişte veya başka bir kısa makarna çeşidi kullanabilirsin.',
  'Sarımsak': 'Bir tutam sarımsak tozu veya biraz fazla soğan kullanabilirsin.',
  'Tavuk': 'Hindi eti kullanabilir, sebzeli tarifte mantar deneyebilirsin.',
  'Domates salçası': 'Rendelenmiş domatesi suyunu çekene kadar pişirebilirsin.',
  'Kabak': 'Yumuşak dokulu bir sebze, örneğin patlıcan kullanabilirsin.',
  'Dereotu': 'Maydanoz veya taze nane de yakışır.',
  'Bulgur': 'İnce pirinç ya da kuskus kullanabilirsin.',
  'Biber salçası': 'Domates salçasına az pul biber ekleyebilirsin.',
  'Patlıcan': 'Kabakla benzer şekilde hazırlayabilirsin.',
  'Pirinç': 'Bulgurla değiştir; su miktarını pakete göre ayarla.',
  'Nohut': 'Haşlanmış kuru fasulye veya beyaz fasulye kullanabilirsin.',
  'Pul biber': 'Acı toz biber ya da taze acı biber kullanabilirsin.',
  'Kuru fasulye': 'Beyaz fasulye veya iri kuru fasulye çeşitleri olur.',
  'Ispanak': 'Pazı veya semizotu da bu tarifte güzel olur.',
  'Yoğurt': 'Süzme yoğurt yoksa normal yoğurdu süzerek kullanabilirsin.',
  'Salatalık': 'Cacıkta salatalık yerine ince kıyılmış taze nane kullanabilirsin.',
  'Nane': 'Kuru nane veya biraz kekik ekleyebilirsin.',
  'Mantar': 'Kabak ya da patlıcanı dilimleyip aynı şekilde soteleyebilirsin.',
  'Sucuk': 'Acılı salam veya pastırma kullanabilirsin.',
  'Karnabahar': 'Brokoli veya iri parçalara doğranmış patates kullanabilirsin.',
  'Taze fasulye': 'Dondurulmuş taze fasulye de aynı şekilde pişer.',
  'Yufka': 'Lavaş veya ince tortilla ile küçük börekler sarabilirsin.',
  'Tel şehriye': 'Arpa şehriye veya kırılmış erişte kullanabilirsin.',
  'Balkabağı': 'Tatlı patates ya da havuçla benzer bir çorba hazırlayabilirsin.',
  'Karabiber': 'Az miktarda pul biber veya yenibahar kullanabilirsin.',
  'Pırasa': 'Soğan ve biraz taze soğan benzer bir lezzet verir.',
  'Buğday': 'Aşurelik buğday yoksa arpa veya yarma kullanabilirsin.',
  'Ekmek': 'Bayat ekmek veya tost ekmeği de olur.',
  'Lavaş': 'Yufka ya da ince dürüm ekmeğiyle sarabilirsin.',
  'Erişte': 'Kısa makarna veya tel şehriye kullanabilirsin.',
  'Şeker': 'Bal veya pekmez kullanabilirsin; miktarı damak tadına göre azalt.',
  'Kabartma tozu': 'Tarifte varsa az miktarda karbonat ve birkaç damla limon kullan.',
  'Tarçın': 'Bir tutam yenibahar veya kakule farklı ama hoş bir aroma verir.',
  'İrmik': 'İnce bulgur veya un kullanabilirsin; kıvam değişebilir.',
  'Kakao': 'Bitter çikolata eritip kullanabilir veya kakao olmadan hazırlayabilirsin.',
  'Elma': 'Armut rendesiyle benzer meyveli iç harç hazırlayabilirsin.',
  'Ceviz': 'Fındık, badem veya Antep fıstığı kullanabilirsin.',
  'Ayva': 'Armutla benzer şekilde pişirebilirsin; pişme süresi kısalır.',
  'Güllaç yaprağı': 'İnce yufkayı sütle yumuşatıp kat kat kullanabilirsin.',
  'Kuş üzümü': 'Küçük kuru üzüm veya doğranmış kuru kayısı kullanabilirsin.',
  'Dana kuşbaşı': 'Kuzu kuşbaşı veya iri doğranmış tavuk kullanabilirsin.',
  'Mantı': 'Küçük mantı yoksa kısa makarna ve yoğurtla benzer bir tabak hazırlayabilirsin.',
  'Yeşil mercimek': 'Haşlanmış nohut veya kuru fasulye kullanabilirsin.',
  'Ekmek kadayıfı': 'Şerbetli ekmek tatlısı ya da hazır kadayıf kullanabilirsin.',
  'Kaymak': 'Süzme krema veya yoğun kıvamlı süzme yoğurt kullanabilirsin.',
  'Kekik': 'Kuru nane veya mercanköşk benzer şekilde kullanılabilir.',
  'Tahin': 'Fıstık ezmesi kullanılabilir; tadı daha baskın olur.',
  'Pekmez': 'Bal veya akçaağaç şurubu kullanabilirsin.',
  'Tarhana': 'Tarhana yoksa salçalı, yoğurtla terbiyelenmiş bir sebze çorbası hazırlayabilirsin.',
  'Ton balığı': 'Haşlanmış tavuk veya nohut kullanabilirsin.',
  'Bisküvi': 'Ufalanmış galeta veya yulaflı kurabiye kullanabilirsin.',
}
