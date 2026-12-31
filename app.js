// Linklarni shu yerdan o'zingiznikiga o'zgartiring:
const SOCIAL_LINKS = {
  telegram: "https://t.me/kurbonov_711",
  github: "https://github.com/kavakzbori-design",
  instagram: "https://instagram.com/Kurbonov_711",
  phone: "tel:+998996536362",
};

document.querySelectorAll("[data-link]").forEach((el) => {
  const key = el.dataset.link;
  if (SOCIAL_LINKS[key]) {
    el.setAttribute("href", SOCIAL_LINKS[key]);
  }
});

// 1. Scroll qilganda navbar fonini o'zgartirish (faqat bosh sahifada)
const navbar = document.getElementById("navbar");
if (navbar && !document.body.classList.contains("project-page")) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });
}

// 2. Bog'lanish formasi
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// Keyinchalik o'z endpoint / Telegram / Formspree URL'ingizga almashtirasiz:
const SUBMIT_ENDPOINT = "";

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(contactForm).entries());
    formStatus.textContent = "Yuborilmoqda...";

    if (!SUBMIT_ENDPOINT) {
      formStatus.textContent = `Qabul qilindi: ${data.name} (${data.projectType}). Keyin linkni ulaysiz.`;
      contactForm.reset();
      return;
    }

    try {
      const res = await fetch(SUBMIT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Server xatosi");
      formStatus.textContent = "Xabaringiz yuborildi. Tez orada bog‘lanamiz.";
      contactForm.reset();
    } catch {
      formStatus.textContent = "Yuborishda xato bo‘ldi. Qayta urinib ko‘ring.";
    }
  });
}

// 3. Emailni 1 bosishda nusxalash
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyToast = document.getElementById("copyToast");

if (copyEmailBtn && copyToast) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email || "info@studiya.uz";
    try {
      await navigator.clipboard.writeText(email);
      copyToast.textContent = `${email} nusxalandi.`;
    } catch {
      copyToast.textContent = `Nusxalab oling: ${email}`;
    }
  });
}

