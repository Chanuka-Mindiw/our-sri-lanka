/* Bespoke trilingual real-photo showcases, topic photo banners and prevention visuals for Our Sri Lanka.
   All photographs are verified CC0 1.0 or Public Domain historical/heritage images from Wikimedia Commons. */
window.SITE_VISUALS = (() => {
  "use strict";
  const esc = v => String(v ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

  const sacrificeCopy = {
    si: {
      eyebrow: "අතීත කැපකිරීම සහ තරුණ හදවතේ වගකීම",
      title: "රට වෙනුවෙන් දිවි පිදූ හා දහදිය හෙළූ පරපුර — අද අපේ යුතුකම",
      intro: "අද අප නිදහසේ හුස්ම ගන්නා මේ දිවයින, නිදහස් අධ්‍යාපනය සහ සෞඛ්‍ය සේවාව ඉබේ පහළ වූ දේ නොවේ. සියවස් ගණනාවක් පුරා මුතුන් මිත්තන් තම රුධිරය, දහදිය සහ ජීවිත කැප කරමින් ගොඩනැගූ උරුමය රැකගෙන ඉදිරියට ගෙනයාම අද තරුණ පරපුරේ පරම වගකීමයි.",
      quote: "“එදා ඔවුන් ජීවිත පූජා කළේ අපට නිදහසේ නැඟී සිටීමටයි. අද අප අවංකව, දැනුමෙන් සහ විනයෙන් රට ගොඩනඟමුද?”",
      ctaYouth: "තරුණ වගකීම කියවන්න",
      ctaPatriotism: "දේශප්‍රේමය හා එකමුතුකම",
      panels: [
        {
          img: "parakrama-samudra.jpg",
          alt: "පොළොන්නරුව පරාක්‍රම සමුද්‍රයේ පුරාණ වේල්ල සහ සොරොව් පද්ධතිය",
          era: "පුරාණ ශිෂ්ටාචාරය",
          heading: "වැව්, දාගැබ් හා කෙත්වතු තැනූ දහදිය කැපකිරීම",
          text: "මහා පරාක්‍රම සමුද්‍රය, කලා වැව, යෝධ ඇළ වැනි විස්මිත වාරි පද්ධති තැනීමට එදා මිනිසුන් ගල්, පස් කරගහමින් තම ජීවිත කාලයම රටේ ආහාර සුරක්ෂිතතාවට කැප කළහ.",
          badge: "වැවයි දාගැබයි • ජීවන ශක්තිය"
        },
        {
          img: "sl-independence-1948.jpg",
          alt: "1948 නිදහස් උළෙලේ ඓතිහාසික සත්‍ය ඡායාරූපය",
          era: "නිදහස් සටන් (1818 • 1848 • 1948)",
          heading: "වහල්භාවය ප්‍රතික්ෂේප කර දිවි පිදූ විරුවෝ",
          text: "කැප්පෙටිපොළ, වීර පුරන් අප්පු, ගොංගාලේගොඩ බණ්ඩා ඇතුළු සිංහල, දෙමළ, මුස්ලිම් සියලු ජන කොටස්වල වීරයන් ගම් බිම් හා ජීවිත පූජා කළේ අනාගත දරුවන්ට නිදහස් රටක් ඉතිරි කිරීමටයි.",
          badge: "නිදහසේ ගිනිසිළුව • ධෛර්යය"
        },
        {
          img: "tea-workers-history.jpg",
          alt: "1880 දශකයේ ශ්‍රී ලංකාවේ තේ කර්මාන්තයේ වෙහෙසුණු වැඩකරන ජනතාවගේ සත්‍ය ඡායාරූපය",
          era: "නිදහස් අධ්‍යාපනය, සෞඛ්‍යය හා රට රැකි ශ්‍රමය",
          heading: "රටේ දැනුම, ආර්ථිකය සහ ආරක්ෂාව රැකි පරපුර",
          text: "නිදහස් අධ්‍යාපනය හා සෞඛ්‍යය ගොඩනැගූ පුරෝගාමීන්, කඳුකරයේ හා කෙත්බිම්වල වෙහෙසුණු කම්කරුවන්-ගොවීන්, හා ජාතික ආරක්ෂාව හා ආපදා ගලවාගැනීම් වෙනුවෙන් දිවි පිදූ සියලු දෙනා මේ මිහිමත පූජා කළේ ඔබේ හෙට දවසයි.",
          badge: "සේවය • පරිත්‍යාගය"
        },
        {
          img: "colombo-skyline.jpg",
          alt: "නවීන ශ්‍රී ලංකාවේ නගර දර්ශනය",
          era: "අද තරුණ පරපුරේ යුග මෙහෙවර",
          heading: "රට ගැන කැක්කුමෙන් වැඩ කරන නව පරපුර",
          text: "දැන් රටට අවශ්‍ය වන්නේ වෛරය හෝ පලා යාම නොව—අල්ලස ප්‍රතික්ෂේප කරන, තම වෘත්තිය උපරිම ගුණාත්මකව කරන, පරිසරය රකින, සමාජ අකටයුතුකම්වලට එරෙහිව නැඟී සිටින තරුණ ශක්තියයි.",
          badge: "අවංකකම • නවෝත්පාදනය"
        }
      ]
    },
    en: {
      eyebrow: "HERITAGE OF SACRIFICE & YOUTH DUTY",
      title: "Those Who Gave Their Lives and Sweat for Sri Lanka — Now Our Turn",
      intro: "The freedom, public education and healthcare we inherit today were not gifts of chance. Across centuries, ancestors from every corner and community of Sri Lanka sacrificed sweat, freedom and life itself so future generations could stand with dignity.",
      quote: "“They gave their lives so we could stand free. What will our generation build with our honesty, skill and courage today?”",
      ctaYouth: "Read Youth Responsibility",
      ctaPatriotism: "Patriotism & Unity",
      panels: [
        {
          img: "parakrama-samudra.jpg",
          alt: "Ancient dam and stone sluices of Parakrama Samudraya in Polonnaruwa, Sri Lanka",
          era: "ANCIENT BUILDERS",
          heading: "Lives Spent Engineering Tanks, Canals and Harvests",
          text: "Generations of builders carried earth and stone by hand to create Sri Lanka's ancient reservoirs and terraced fields, securing water and food for centuries to come.",
          badge: "Irrigation • Stewardship"
        },
        {
          img: "sl-independence-1948.jpg",
          alt: "Historic 1948 Sri Lanka Independence ceremony photograph",
          era: "FREEDOM STRUGGLES (1818 • 1848 • 1948)",
          heading: "Heroes Who Gave Their Lives Against Subjugation",
          text: "From the uprisings of 1818 and 1848 to civic independence leaders across Sinhala, Tamil, Muslim and all communities, countless Sri Lankans risked imprisonment and death so their children could live free.",
          badge: "Torch of Liberty • Courage"
        },
        {
          img: "tea-workers-history.jpg",
          alt: "Historical 1880s photograph of Sri Lankan tea sorting workers",
          era: "EDUCATION, HEALTH & FRONTLINE SERVICE",
          heading: "Pioneers and Working Hands Who Sustained the Island",
          text: "Reformers who championed free schools and clinics, farmers and plantation workers, teachers, healers, and rescuers and defenders who gave their lives in crises all paid the price for our tomorrow.",
          badge: "Service • Sacrifice"
        },
        {
          img: "colombo-skyline.jpg",
          alt: "Modern Sri Lanka skyline representing youth and national renewal",
          era: "YOUTH CARRYING THE TORCH TODAY",
          heading: "Turning Pride and Gratitude into Nation-Building",
          text: "True devotion to Sri Lanka today means refusing bribes, mastering world-class skills, uplifting rural families, protecting women and children, and working tirelessly for shared national renewal.",
          badge: "Integrity • Action"
        }
      ]
    },
    ta: {
      eyebrow: "தியாக மரபும் இளையோர் கடமையும்",
      title: "நாட்டிற்காக உயிரையும் உழைப்பையும் தந்த முன்னோர்கள் — இன்று நமது பொறுப்பு",
      intro: "இன்று நாம் சுவாசிக்கும் சுதந்திரம், இலவசக் கல்வி மற்றும் சுகாதார சேவை தற்செயலாகக் கிடைத்தவை அல்ல. பல நூற்றாண்டுகளாக இலங்கையின் அனைத்துச் சமூகங்களையும் சேர்ந்த முன்னோர்கள் தங்கள் வியர்வையையும் உயிரையும் தியாகம் செய்து உருவாக்கிய மரபை முன்னெடுத்துச் செல்வது இன்றைய இளையோரின் கடமையாகும்.",
      quote: "“நாம் தலைநிமிர்ந்து வாழ அவர்கள் உயிரைத் தியாகம் செய்தார்கள். இன்று நமது நேர்மை, திறமை மற்றும் துணிச்சலால் நாட்டை எவ்வாறு கட்டியெழுப்புவோம்?”",
      ctaYouth: "இளைஞர்களின் பொறுப்பு",
      ctaPatriotism: "நாட்டுப்பற்றும் ஒற்றுமையும்",
      panels: [
        {
          img: "parakrama-samudra.jpg",
          alt: "பொலன்னறுவை பராக்கிரம சமுத்திரத்தின் பண்டைய அணை மற்றும் மதகு",
          era: "பண்டைய கட்டமைப்பாளர்கள்",
          heading: "குளங்களையும் கால்வாய்களையும் உருவாக்கிய உழைப்பு",
          text: "பண்டைய நீர்ப்பாசனக் குளங்களையும் வயல்வெளிகளையும் கைகளால் மண்ணும் கல்லும் சுமந்து உருவாக்கிய முன்னோர்கள் எதிர்காலத் தலைமுறையின் உணவுப் பாதுகாப்பிற்காகத் தங்கள் வாழ்வை அர்ப்பணித்தனர்.",
          badge: "நீர்ப்பாசனம் • உழைப்பு"
        },
        {
          img: "sl-independence-1948.jpg",
          alt: "1948 இலங்கை சுதந்திர விழாவின் வரலாற்றுப் புகைப்படம்",
          era: "சுதந்திரப் போராட்டங்கள் (1818 • 1848 • 1948)",
          heading: "அடிமைத்தனத்தை எதிர்த்து உயிர்நீத்த வீரர்கள்",
          text: "1818 மற்றும் 1848 எழுச்சிகள் முதல் அனைத்துச் சமூகங்களையும் சேர்ந்த சுதந்திரத் தலைவர்கள் வரை எண்ணற்ற இலங்கையர்கள் வருங்காலச் சந்ததி சுதந்திரமாக வாழத் தங்கள் உயிரையும் சுதந்திரத்தையும் தியாகம் செய்தனர்.",
          badge: "விடுதலைச் சுடர் • துணிச்சல்"
        },
        {
          img: "tea-workers-history.jpg",
          alt: "1880களின் இலங்கையில் தேயிலை பிரிக்கும் தொழிலாளர்களின் வரலாற்றுப் புகைப்படம்",
          era: "கல்வி, சுகாதாரம் மற்றும் முன்வரிசைத் தியாகம்",
          heading: "நாட்டைக் காத்த முன்னோடிகளும் உழைப்பாளிகளும்",
          text: "இலவசக் கல்வியும் மருத்துவமும் உருவாக்கிய முன்னோடிகள், வயல்களிலும் தோட்டங்களிலும் உழைத்த மக்கள், மற்றும் நெருக்கடிகளிலும் பாதுகாப்பிலும் உயிர்த்தியாகம் செய்த அனைவரும் நமது நாளைக்காகப் பாடுபட்டனர்.",
          badge: "சேவை • அர்ப்பணிப்பு"
        },
        {
          img: "colombo-skyline.jpg",
          alt: "நவீன இலங்கையின் நகரக் காட்சி",
          era: "இன்றைய இளையோரின் வரலாற்றுப் பணி",
          heading: "நாட்டின் மீது அக்கறையுடன் உழைக்கும் புதிய தலைமுறை",
          text: "இன்று நாட்டுப்பற்று என்பது லஞ்சத்தை மறுத்தல், உலகத் தரத் திறன்களைக் கற்றல், சமூக அநீதிகளைத் தடுத்தல், இயற்கையைப் பேணுதல் மற்றும் அனைத்து மக்களின் மேம்பாட்டிற்காக நேர்மையாக உழைப்பதாகும்.",
          badge: "நேர்மை • புதுமை"
        }
      ]
    }
  };

  function renderSacrificeShowcase(lang, showButtons = true) {
    const c = sacrificeCopy[lang] || sacrificeCopy.en;
    const cards = c.panels.map((p, i) => `
      <article class="story-card reveal" style="--delay:${i * 75}ms">
        <div class="story-art">
          <img class="story-photo" src="${esc(p.img)}" alt="${esc(p.alt)}" loading="lazy">
        </div>
        <div class="story-body">
          <span class="story-era">${esc(p.era)}</span>
          <h3>${esc(p.heading)}</h3>
          <p>${esc(p.text)}</p>
          <span class="story-badge">✦ ${esc(p.badge)}</span>
        </div>
      </article>`).join("");
    const btns = showButtons ? `
      <div class="story-actions">
        <a class="btn primary" href="youth.html">${esc(c.ctaYouth)} ↗</a>
        <a class="btn secondary" href="patriotism.html">${esc(c.ctaPatriotism)} ↗</a>
      </div>` : "";
    return `
      <div class="sacrifice-showcase">
        <div class="story-header reveal">
          <span class="eyebrow">${esc(c.eyebrow)}</span>
          <h2>${esc(c.title)}</h2>
          <p class="story-intro">${esc(c.intro)}</p>
        </div>
        <div class="story-grid">${cards}</div>
        <blockquote class="story-quote reveal">${esc(c.quote)}</blockquote>
        ${btns}
      </div>`;
  }

  const topicPhotos = {
    "culture-heritage": {
      img: "polonnaruwa-vatadage.jpg",
      si: { title: "පොළොන්නරුව වටදාගෙය — අතීත ශිල්පීය උරුමය", cap: "ශ්‍රී ලංකාවේ ඓතිහාසික ගල් කැටයම් හා වාස්තු විද්‍යාත්මක උරුමය අනාගත පරපුර වෙනුවෙන් ආරක්ෂා කිරීම සැමගේ වගකීමකි." },
      en: { title: "Polonnaruwa Vatadage — Living Stone Heritage", cap: "Preserving Sri Lanka's ancient craftsmanship, irrigation works and multicultural monuments keeps history alive for future generations." },
      ta: { title: "பொலன்னறுவை வட்டதாகே — பண்டைய கலை மரபு", cap: "இலங்கையின் வரலாற்றுச் சிற்பங்களையும் பன்முகப் பண்பாட்டு நினைவுச்சின்னங்களையும் எதிர்காலத் தலைமுறைக்காகப் பாதுகாப்பது நம் கடமையாகும்." }
    },
    "agriculture": {
      img: "paddy-fields.jpg",
      si: { title: "ශ්‍රී ලංකාවේ වී ගොවිතැන හා ආහාර සුරක්ෂිතතාව", cap: "පස, ජලය සහ ගොවියාගේ ශ්‍රමය ආරක්ෂා කිරීමෙන් රටේ ආහාර සුරක්ෂිතතාව තහවුරු වේ." },
      en: { title: "Sri Lankan Paddy Fields & Food Security", cap: "Protecting fertile soil, tank irrigation and fair farmer prices builds lasting national food resilience." },
      ta: { title: "இலங்கையின் நெல் வயல்களும் உணவுப் பாதுகாப்பும்", cap: "வளமான மண், குளப் பாசனம் மற்றும் விவசாயிகளுக்கான நியாய விலை தேசிய உணவுப் பாதுகாப்பை வலுப்படுத்தும்." }
    },
    "environment": {
      img: "tea-highlands.jpg",
      si: { title: "නුවරඑළිය කඳුකර හරිත පරිසර පද්ධතිය", cap: "මධ්‍යම කඳුකරයේ ජල පෝෂක, වනාන්තර හා පස සුරැකීම මුළු දිවයිනේම ජල සැපයුම රකී." },
      en: { title: "Central Highlands & Watershed Stewardship", cap: "Protecting highland forests, streams and soils safeguards clean water and climate stability across the island." },
      ta: { title: "மத்திய மலைநாட்டுப் பசுமையும் நீர்ப்பிடிப்புப் பாதுகாப்பும்", cap: "மலைநாட்டுக் காடுகளையும் நீரோடைகளையும் பாதுகாப்பது நாடு முழுவதற்குமான குடிநீரைக் காக்கும்." }
    },
    "economy": {
      img: "tea-highlands.jpg",
      si: { title: "අගය එකතු කළ දේශීය නිෂ්පාදන හා තිරසර ආර්ථිකය", cap: "තේ, කුළුබඩු, කෘෂිකර්මය හා තාක්ෂණ සේවා උසස් ප්‍රමිතියෙන් අපනයනය කිරීම ආර්ථිකය ශක්තිමත් කරයි." },
      en: { title: "Value-Added Exports & Sustainable Enterprise", cap: "Combining Sri Lanka's highland agriculture, crafts and modern digital services drives enduring growth." },
      ta: { title: "மதிப்புக் கூட்டப்பட்ட ஏற்றுமதியும் நிலையான பொருளாதாரமும்", cap: "இலங்கையின் விவசாயம், கைவினை மற்றும் நவீன டிஜிட்டல் சேவைகளைத் தரத்துடன் இணைப்பது வளர்ச்சியைத் தரும்." }
    },
    "law-rights": {
      img: "colombo-town-hall.jpg",
      si: { title: "නගර සභා හා පොදු ආයතනවල වගවීම", cap: "පොදු ආයතන විනිවිදභාවයෙන් හා නීතියේ ආධිපත්‍යය යටතේ ක්‍රියාත්මක වන විට පුරවැසි විශ්වාසය ගොඩනැගේ." },
      en: { title: "Civic Institutions & Transparent Governance", cap: "Public councils and offices serve citizens best when governed by equal law, receipts and the Right to Information." },
      ta: { title: "பொது நிறுவனங்களும் வெளிப்படையான ஆட்சியும்", cap: "சமமான சட்டம் மற்றும் தகவல் அறியும் உரிமையின் கீழ் பொது நிறுவனங்கள் இயங்கும்போது குடிமக்கள் நம்பிக்கை வளரும்." }
    },
    "citizens": {
      img: "colombo-town-hall.jpg",
      si: { title: "පළාත් පාලනය හා සක්‍රීය පුරවැසි සහභාගීත්වය", cap: "පොදු සේවා, පිරිසිදුකම සහ පළාත් පාලන තීරණ ගැන විමසිලිමත් වීම සෑම පුරවැසියෙකුගේම වගකීමකි." },
      en: { title: "Local Governance & Active Citizenship", cap: "Caring for shared public spaces and engaging constructively with local councils strengthens democracy." },
      ta: { title: "உள்ளூராட்சியும் பொறுப்புள்ள குடிமைப் பங்கேற்பும்", cap: "பொது இடங்களைப் பேணி உள்ளூராட்சி அமைப்புகளுடன் ஆக்கபூர்வமாக இணைந்து செயல்படுவது ஜனநாயகத்தை வலுப்படுத்தும்." }
    },
    "security": {
      img: "colombo-cenotaph.jpg",
      si: { title: "කොළඹ රණවිරු ස්මාරකය — ජාතික ආරක්ෂාව හා සාමය", cap: "රටේ ආරක්ෂාව වෙනුවෙන් කැපවූ සැමට ගෞරවය දක්වන අතරම නීතිය, විශ්වාසය හා සූදානම තුළින් සාමය රකිමු." },
      en: { title: "Colombo Cenotaph — Honouring Service & Peace", cap: "Honouring sacrifice alongside equal law, cybersecurity, disaster readiness and harmony across communities." },
      ta: { title: "கொழும்பு நினைவுத் தூபி — தியாகமும் அமைதியும்", cap: "தியாகத்தைப் போற்றும் அதே வேளையில் சமமான சட்டம், இணையப் பாதுகாப்பு மற்றும் பேரிடர் தயார்நிலையால் அமைதியைக் காப்போம்." }
    }
  };

  function renderTopicPhotoBanner(pageId, lang) {
    const item = topicPhotos[pageId];
    if (!item) return "";
    const copy = item[lang] || item.en;
    return `
      <figure class="photo-feature reveal">
        <img src="${esc(item.img)}" alt="${esc(copy.title)}" loading="lazy">
        <figcaption>
          <strong>${esc(copy.title)}</strong>
          <span>${esc(copy.cap)}</span>
        </figcaption>
      </figure>`;
  }

  const preventionCopy = {
    si: {
      eyebrow: "දත්ත සහ වැළැක්වීමේ දෘශ්‍ය විග්‍රහය",
      title: "සමාජ අකටයුතුකම් ඇතිවන මඟ හා එය වළක්වන ආකාරය",
      intro: "ළමා හා යොවුන් වියේදී මතු වන හැඟීම් නිවැරදිව මඟ නොපෙන්වූ විට අපරාධ දක්වා වර්ධනය විය හැකි ආකාරයත්, පවුල-පාසල-නීතිය එක්ව එය නතර කරන ආකාරයත් පහත රූප සටහනින් දැක්වේ.",
      riskTitle: "අවදානම් මාවත (මඟ පෙන්වීමක් නොමැති විට)",
      riskSteps: [
        "1. කුඩා වියේ ලැජ්ජාව හා නිහඬතාව",
        "2. අන්තර්ජාල හිංසනකාරී අන්තර්ගතය",
        "3. පාසලේ සීමා/හිරිහැර නොසලකා හැරීම",
        "4. මත්ද්‍රව්‍ය හා දඬුවම් රහිත බව",
        "5. බරපතළ ලිංගික අපරාධ හා සමාජ පරිහානිය"
      ],
      safeTitle: "ආරක්ෂිත මාවත (වැළැක්වීමේ පවුර)",
      safeSteps: [
        "1. නිවසේ විවෘත සංවාදය හා ගෞරවය",
        "2. පාසල් ජීවන කුසලතා හා උපදේශනය",
        "3. ඩිජිටල් සීමා හා කැමැත්ත ඉගැන්වීම",
        "4. 1929 / පොලිස් ළමා කාර්යාංශ කඩිනම් නීතිය",
        "5. ආරක්ෂිත පුරවැසියන් හා දියුණු ආර්ථිකය"
      ],
      chartTitle: "ශ්‍රී ලංකාවේ වාර්ෂික වාර්තාගත දත්ත දළ විශ්ලේෂණය (නිල මූලාශ්‍ර)",
      chartSub: "සැලකිය යුතුයි: ලැජ්ජාව හා බිය නිසා සැබෑ සිදුවීම්වලින් විශාල කොටසක් වාර්තා නොවේ.",
      bars: [
        { label: "පොලිස් බරපතළ ලිංගික අපරාධ (2023)", val: "2,569", pct: 68, note: "2022 දී 2,540 (පොලිස්/ජනලේඛන දත්ත)" },
        { label: "NCPA 1929 ළමා ආරක්ෂණ පැමිණිලි (2025)", val: "10,455+", pct: 95, note: "2022: 10,497 | 2023: 9,436 | 2024: 8,746" },
        { label: "පොදු ප්‍රවාහනයේ ලිංගික හිංසන (UNFPA)", val: "90%", pct: 90, note: "කාන්තාවන් අත්විඳ ඇත • පොලිසියට යාම: 4% පමණි" },
        { label: "හිංසනය දැක නිහඬ වන පිරිස (UNFPA)", val: "82%", pct: 82, note: "මැදිහත් නොවීම අපරාධකරුවන්ට ධෛර්යය දෙයි" },
        { label: "ජීවිත කාලයේ හිංසනයට ලක්වන කාන්තාවන්", val: "25% (1/4)", pct: 50, note: "වයස 15ට වැඩි කාන්තාවන් 4න් 1ක් (ජාතික දත්ත)" }
      ],
      impactTitle: "සමාජ පරිහානිය තුළින් රටට සිදුවන බලපෑම",
      impacts: [
        "වින්දිතයන්ට ජීවිත කාලය පුරා මානසික කම්පනය, විශාදය හා අධ්‍යාපනය අහිමි වීම",
        "කාන්තාවන් පොදු ප්‍රවාහනයෙන් හා රැකියා වෙළෙඳපොළෙන් ඉවත් වීම නිසා ජාතික ආර්ථිකය හැකිලීම",
        "පවුල් බිඳවැටීම, අධිකරණ-රෝහල් හා බන්ධනාගාර පිරිවැය ඉහළ යාම",
        "දරුවන්ගේ ආරක්ෂාව හා රටේ ජාත්‍යන්තර සංචාරක කීර්තිනාමය පළුදු වීම"
      ]
    },
    en: {
      eyebrow: "ESCALATION PATHWAY & SRI LANKA DATA",
      title: "How Unguided Impulses Escalate — and How Society Stops Crime",
      intro: "Sexual offences rarely appear overnight. Understanding how unguided adolescent curiosity, harmful media, school silence and impunity interact—alongside verified Sri Lankan annual statistics—shows exactly where families, schools and laws must intervene.",
      riskTitle: "Unchecked Escalation Pathway",
      riskSteps: [
        "1. Childhood shame & zero open guidance",
        "2. Violent online pornography & peer myths",
        "3. School ignoring teasing & boundary breaches",
        "4. Alcohol/substance misuse & victim-blaming",
        "5. Sexual offences & deep social decay"
      ],
      safeTitle: "Protective Prevention Pathway",
      safeSteps: [
        "1. Warm family talk & respect for boundaries",
        "2. School counselling, consent & life-skills",
        "3. Healthy digital habits & adult supervision",
        "4. Bystander action & 1929 / Police enforcement",
        "5. Safe citizens & stronger national economy"
      ],
      chartTitle: "Reported Annual Figures in Sri Lanka (Verified Official Sources)",
      chartSub: "Note: Official records reflect only reported cases; stigma causes widespread underreporting.",
      bars: [
        { label: "Police-Recorded Grave Sexual Offences (2023)", val: "2,569", pct: 68, note: "2,540 in 2022 (Sri Lanka Police / DCS Crime Abstracts)" },
        { label: "NCPA 1929 Child Protection Complaints (2025)", val: "10,455+", pct: 95, note: "2022: 10,497 | 2023: 9,436 | 2024: 8,746" },
        { label: "Women Harassed on Public Transit (UNFPA)", val: "90%", pct: 90, note: "Experienced harassment • Only 4% sought police help" },
        { label: "Bystander Silence During Transit Abuse (UNFPA)", val: "82%", pct: 82, note: "Public silence emboldens repeat offenders" },
        { label: "Women Facing Violence Since Age 15 (DCS/UN)", val: "25% (1 in 4)", pct: 50, note: "Directly limits education, mobility and labour participation" }
      ],
      impactTitle: "National Damage Caused by Social Decay",
      impacts: [
        "Lifelong trauma, depression, self-harm risk and lost schooling for survivors",
        "Women deterred from buses, night shifts and jobs—shrinking economic output",
        "Broken families and heavy burdens on courts, hospitals and rehabilitation",
        "Erosion of trust in neighbourhoods and harm to Sri Lanka's global reputation"
      ]
    },
    ta: {
      eyebrow: "தரவுகளும் தடுப்பு வரைபடமும்",
      title: "சமூகக் குற்றங்கள் எவ்வாறு வளர்கின்றன — அவற்றை எவ்வாறு தடுப்பது?",
      intro: "பாலியல் குற்றங்கள் ஒரே நாளில் உருவாவதில்லை. வழிகாட்டப்படாத இளமை உணர்வுகள், இணைய ஆபாசம், பள்ளி மௌனம் மற்றும் தண்டனையின்மை ஆகியவை எவ்வாறு இணைகின்றன என்பதையும் இலங்கையின் அதிகாரப்பூர்வ வருடாந்தத் தரவுகளையும் கீழே காணலாம்.",
      riskTitle: "வழிகாட்டலற்ற ஆபத்துப் பாதை",
      riskSteps: [
        "1. சிறு வயது வெட்கமும் வழிகாட்டலின்மையும்",
        "2. வன்முறை இணைய ஆபாசமும் நண்பர் கட்டுக்கதைகளும்",
        "3. பள்ளியில் கேலியும் எல்லை மீறலும் அலட்சியப்படுத்தப்படல்",
        "4. போதைப் பழக்கமும் பாதிக்கப்பட்டவரைக் குறை கூறலும்",
        "5. பாலியல் குற்றங்களும் ஆழமான சமூகச் சீரழிவும்"
      ],
      safeTitle: "பாதுகாப்பான தடுப்புப் பாதை",
      safeSteps: [
        "1. குடும்பத்தில் திறந்த உரையாடலும் எல்லை மதிப்பும்",
        "2. பள்ளி ஆலோசனை, சம்மதம் மற்றும் வாழ்க்கைத் திறன்",
        "3. பாதுகாப்பான டிஜிட்டல் பழக்கங்களும் கண்காணிப்பும்",
        "4. 1929 / காவல்துறை விரைவு நீதியும் சமூகக் குரலும்",
        "5. பாதுகாப்பான குடிமக்களும் வலுவான பொருளாதாரமும்"
      ],
      chartTitle: "இலங்கையின் வருடாந்தப் பதிவு செய்யப்பட்ட தரவுகள் (அதிகாரப்பூர்வ ஆதாரங்கள்)",
      chartSub: "குறிப்பு: இவை புகாரளிக்கப்பட்டவை மட்டுமே; சமூக அச்சத்தால் பல சம்பவங்கள் பதிவாவதில்லை.",
      bars: [
        { label: "காவல்துறைப் பதிவு பாரிய பாலியல் குற்றங்கள் (2023)", val: "2,569", pct: 68, note: "2022 இல் 2,540 (இலங்கை காவல்துறை / புள்ளிவிவரத் திணைக்களம்)" },
        { label: "NCPA 1929 சிறுவர் பாதுகாப்புப் புகார்கள் (2025)", val: "10,455+", pct: 95, note: "2022: 10,497 | 2023: 9,436 | 2024: 8,746" },
        { label: "பொதுப் போக்குவரத்தில் பெண்கள் துன்புறுத்தல் (UNFPA)", val: "90%", pct: 90, note: "அனுபவித்தவர்கள் • காவல்துறையை அணுகியோர் 4% மட்டுமே" },
        { label: "துன்புறுத்தலைக் கண்டு மௌனமானோர் (UNFPA)", val: "82%", pct: 82, note: "பார்வையாளர் மௌனம் குற்றவாளிகளுக்குத் துணிவு தருகிறது" },
        { label: "15 வயதுக்குப் பின் வன்முறைக்குள்ளான பெண்கள்", val: "25% (1/4)", pct: 50, note: "கல்வியையும் பெண்கள் வேலைவாய்ப்பையும் நேரடியாகக் குறைக்கிறது" }
      ],
      impactTitle: "சமூகச் சீரழிவால் நாட்டிற்கு ஏற்படும் பாதிப்புகள்",
      impacts: [
        "பாதிக்கப்பட்டவர்களுக்கு வாழ்நாள் மன அதிர்ச்சி, மனச்சோர்வு மற்றும் கல்வி இழப்பு",
        "பெண்கள் பொதுப் போக்குவரத்தையும் பணிகளையும் தவிர்ப்பதால் பொருளாதார இழப்பு",
        "குடும்பச் சிதைவு மற்றும் நீதிமன்ற, மருத்துவமனைச் செலவுகள் அதிகரிப்பு",
        "சமூக நம்பிக்கை சிதைவதும் இலங்கையின் சர்வதேச நற்பெயருக்குக் களங்கமும்"
      ]
    }
  };

  function renderSocialPreventionVisuals(lang) {
    const c = preventionCopy[lang] || preventionCopy.en;
    const riskFlow = c.riskSteps.map((s, i) => `
      <div class="flow-step risk-step"><span>${esc(s)}</span>${i < c.riskSteps.length - 1 ? '<i aria-hidden="true">↓</i>' : ''}</div>`).join("");
    const safeFlow = c.safeSteps.map((s, i) => `
      <div class="flow-step safe-step"><span>${esc(s)}</span>${i < c.safeSteps.length - 1 ? '<i aria-hidden="true">↓</i>' : ''}</div>`).join("");

    const barsHtml = c.bars.map(b => `
      <div class="stat-row">
        <div class="stat-top"><strong>${esc(b.label)}</strong><span class="stat-val">${esc(b.val)}</span></div>
        <div class="stat-track" aria-hidden="true"><div class="stat-fill" style="--target:${b.pct}%"></div></div>
        <small>${esc(b.note)}</small>
      </div>`).join("");

    const impactsHtml = c.impacts.map(item => `<li>${esc(item)}</li>`).join("");

    return `
      <section class="prevention-visuals reveal" aria-label="${esc(c.title)}">
        <span class="eyebrow">${esc(c.eyebrow)}</span>
        <h2>${esc(c.title)}</h2>
        <p class="vis-intro">${esc(c.intro)}</p>
        <div class="pathway-grid">
          <div class="pathway-box risk-box">
            <h3>⚠ ${esc(c.riskTitle)}</h3>
            <div class="flow-list">${riskFlow}</div>
          </div>
          <div class="pathway-box safe-box">
            <h3>✓ ${esc(c.safeTitle)}</h3>
            <div class="flow-list">${safeFlow}</div>
          </div>
        </div>
        <div class="data-panel reveal">
          <div class="data-head">
            <h3>📊 ${esc(c.chartTitle)}</h3>
            <p>${esc(c.chartSub)}</p>
          </div>
          <div class="stat-bars">${barsHtml}</div>
        </div>
        <div class="impact-panel reveal">
          <h3>🏛️ ${esc(c.impactTitle)}</h3>
          <ul class="impact-list">${impactsHtml}</ul>
        </div>
      </section>`;
  }

  return { renderSacrificeShowcase, renderTopicPhotoBanner, renderSocialPreventionVisuals };
})();