// 4. Yangi varaqada (project.html?id=...) loyihani katta ko'rinishda yuklash
const PROJECTS_DATA = {
  pavilion: {
    title: "Biomorfik Pavilyon",
    meta: "2026 — Konsept",
    image: "Biomorfik Pavilyon.jpeg",
    specs: {
      Joylashuv: "Toshkent",
      Maydon: "420 m²",
      Holat: "Konsept",
      Konstruksiya: "Parametrik metall + kompozit",
      Yil: "2026",
    },
    text: [
      "Biomorfik pavilyon shahar muhitida tabiat shakllarini qayta talqin etuvchi eksperimental jamoat arxitekturasi sifatida ishlab chiqilgan.",
      "Loyihaning ilk g‘oyasi barg tomirlari, chig‘anoq qovurg‘alari va shamol hosil qilgan qum tepaliklarining tabiiy muvozanatidan tug‘ilgan.",
      "Bino an’anaviy burchakli qutisimon pavilyonlardan farqli o‘laroq, oqimli va yumshoq egri chiziqlar orqali makonni birlashtiradi.",
      "Toshkent iqlimining keskin quyosh radiatsiyasi loyiha geometriyasi va qobiq qalinligini belgilovchi bosh omilga aylangan.",
      "Parametrik hisob-kitoblar har bir qovurg‘a va panelning egriligini kuch taqsimotiga mos ravishda optimallashtirish imkonini berdi.",
      "Konstruksiya yengil metall karkas va kompozit qoplamalardan tashkil topib, tayanch nuqtalarini minimal darajada saqlaydi.",
      "Poydevor yechimi tuproq qatlamiga kam shikast yetkazgan holda o‘rnatiladigan nuqtaviy ankerlar asosida rejalashtirilgan.",
      "Pavilyonning tashqi qobig‘i ikki qatlamli tizimda ishlaydi: tashqi soyali to‘r va ichki himoya qoplamasi.",
      "Kunduzgi soatlarda quyosh nurlari to‘g‘ridan-to‘g‘ri polga tushmaydi, balki mayda tirqishlardan sinib, mayin tarqaladi.",
      "Soya naqshlari vaqt o‘tishi bilan harakatlanib, maydon ichida tabiiy soat kabi o‘zgaruvchan muhit hosil qiladi.",
      "Kirish qismida aniq darvoza yoki to‘siq yo‘q — tashrif buyuruvchilar barcha yo‘nalishdan erkin kirib chiqa oladi.",
      "Markaziy o‘q bo‘ylab joylashgan keng o‘tish yo‘lagi piyodalar oqimini tirbandliksiz taqsimlaydi.",
      "Yon qanotlardagi botiq shakllar kichik suhbatlar, uchrashuvlar va vaqtinchalik ko‘rgazmalar uchun qulay cho‘ntaklar yaratadi.",
      "Akustik jihatdan egri sirtlar tovushning bir joyda aks-sado berib to‘planishini kamaytirishga xizmat qiladi.",
      "Kechki payt karkas ichiga yashirilgan LED chiziqlar konstruksiyaning skeletini nafis chiziqlar bilan ajratib ko‘rsatadi.",
      "Yoritish harorati 2700K–3000K oralig‘ida tanlanib, beton va metallning sovuq tusini muvozanatlashtiradi.",
      "Kompozit panellar ultrabinafsha nurlanishga chidamli qoplama bilan himoyalangan va rangini uzoq saqlaydi.",
      "Chang va qum yig‘ilishining oldini olish uchun sirtlarning nishab burchaklari shamol yo‘nalishiga moslangan.",
      "O‘rnatilgan drenaj kanallari yomg‘ir suvini yashirin tarzda yig‘ib, yaqin atrofdagi yashil hududlarga yo‘naltiradi.",
      "Pavilyon ostidagi havo harakati konveksiya printsipi asosida ishlab, yozgi issiqda tabiiy salqinlik beradi.",
      "Modulli birikmalar tufayli alohida qismlarni zavodda tayyorlab, maydonda qisqa muddatda yig‘ish mumkin.",
      "Zarurat tug‘ilganda konstruksiyani demontaj qilib, boshqa jamoat bog‘i yoki madaniy maydonga ko‘chirish imkoni bor.",
      "Ichki skameykalar asosiy qobiqning davomi sifatida quyma shaklda ishlab chiqilib, alohida mebelga ehtiyojni kamaytiradi.",
      "Nogironligi bo‘lgan shaxslar uchun barcha o‘tish joylari pandussiz, silliq nishab bilan loyihalashtirilgan.",
      "Ko‘rgazma stendlari va yorug‘lik moslamalarini maxsus relslarga osib, ekspozitsiyani tez yangilash mumkin.",
      "Loyiha Woodhull estetikasiga xos vazminlikni zamonaviy raqamli ishlab chiqarish texnologiyalari bilan uyg‘unlashtiradi.",
      "Markaziy soyabon ostida kichik ochiq lektoriy tashkil etish uchun akustik zonalar alohida ajratilgan.",
      "Bino atrofidagi maysazor va butalar konstruksiya chiziqlarini yopib qo‘ymaslik uchun past bo‘yli turlardan tanlangan.",
      "Qishki oylarda shamol to‘sig‘i vazifasini bajaruvchi yon devorlar tashqi makonda ham qulay o‘tirish imkonini beradi.",
      "Har bir tugun detallari korroziyaga qarshi qoplama bilan ishlanib, tashqi muhitda uzoq xizmat qilishga mo‘ljallangan.",
      "Material tanlovida ikkilamchi qayta ishlangan alyuminiy ulushini oshirish orqali uglerod izi kamaytirilgan.",
      "Kunduzgi fotosuratlarda ob’ekt osmon fonida haykaldek keskin va ayni paytda yumshoq siluet hosil qiladi.",
      "Pavilyon ichida tabiiy soyalar ostida o‘qish va ishlash uchun yashirin elektr rozetkalari ko‘zda tutilgan.",
      "Yorug‘lik ssenariylari fasl va bayram kunlariga qarab avtomatik ravishda o‘zgaradigan qilib dasturlashtiriladi.",
      "Qoplama panellari orasidagi choklar millimetr aniqligida hisoblanib, vizual yaxlitlik buzilmasligi ta’minlangan.",
      "Atrofdagi piyodalar yo‘laklari pavilyonning radial markaziga qarab yo‘naltirilgan.",
      "Tungi vaqtda yerdan yuqoriga yo‘nalgan yorug‘lik nurlari daraxt shoxlari bilan uyg‘unlashib, chuqurlik yaratadi.",
      "Konstruksiya shamol yuklamasiga qarshi aerodinamik sinovlar asosida tekshirilgan.",
      "Ichki shift balandligi turli zonalarda turlicha bo‘lib, kenglik va kameralik hissini navbatma-navbat beradi.",
      "Loyiha mahalliy hunarmandchilik va sanoat dizayni o‘rtasida zamonaviy ko‘prik vazifasini bajaradi.",
      "Kichik ma’lumot kioskasi pavilyonning chekka qismida joylashtirilib, asosiy ko‘rinishni to‘smaydi.",
      "Suv purkagichli mikro-tuman tizimi eng issiq kunlarda haroratni bir necha darajaga pasaytiradi.",
      "Qobiqning ichki yuzasi mat rangda bo‘lib, ko‘zni qamashtiruvchi aks-sadolarning oldini oladi.",
      "Loyiha doirasida 3D bosma va CNC frezalash orqali sinov maketlari tayyorlangan.",
      "Har bir modulning raqamlanishi montaj jarayonida xatolik ehtimolini keskin kamaytiradi.",
      "Tashrif buyuruvchilar uchun foto-nuqtalar maxsus belgilanmagan, lekin har bir burchak kompozitsion muvozanatga ega.",
      "Pavilyon yaqinidagi velosiped turargohi va yoritish ustunlari yagona dizayn kodiga bo‘ysundirilgan.",
      "Yozgi kino namoyishlari uchun maxsus ekran qobig‘ining tekisroq ichki segmentiga moslashtiriladi.",
      "Bino konstruksiyasi zilzilabardoshlik talablariga to‘liq javob beradigan elastik birikmalarga ega.",
      "O‘rnatilgan datchiklar harorat, namlik va tashrif buyuruvchilar sonini real vaqtda qayd etadi.",
      "Yig‘ilgan ma’lumotlar kelajakdagi shahar pavilyonlari uchun ochiq tahliliy bazaga aylanadi.",
      "Kunduzgi va kechki ko‘rinish o‘rtasidagi kontrast ob’ektni shahar xotirasida tez muhrlanadigan qiladi.",
      "Qoplama qatlamlariga maxsus chang itaruvchi nano-qoplama purkash imkoniyati ko‘rib chiqilgan.",
      "Loyiha rejasida kichik vaqtinchalik kafe aravachalari uchun alohida to‘xtash maydoni ajratilgan.",
      "Konstruktiv ustunlarning diametri iloji boricha ixchamlashtirilib, ko‘rish burchagi kengaytirilgan.",
      "Yorug‘lik va soya o‘yini fotografiya hamda kino suratga olish uchun tabiiy dekoratsiya vazifasini bajaradi.",
      "Pavilyonning yon tomonida joylashgan axlat saralash konteynerlari arxitekturaga yashirin integratsiya qilingan.",
      "Bino atrofidagi tosh qoplamalar sirpanishga qarshi faktura bilan ishlangan.",
      "Har bir faslda o‘simliklarning rangi o‘zgarishi pavilyonning fonini tabiiy yangilab turadi.",
      "Loyiha konsepsiyasi shahar markazida sun’iy devor o‘rniga nafas oluvchi makon yaratishni maqsad qiladi.",
      "Konstruksiyaning yuqori qismi shamol o‘tkazuvchi tirqishlar bilan yengillashtirilgan.",
      "Tashqi yoritishning quvvat sarfi quyosh batareyalari bilan qisman qoplanadi.",
      "Ichki o‘tish joylarida yorug‘lik darajasi asta-sekin pasayib, ko‘zning moslashuvini osonlashtiradi.",
      "Loyiha mualliflik nazorati ostida bosqichma-bosqich amalga oshiriladigan konsept sifatida rasmiylashtirilgan.",
      "Qobiqning pastki cheti yerdan biroz ko‘tarilgani sababli tozalash ishlari ancha yengillashadi.",
      "Mehmonlar uchun ma’lumot lavhalari piktogrammalar va qisqa izohlardan iborat.",
      "Konstruksiya metallining oksidlanish jarayoni nazorat ostida kechuvchi estetik xususiyatga ega.",
      "Pavilyon markazida vaqtinchalik installyatsiyalar uchun osma ilgaklar o‘rnatish mumkin.",
      "Bino atrofida shovqinni yutuvchi daraxt qatori shahar transporti ovozini yumshatadi.",
      "Har bir modulning o‘lchami yuk mashinalarida tashish standartlariga moslashtirilgan.",
      "Loyiha yosh me’morlar va dizaynerlar uchun ochiq ustaxona maydoni sifatida ham ishlashi mumkin.",
      "Soya chiziqlari quyosh botishi paytida eng uzun va dramatik ko‘rinishga kiradi.",
      "Konstruksiyaning yong‘in xavfsizligi talablari sertifikatlangan materiallar orqali ta’minlanadi.",
      "Tashrif buyuruvchilar oqimi raqamli hisoblagichlar yordamida mavsumiy tahlil qilinadi.",
      "Pavilyonning yon qismidagi kichik amfiteatr 30–40 kishilik tadbirlar uchun mo‘ljallangan.",
      "Mat qora va kumushrang ohanglarning muvozanati ortiqcha hashamatsiz zamonaviylik beradi.",
      "Loyiha jamoatchilik muhokamalarida ijobiy baholangan shaharsozlik taklifi sifatida shakllantirilgan.",
      "Yomg‘ir paytida suv oqimi maxsus tarnovlar orqali boshqarilib, yo‘laklarni suv bosishidan saqlaydi.",
      "Ichki makonda havo aylanishi tabiiy shamol yo‘nalishiga moslab ochilgan tirqishlar bilan ta’minlanadi.",
      "Konstruksiya qismlari o‘rtasidagi payvand choklari silliqlanib, yagona sirt hosil qilinadi.",
      "Pavilyon atrofida kunduzgi dam olish uchun ko‘chma stullar joylashtirish mumkin.",
      "Loyiha vizual tili portfolioda bitta kuchli konseptual asar sifatida o‘zini oqlaydi.",
      "Qobiqning ichki qismida yorug‘lik tarqalishi bir xil bo‘lishi uchun diffuzorlar qo‘llanilgan.",
      "Bino kichik san’at festivallarining markaziy sahnasiga aylanish salohiyatiga ega.",
      "Har bir detal funksional zaruratdan kelib chiqib, ortiqcha bezaklardan voz kechilgan.",
      "Shahar landshafti bilan muloqot pavilyonning eng muhim ijtimoiy qiymatini tashkil etadi.",
      "Loyiha muhandislik qismi temir-beton va yengil metall uyg‘unligiga tayanadi.",
      "Kechki sayrlar davomida ob’ekt xavfsizlik va estetik orientir vazifasini bajaradi.",
      "Materiallarning xizmat muddati kamida 25–30 yillik ekspluatatsiya sikliga hisoblangan.",
      "Tashqi ko‘rinishdagi simmetriya emas, balki dinamik muvozanat asosiy tamoyil qilib olingan.",
      "Loyiha yakuniy bosqichda interaktiv yorug‘lik ssenariylari bilan boyitilishi mumkin.",
      "Har bir tashrifchi pavilyonda o‘ziga xos sokinlik va ilhom nuqtasini topa oladi.",
      "Konstruksiya yuzasidagi tirnalishlar va mayda izlar vaqt o‘tishi bilan tabiiy teksturaga qo‘shiladi.",
      "Pavilyonning loyiha hujjatlari kelajakdagi tender va qurilish bosqichlariga tayyor holatda.",
      "Jamoat makonida arxitektura insonni bo‘ysundirmasdan, unga hamroh bo‘lishi kerak.",
      "Biomorfik Pavilyon zamonaviy shahar muhitida tabiat va texnologiyaning sokin uchrashuvidir.",
      "Loyiha barcha fasllarda o‘zining tanib olinadigan silueti va funksional aniqligini saqlab qoladi.",
      "Yakuniy xulosa shuki, bu ob’ekt shunchaki bino emas, balki harakatlanuvchi soyalar makonidir.",
      "Arxitektura portfolisida ushbu loyiha konseptual izlanish va muhandislik tafakkurini namoyon etadi.",
      "Biomorfik Pavilyon kelajak shaharlari uchun ochiq, yengil va barqaror namuna bo‘lib xizmat qiladi.",
    ],
  },
  villa: {
    title: "Minimalistik Villa",
    meta: "2026 — Loyiha",
    image: "Minimalistik Villa.jpeg",
    specs: {
      Joylashuv: "Chimyon",
      Maydon: "680 m²",
      Holat: "Loyiha",
      Konstruksiya: "Monolit beton + panoramali oyna",
      Yil: "2026",
    },
    text: [
      "Minimalistik villa Chimyon tog‘ yonbag‘rida tabiat bilan raqobatlashmaydigan, balki unga bo‘ysunadigan uy sifatida loyihalashtirilgan.",
      "Bino gorizontal chiziqlari tog‘ qatlamlarining tabiiy qiyaliklarini takrorlab, landshaftga chuqur singib ketadi.",
      "Monolit temir-beton konstruksiya qiyalikka mustahkam o‘tirib, yuqori qavatlarga keng konsol chiqish imkonini beradi.",
      "Loyihaning markaziy g‘oyasi — ichki xonalar va tog‘ manzarasi o‘rtasidagi vizual chegarani minimal darajaga tushirishdir.",
      "Poldan shiftgacha cho‘zilgan panoramali oynalar mehmonxonani tabiiy kinoteatrga aylantiradi.",
      "Janubiy fasad quyosh nurini qishda ichkariga kiritib, yozda chuqur ayvonlar yordamida ortiqcha qizishdan saqlaydi.",
      "Xom beton devorlarning tabiiy qolip izlari interyerga sokin, xomaki va samimiy xarakter bag‘ishlaydi.",
      "Yog‘och shift va devor panellari betonning sovuqligini yumshatib, oilaviy iliqlik yaratadi.",
      "Asosiy kirish yo‘lagi tog‘ yo‘lidan biroz pastroqda joylashib, uyning shaxsiy hayotini begona ko‘zlardan asraydi.",
      "Kirishdagi yopiq ayvon qor va yomg‘irdan himoya qilib, mehmonlarni sokin muhitda kutib oladi.",
      "Birinchi qavatda mehmonxona, ovqatlanish zonasi va ochiq oshxona yagona uzluksiz makon shaklida birlashtirilgan.",
      "Oshxona oroli tabiiy toshdan ishlanib, tog‘ panoramasiga qaragan holda joylashtirilgan.",
      "Ikkinchi qavatdagi yotoqxonalar alohida terassalarga chiqib, ertalabki havo va manzaradan bahramand bo‘lish imkonini beradi.",
      "Master-suit zonasida keng hammom, erkin turgan vanna va sokin o‘qish burchagi mavjud.",
      "Hovli oldidagi cheksiz (infinity) hovuz suv yuzasini ufq chizig‘i bilan birlashtirib ko‘rsatadi.",
      "Tosh qoplamali terassa yozgi kechalarda oilaviy kechki ovqatlar va suhbatlar uchun markaziy nuqta bo‘ladi.",
      "Yashirin kamin (firepit) salqin tog‘ oqshomlarida tashqi makonni ham faol ishlatishga imkon beradi.",
      "Barcha muhandislik kommunikatsiyalari yerosti texnik xonalarida jamlangan va ko‘rinishni buzmaydi.",
      "Issiqlik nasoslari va yuqori samarali izolyatsiya qishki sovuqlarda energiya sarfini sezilarli kamaytiradi.",
      "Uch qavatli energiya tejovchi oynalar shovqin va harorat tebranishlarini ishonchli ushlab turadi.",
      "Tomning yashil qoplamasi yomg‘ir suvini ushlab qolib, tabiiy drenaj tizimini qo‘llab-quvvatlaydi.",
      "Ichki zinapoya konsol pog‘onalardan tashkil topib, yorug‘likning pastki qavatga o‘tishiga to‘sqinlik qilmaydi.",
      "Mehmon xonalari alohida qanotda joylashib, asosiy oilaviy hudud bilan akustik muvozanatni saqlaydi.",
      "Garaj va xo‘jalik bloklari bino yonbag‘riga yashirinib, asosiy fasadning tozaligini buzmaydi.",
      "Interyerda ortiqcha dekorativ elementlar o‘rniga tabiiy faktura va aniq proporsiyalar ustuvorlik qiladi.",
      "Yashirin yoritish tizimi kechasi faqat arxitektura qirralari va yo‘laklarni yoritadi.",
      "Tog‘ shamolini hisobga olgan holda shamollatish tirqishlari o‘zaro qarama-qarshi joylashtirilgan.",
      "Landshaft dizaynida mahalliy archa, tog‘ o‘tlari va tabiiy xarsangtoshlardan foydalanilgan.",
      "Quyosh panellari tomning kam ko‘rinadigan qismiga integratsiya qilinib, avtonomlikni oshiradi.",
      "Yomg‘ir va erigan qor suvlari maxsus rezervuarda yig‘ilib, bog‘ni sug‘orishga yo‘naltiriladi.",
      "Uy ichidagi akustik panellar yuqori shiftli zallarda ham ovozning tiniq eshitilishini ta’minlaydi.",
      "Shisha to‘siqlar minimal metall profillar bilan mahkamlanib, manzarani to‘smaydi.",
      "Kechki payt hovuzning yashirin yoritilishi suv ostida sokin moviy-tilla aks hosil qiladi.",
      "Ish kabineti sokin burchakda joylashib, tog‘ etagiga qaragan keng stolga ega.",
      "Bolalar xonalari xavfsiz, yumshoq burchakli mebellar va ko‘p funksiyali saqlash tizimlari bilan jihozlangan.",
      "Zamin qoplamasi issiq pol tizimi bilan birlashtirilib, qishda bir xil harorat beradi.",
      "Tashqi devorlardagi yoriqlar va cho‘kish xavfini kamaytirish uchun deformatsion choklar aniq hisoblangan.",
      "Villa loyihasi mavsumiy dam olish uyi sifatida ham, yil bo‘yi yashash uchun ham moslashtirilgan.",
      "Kirish qismidagi kichik suv tarnovi sokin ovoz bilan tashqi shovqinni niqoblaydi.",
      "Barcha eshik tutqichlari va furnitura mat qora metalldan tanlangan.",
      "Oqshom paytida vitraj oynalar orqali ko‘rinadigan iliq interyer tog‘ bag‘rida mayoqdek porlaydi.",
      "Loyiha rejasida kelajakda sauna yoki kichik spa-zona qo‘shish uchun texnik zaxira qoldirilgan.",
      "Tosh devorlarning qalinligi yozgi jaziramada ichki haroratni mo‘tadil ushlab turadi.",
      "Terassadagi soyabonlar avtomatik sensorlar yordamida shamol kuchiga qarab yig‘iladi.",
      "Aqlli uy tizimi yorug‘lik, iqlim va xavfsizlikni masofadan boshqarish imkonini beradi.",
      "Uy atrofidagi piyodalar yo‘laklari tabiiy tosh plitalardan terilib, qiyalik bo‘ylab tushadi.",
      "Interyer ranglari tabiat palitrasiga moslab: kulrang, qumli, oq va yog‘och tuslarida tanlangan.",
      "Keng ayvonlar yomg‘irli kunlarda ham ochiq havoda vaqt o‘tkazishga imkon beradi.",
      "Loyiha mualliflik konsepsiyasida shaxsiy makon va tabiat o‘rtasidagi hurmat birinchi o‘rinda turadi.",
      "Bino konstruksiyasi seysmik talablarga to‘liq javob beradigan monolit yadroga ega.",
      "Deraza tokchalari kengaytirilib, o‘tirish va kitob o‘qish joyi sifatida ham ishlatiladi.",
      "Xizmatkorlar va ta’minot kirishi alohida yo‘lakdan tashkil etilib, mehmonlar oqimi bilan kesishmaydi.",
      "Vanna xonalarida suv tejamkor armatura va yashirin devoriy dush tizimlari qo‘llanilgan.",
      "Tabiiy yorug‘lik ertalab sharqiy oynalardan kirib, kechqurun g‘arbiy fasadda yakunlanadi.",
      "Villa atrofida yorug‘lik ifloslanishini kamaytirish uchun past yo‘nalgan chiroqlar ishlatilgan.",
      "Beton sirtlar maxsus hidrofob emulsiya bilan ishlanib, namlik va muzlashga chidamli qilingan.",
      "Ochiq oshxona yonida barbekyu va o‘choq zonasi shamol yo‘nalishini hisobga olgan holda joylashtirilgan.",
      "Katta oynalarni tozalash uchun maxsus texnik xizmat ko‘rsatish platformalari ko‘zda tutilgan.",
      "Loyiha zamonaviy minimalist uylarning barcha afzalliklarini tog‘ ekotizimiga moslashtiradi.",
      "Har bir xonadan kamida bitta tabiiy ko‘rinish nuqtasi ochilishi rejalashtirilgan.",
      "Ichki pardalar ship ichiga yashirilgan karnizlarga o‘rnatilib, chiziqlarning tozaligini saqlaydi.",
      "Konstruksiya soddaligi qurilish muddati va nazoratini ancha soddalashtiradi.",
      "Terassa panjaralari shaffof yoki o‘ta yupqa metalldan ishlanib, ko‘rinishni bo‘lmaydi.",
      "Loyiha davomida quyosh tushishi burchaklari 3D simulyatsiya orqali tekshirilgan.",
      "Uyda xavfsizlik kameralari perimetr bo‘ylab yashirin nuqtalarga joylashtirilgan.",
      "Kichik sharob yoki kitob saqlash xonasi shimoliy, salqin qismda joylashtirilgan.",
      "Tashqi fasadning ko‘rinishi vaqt o‘tishi bilan eskirish emas, balki tabiiy yetuklik kasb etadi.",
      "Bino loyihasi oilaviy dam olish, ijod va sokinlik uchun yaxlit boshpana vazifasini bajaradi.",
      "Qishki bog‘ yoki ichki o‘simlik burchagi havo sifatini yaxshilashga yordam beradi.",
      "Loyiha arxitekturasi ortiqcha hashamatdan voz kechib, haqiqiy makon sifatiga urg‘u beradi.",
      "Har bir detal foydalanuvchi kundalik odatlarini yengillashtirishga xizmat qiladi.",
      "Villa Chimyon landshaftida sokin, ishonchli va zamonaviy me’moriy nuqta yaratadi.",
      "Yorug‘lik, havo va toshning uyg‘unligi uyga o‘ziga xos meditatsion kayfiyat beradi.",
      "Loyiha hujjatlari barcha konstruktiv, muhandislik va estetik yechimlarni qamrab oladi.",
      "Kunduzgi yorug‘likda bino tog‘ bilan tutashsa, kechasi yorug‘lik arxitekturasi ajralib turadi.",
      "Minimalistik Villa shahar shovqinidan uzoqda haqiqiy sokinlik izlaganlar uchun mo‘ljallangan.",
      "Barcha o‘tish joylari keng va ergonomik o‘lchamlarda loyihalashtirilgan.",
      "Loyiha barqaror arxitektura tamoyillariga sodiq qolgan holda yuqori qulaylik taqdim etadi.",
      "Tabiiy tosh va betonning birligi uzoq yillar davomida o‘z qiymatini yo‘qotmaydi.",
      "Minimalistik Villa — vaqt va makon o‘rtasidagi sokin muvozanat namunasi.",
    ],
  },
  museum: {
    title: "Sokin San’at Muzeyi",
    meta: "2026 — Konsept",
    image: "muzey.jpeg",
    specs: {
      Joylashuv: "Samarqand",
      Maydon: "2 400 m²",
      Holat: "Konsept",
      Konstruksiya: "Me’moriy beton + travertin tosh",
      Yil: "2026",
    },
    text: [
      "Sokin San’at Muzeyi Samarqandning tarixiy va yorug‘ muhitida zamonaviy tasviriy san’at uchun sokin makon yaratishni maqsad qiladi.",
      "Bino bezakbozlikka berilmasdan, faqat proporsiya, yorug‘lik va tabiiy materiallar orqali viqorli ko‘rinish hosil qiladi.",
      "Me’moriy beton va och rangli travertin toshi shahar quyoshida yumshoq va barqaror ohang beradi.",
      "Muzeyning asosiy g‘oyasi — san’at asarlarini shovqinli fon emas, balki sokin, nafas oluvchi arxitektura bilan o‘rashdir.",
      "Kirish oldidagi keng suv havzasi (reflecting pool) binoning aksini ko‘rsatib, tashrif buyuruvchini ichki sokinlikka tayyorlaydi.",
      "Suv yuzasi yozgi issiqda mikroiqlimni yumshatib, hovli bo‘ylab salqin havo oqimini shakllantiradi.",
      "Past bo‘yli gorizontal hajmlar muzeyni atrofdagi landshaft bilan uyg‘unlashtiradi.",
      "Yuqori qismdagi tor yorug‘lik tirqishlari ko‘rgazma zallariga to‘g‘ridan-to‘g‘ri emas, balki tarqoq nur beradi.",
      "Kun davomida quyosh burchagi o‘zgarishi bilan devorlardagi soyalar sekin siljib, ekspozitsiyaga jon bag‘ishlaydi.",
      "Asosiy vestibyul keng va baland bo‘lib, tashrif buyuruvchiga yo‘nalishni his qilish imkonini beradi.",
      "Galereyalar zanjiri qat’iy labirint emas, balki erkin tanlov va qaytish imkonini beruvchi halqa shaklida tuzilgan.",
      "Har bir ko‘rgazma zali o‘zining nisbatlari va shift balandligi bilan alohida xarakterga ega.",
      "Kichik haykaltaroshlik zallarida tabiiy yorug‘lik va yashirin nuqtaviy chiroqlar uyg‘unlashtirilgan.",
      "Devorlardagi gips va beton qoplamalar san’at asarlarining rangini buzmaslik uchun neytral ohangda tanlangan.",
      "Muzey ichida dam olish uchun mo‘ljallangan kichik skameykalar devor yoki polga tabiiy biriktirilgan.",
      "Ichki hovli (atrium) ochiq osmon ostida kichik installyatsiyalar va sokin sayrlar uchun xizmat qiladi.",
      "Ekspozitsiya yo‘nalishi oxirida bog‘ga qaragan kichik qahvaxona va san’at kitoblari burchagi joylashgan.",
      "Akustik izolyatsiya zallarda pichirlash darajasidagi sokinlikni saqlashga imkon beradi.",
      "Ventilyatsiya va iqlim nazorati tizimlari san’at asarlari uchun barqaror namlik va haroratni ushlab turadi.",
      "Muhandislik kanallari shift va pol ostiga yashirilib, ko‘rgazma devorlari toza qoldirilgan.",
      "Travertin plitalarining tabiiy g‘ovaklari yorug‘likni mayin yutib, ortiqcha yaltirashning oldini oladi.",
      "Piyodalar ko‘prigi suv havzasi ustidan o‘tib, muzeyga kirishni marosimiy jarayonga aylantiradi.",
      "Kechki soatlarda muzey fasadi yumshoq yoritilib, shahar madaniy hayotining yangi nuqtasiga aylanadi.",
      "Vaqtinchalik ko‘rgazmalar uchun ko‘chma devor panellari o‘rnatish tizimi ko‘zda tutilgan.",
      "San’at asarlarini qabul qilish va saqlash (fond) zonasi alohida xavfsiz kirishga ega.",
      "Restavratsiya ustaxonasi tabiiy yorug‘lik tushadigan, ammo UV filtrlari bilan himoyalangan xonada joylashadi.",
      "Ma’muriy xonalar asosiy ekspozitsiyadan ajratilib, xodimlar va mehmonlar oqimini chalkashtirmaydi.",
      "Muzey atrofidagi bog‘da mahalliy daraxtlar va past bo‘yli o‘simliklar minimalistik tartibda ekilgan.",
      "Har bir zalda yong‘in va xavfsizlik datchiklari arxitekturaga sezilmas darajada integratsiya qilingan.",
      "Tashrif buyuruvchilar uchun audio-gid va raqamli xaritalar ortiqcha stendlarsiz ishlaydi.",
      "Katta formatli haykallar uchun yuk ko‘tarish eshiklari va keng o‘tish yo‘laklari rejalashtirilgan.",
      "Muzeyning orqa fasadi ham old fasad kabi puxta o‘ylangan va e’tiborsiz qoldirilmagan.",
      "Tabiiy tosh qoplamalar uzoq muddatli ekspluatatsiyada o‘zining qadrini saqlab qoladi.",
      "Yorug‘lik darajasi har bir eksponatning sezgirligiga qarab alohida sozlanadi.",
      "Bolalar va talabalar uchun alohida ijodiy laboratoriya zali ko‘zda tutilgan.",
      "Loyiha zamonaviy muzey arxitekturasida " + "ko‘proq emas, aniqroq" + " tamoyilini ilgari suradi.",
      "Suv havzasining chetlari nozik tosh profil bilan yakunlanib, minimalist estetikani kuchaytiradi.",
      "Muzeyning arxitektura konsepsiyasi mahalliy va xalqaro ko‘rgazmalarni qabul qilishga tayyor.",
      "Kunduzgi yorug‘likda bino sokin qal’a kabi, shomda esa iliq madaniy maskan kabi ko‘rinadi.",
      "Sokin San’at Muzeyi shahar aholisi uchun kundalik madaniy ehtiyojga aylanishi mumkin.",
      "Barcha jamoat sanitariya tugunlari qulay, toza va universal dizayn tamoyillariga mos.",
      "Loyiha hujjatlari muzeyning bosqichma-bosqich qurilishi va jihozlanishini qo‘llab-quvvatlaydi.",
      "Ekspozitsiya maydonlari kelajakdagi media-san’at asarlarini ham qabul qila oladi.",
      "Muzey hududida velosiped va piyodalar harakati ustuvorlikka ega.",
      "Sokin San’at Muzeyi — yorug‘lik, tosh va sukutning yaxlit arxitekturasi.",
    ],
  },
  library: {
    title: "Tog‘ Kutubxonasi",
    meta: "2026 — Loyiha",
    image: "kutubxona.jpeg",
    specs: {
      Joylashuv: "Zomin",
      Maydon: "950 m²",
      Holat: "Loyiha",
      Konstruksiya: "Mahalliy tosh + yog‘och karkas",
      Yil: "2026",
    },
    text: [
      "Tog‘ Kutubxonasi Zomin tog‘lari bag‘rida mutolaa, tadqiqot va sokin fikrlash uchun yaratilgan kamerali makondir.",
      "Bino pastki qismida mahalliy qo‘pol tog‘ toshidan qurilib, qoyalar bilan tabiiy davomiylik hosil qiladi.",
      "Yuqori qavatdagi iliq yog‘och karkas va keng oynalar kutubxonaga yengillik va ochiqlik beradi.",
      "Panoramali oynalar orqali archa o‘rmonlari va uzoqdagi cho‘qqilar o‘qish jarayonining bir qismiga aylanadi.",
      "Ichki makon pog‘onali amfiteatr shaklida loyihalashtirilib, kitob javonlari va o‘tirish joylarini birlashtiradi.",
      "Kechki payt ichkaridan taraladigan iliq chiroqlar bino fasadini tog‘ yonbag‘rida yaqqol ko‘rinadigan qiladi.",
      "Akustik muhit sahifa varaqlash va yengil suhbatlarga moslab, ortiqcha aks-sadosiz shakllantirilgan.",
      "Har bir o‘qish burchagida alohida yorug‘lik manbai va elektr ulanishi mavjud.",
      "Pastki qavatda sokin arxiv, tadqiqot xonalari va texnik ta’minot bo‘limlari joylashgan.",
      "Ochiq yog‘och balkon toza tog‘ havosida qisqa tanaffuslar va mutolaa uchun mo‘ljallangan.",
      "Kirish yo‘lakchasi tabiiy tosh plitalardan terilib, qishda xavfsiz harakatlanishga moslangan.",
      "Kunduzgi yorug‘lik keng oynalardan kirib, elektr energiyasiga bo‘lgan ehtiyojni kamaytiradi.",
      "Issiqlikni saqlash uchun qalin tosh devorlar va yuqori samarali izolyatsiya qatlamlari qo‘llanilgan.",
      "Yog‘och konstruksiyalar tabiiy moy bilan ishlanib, namlik va harorat o‘zgarishlariga chidamli qilingan.",
      "Kutubxonada kichik ma’ruza va kitob taqdimotlari uchun ixcham zona ajratilgan.",
      "Kitob javonlari balandligi va chuqurligi foydalanuvchi uchun qulay ergonomikada hisoblangan.",
      "Sokin o‘qish kabinalari uzoq muddat ishlovchi tadqiqotchilar va talabalar uchun mo‘ljallangan.",
      "Tashqi yoritish yulduzli osmonni ko‘rishga xalaqit bermaslik uchun past va yo‘nalgan holda o‘rnatilgan.",
      "Bino tog‘ qiyaligiga bosqichma-bosqich o‘tirib, yer ko‘chish xavfini kamaytiradi.",
      "Ichki ranglar yog‘och, tosh va mat qora metallning tabiiy uyg‘unligiga asoslangan.",
      "Kutubxona yonida kichik choyxona yoki issiq ichimliklar burchagi rejalashtirilgan.",
      "Har bir faslda manzara o‘zgarishi kutubxonani tashrif buyuruvchilar uchun doim yangi qiladi.",
      "Konstruksiya mahalliy ustalar va materiallardan foydalanishni qo‘llab-quvvatlaydi.",
      "Yong‘in xavfsizligi va evakuatsiya yo‘llari tog‘ relyefiga moslab aniq belgilangan.",
      "Raqamli katalog va o‘qish zonalari an’anaviy kitob muhitini buzmaydigan tarzda birlashtirilgan.",
      "Keng ayvon ostida velosiped va piyoda sayohatchilar uchun dam olish joyi bor.",
      "Deraza romlari ingichka metalldan ishlanib, tog‘ ufqini maksimal darajada ochiq qoldiradi.",
      "Tabiiy shamollatish yozgi oylarda konditsionerga ehtiyojni kamaytiradi.",
      "Bino arxitekturasi shovqinli kurort emas, balki sokin intellektual maskan g‘oyasini ilgari suradi.",
      "Kutubxona loyihasi tabiat, bilim va arxitekturaning o‘zaro hurmatini ifodalaydi.",
      "Har bir qavatda kichik dam olish va ko‘rish nuqtalari mavjud.",
      "Tosh devorlarning fakturasi binoga mustahkamlik va tarixiy chuqurlik beradi.",
      "Mutolaa stollari yorug‘lik tushish burchagiga moslab, soya hosil qilmaydigan qilib qo‘yilgan.",
      "Loyiha mahalliy ekoturizm va madaniy marshrutlarga tabiiy qo‘shimcha bo‘la oladi.",
      "Tog‘ Kutubxonasi — balandlikdagi sokinlik va so‘z makoni.",
    ],
  },
};


const articleTitle = document.getElementById("articleTitle");
const articleMeta = document.getElementById("articleMeta");
const articleImage = document.getElementById("articleImage");
const articleSpecs = document.getElementById("articleSpecs");
const articleBody = document.getElementById("articleBody");

if (articleTitle && articleBody) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "pavilion";
  const project = PROJECTS_DATA[id] || PROJECTS_DATA.pavilion;

  document.title = `${project.title} — STUDIO`;
  articleTitle.textContent = project.title;
  if (articleMeta) articleMeta.textContent = project.meta;
  if (articleImage) {
    articleImage.src = project.image;
    articleImage.alt = project.title;
  }
  if (articleSpecs && project.specs) {
    articleSpecs.innerHTML = Object.entries(project.specs)
      .map(([k, v]) => `<div class="spec-item"><span>${k}</span><strong>${v}</strong></div>`)
      .join("");
  }
  articleBody.innerHTML = project.text.map((p) => `<p>${p}</p>`).join("");
}
