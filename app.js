(() => {
  "use strict";
  const DATA = window.SITE_DATA;
  if (!DATA || !Array.isArray(DATA.pages)) return;
  const pages = DATA.pages;
  const byId = Object.fromEntries(pages.map(p => [p.id, p]));
  const pageId = document.body.dataset.page || "home";
  const page = byId[pageId] || byId.home;
  const langNames = {si:"සිංහල", en:"English", ta:"தமிழ்"};
  const ui = {
    si:{
      skip:"ප්‍රධාන අන්තර්ගතයට යන්න",
      home:"මුල් පිටුව",
      topics:"සියලු මාතෘකා",
      menu:"මෙනුව",
      language:"භාෂාව",
      languages:"භාෂා",
      read:"ලිපිය කියවන්න",
      more:"තව කියවන්න",
      search:"මාතෘකාවක් හෝ පදයක් සොයන්න…",
      all:"සියල්ල",
      people:"වයස් කාණ්ඩ සහ පවුල",
      education:"අධ්‍යාපනය සහ කුසලතා",
      society:"සමාජය සහ පුරවැසිභාවය",
      health:"සෞඛ්‍යය සහ සුවතාව",
      future:"රටේ අනාගතය සහ ආරක්ෂාව",
      directory:"මාතෘකා නාමාවලිය",
      directoryIntro:"ඔබට අවශ්‍ය මාතෘකාව තෝරන්න. සෑම පිටුවකම සවිස්තරාත්මක විග්‍රහයන්, ප්‍රායෝගික උදාහරණ සහ ක්‍රියාමාර්ග ඇත.",
      noResults:"ඔබ සෙවූ මාතෘකාව හමු වුණේ නැහැ.",
      contents:"මෙම පිටුවේ අන්තර්ගතය",
      actions:"ඔබට කළ හැකි ප්‍රායෝගික දේ",
      back:"සියලු මාතෘකා වෙත",
      related:"තවත් කියවන්න",
      sources:"නිල තොරතුරු සහ මූලාශ්‍ර",
      note:"මෙහි අන්තර්ගතය සාමාන්‍ය දැනුවත් කිරීම සඳහාය. වෛද්‍ය, නීතිමය හෝ හදිසි තීරණ සඳහා සුදුසු වෘත්තිකයන් සහ නිල ආයතන අමතන්න.",
      childHelp:"දරුවෙකුගේ ආරක්ෂාව ගැන සැකයක් හෝ අවශ්‍යතාවක් තිබේද?",
      childHelpText:"1929 ළමා උපකාරක සේවාව — නොමිලේ, පැය 24 පුරා, සිංහල, දෙමළ සහ ඉංග්‍රීසි භාෂාවලින්.",
      mentalHelp:"මානසික පීඩනයක් හෝ හදිසි මානසික සහායක් අවශ්‍යද?",
      mentalHelpText:"ජාතික මානසික සෞඛ්‍ය උපකාරක සේවාව 1926 — රහසිගත, ගෞරවනීය උපදේශනය සහ මඟ පෙන්වීම.",
      emergencyHelp:"හදිසි ආපදා හෝ ගිලන් රථ සේවා අවශ්‍යද?",
      emergencyHelpText:"1990 සුව සැරිය ගිලන් රථ සේවාව • 117 ආපදා කළමනාකරණ මධ්‍යස්ථානය • 119 පොලිස් හදිසි ඇමතුම්.",
      learnMore:"නිල තොරතුරු බලන්න",
      footerAbout:"දැනුවත්, කරුණාවන්ත, නීතිගරුක සහ වගකීම් සහිත ශ්‍රී ලාංකික සමාජයක් ගොඩනැගීමට පුරවැසියන්ට මඟ පෙන්වන ත්‍රෛභාෂික අධ්‍යාපනික මුලපිරීමක්.",
      footerExplore:"ගවේෂණය",
      footerSources:"නිල මූලාශ්‍ර",
      rights:"සියලු දෙනාට ගෞරවය • සියලු දෙනාට අවස්ථාව",
      pageCount:"විස්තරාත්මක මාතෘකා",
      sectionsUnit:"කොටස්",
      minRead:"මිනිත්තු කියවීම",
      brandSub:"ප්‍රජාව • දැනුම • වගකීම",
      heroEyebrow:"අපේ ශ්‍රී ලංකාව · ත්‍රෛභාෂික පුරවැසි දැනුම් මඟ",
      moe:"අධ්‍යාපන අමාත්‍යාංශය",
      moh:"සෞඛ්‍ය අමාත්‍යාංශය",
      cbsl:"ශ්‍රී ලංකා මහ බැංකුව",
      slbfe:"විදේශ සේවා නියුක්ති කාර්යාංශය",
      dmc:"ආපදා කළමනාකරණ මධ්‍යස්ථානය"
    },
    en:{
      skip:"Skip to main content",
      home:"Home",
      topics:"All topics",
      menu:"Menu",
      language:"Language",
      languages:"Languages",
      read:"Read article",
      more:"Read more",
      search:"Search a topic or keyword…",
      all:"All",
      people:"Age groups & family",
      education:"Education & skills",
      society:"Society & citizenship",
      health:"Health & wellbeing",
      future:"Nation’s future & safety",
      directory:"Explore the topics",
      directoryIntro:"Choose a topic. Every guide includes broad, in-depth analysis, real-life context and practical actions.",
      noResults:"No matching topics were found.",
      contents:"On this page",
      actions:"What you can do",
      back:"Back to all topics",
      related:"Continue reading",
      sources:"Official information",
      note:"This content is for general awareness. For medical, legal or emergency decisions, contact qualified professionals and official authorities.",
      childHelp:"Concerned about a child's safety or wellbeing?",
      childHelpText:"1929 Childline — free, 24 hours, in Sinhala, Tamil and English.",
      mentalHelp:"Need support for emotional distress or mental health?",
      mentalHelpText:"1926 National Mental Health Helpline (NIMH) — confidential, respectful guidance and support.",
      emergencyHelp:"Facing a medical, rescue or disaster emergency?",
      emergencyHelpText:"1990 Suwa Seriya Ambulance • 117 Disaster Management Centre • 119 Police Emergency.",
      learnMore:"View official information",
      footerAbout:"A trilingual educational initiative guiding citizens towards a knowledgeable, compassionate, lawful and responsible society.",
      footerExplore:"Explore",
      footerSources:"Official sources",
      rights:"Dignity for all • Opportunity for all",
      pageCount:"in-depth topics",
      sectionsUnit:"sections",
      minRead:"min read",
      brandSub:"COMMUNITY • KNOWLEDGE • RESPONSIBILITY",
      heroEyebrow:"OUR SRI LANKA · CIVIC LEARNING GUIDE",
      moe:"Ministry of Education",
      moh:"Ministry of Health",
      cbsl:"Central Bank of Sri Lanka",
      slbfe:"SLBFE",
      dmc:"Disaster Management Centre"
    },
    ta:{
      skip:"முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்",
      home:"முகப்பு",
      topics:"அனைத்து தலைப்புகள்",
      menu:"மெனு",
      language:"மொழி",
      languages:"மொழிகள்",
      read:"கட்டுரையை வாசிக்க",
      more:"மேலும் படிக்க",
      search:"தலைப்பு அல்லது சொல்லைத் தேடுங்கள்…",
      all:"அனைத்தும்",
      people:"வயது பிரிவுகள் மற்றும் குடும்பம்",
      education:"கல்வி மற்றும் திறன்கள்",
      society:"சமூகம் மற்றும் குடிமை",
      health:"சுகாதாரம் மற்றும் நலன்",
      future:"நாட்டின் எதிர்காலம் மற்றும் பாதுகாப்பு",
      directory:"தலைப்புகளை ஆராயுங்கள்",
      directoryIntro:"உங்களுக்கு தேவையான தலைப்பைத் தேர்ந்தெடுக்கவும். ஒவ்வொரு வழிகாட்டியிலும் விரிவான விளக்கங்கள், நிஜ உதாரணங்கள் மற்றும் நடைமுறை நடவடிக்கைகள் உள்ளன.",
      noResults:"பொருந்தும் தலைப்புகள் எதுவும் இல்லை.",
      contents:"இந்தப் பக்கத்தின் உள்ளடக்கம்",
      actions:"நீங்கள் செய்யக்கூடிய நடைமுறைகள்",
      back:"அனைத்து தலைப்புகளுக்கும் திரும்பு",
      related:"தொடர்ந்து வாசிக்க",
      sources:"அதிகாரப்பூர்வ தகவல்",
      note:"இந்த உள்ளடக்கம் பொதுவிழிப்புணர்வுக்காக மட்டுமே. மருத்துவ, சட்ட அல்லது அவசர முடிவுகளுக்கு தகுதியான நிபுணர்களையும் அதிகாரிகளையும் அணுகவும்.",
      childHelp:"குழந்தையின் பாதுகாப்பு அல்லது நலன் குறித்து கவலையா?",
      childHelpText:"1929 சிறுவர் உதவி — இலவசம், 24 மணி நேரம், சிங்களம், தமிழ், ஆங்கிலத்தில்.",
      mentalHelp:"மன அழுத்தம் அல்லது மனநல உதவி தேவையா?",
      mentalHelpText:"1926 தேசிய மனநல உதவி இலக்கம் (NIMH) — இரகசியமான, மரியாதையான ஆலோசனையும் வழிகாட்டலும்.",
      emergencyHelp:"மருத்துவம், மீட்பு அல்லது பேரிடர் அவசரமா?",
      emergencyHelpText:"1990 சுவ செரிய அம்புலன்ஸ் • 117 பேரிடர் முகாமைத்துவ நிலையம் • 119 காவல்துறை அவசர அழைப்பு.",
      learnMore:"அதிகாரப்பூர்வ தகவலைப் பார்க்கவும்",
      footerAbout:"அறிவு, கருணை, சட்ட மதிப்பு மற்றும் பொறுப்புணர்வு கொண்ட சமூகத்தை உருவாக்க குடிமக்களுக்கு வழிகாட்டும் மும்மொழி கல்வி முயற்சி.",
      footerExplore:"ஆராயுங்கள்",
      footerSources:"அதிகாரப்பூர்வ ஆதாரங்கள்",
      rights:"அனைவருக்கும் மரியாதை • அனைவருக்கும் வாய்ப்பு",
      pageCount:"விரிவான தலைப்புகள்",
      sectionsUnit:"பகுதிகள்",
      minRead:"நிமிட வாசிப்பு",
      brandSub:"சமூகம் • அறிவு • பொறுப்பு",
      heroEyebrow:"எங்கள் இலங்கை · மும்மொழி குடிமைக் கல்வி வழிகாட்டி",
      moe:"கல்வி அமைச்சு",
      moh:"சுகாதார அமைச்சு",
      cbsl:"இலங்கை மத்திய வங்கி",
      slbfe:"வெளிநாட்டு வேலைவாய்ப்பு பணியகம்",
      dmc:"பேரிடர் முகாமைத்துவ நிலையம்"
    }
  };
  let lang = "si";
  try { lang = localStorage.getItem("osl-language") || "si"; } catch (_) {}
  if (!ui[lang]) lang = "si";
  const t = key => ui[lang][key] || key;
  const v = obj => (obj && (obj[lang] || obj.en || obj.si)) || "";
  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const href = p => p.id === "home" ? "index.html" : p.file;
  const profileFor = {
    home:"community",
    children:"child", "early-years":"child", "school-values":"child", "school-safety":"child", "teen-life":"child", parents:"child",
    youth:"youth", sports:"youth",
    teachers:"learning", learning:"learning", vocational:"learning",
    citizens:"community", helping:"community", patriotism:"community", faith:"community", security:"community", society:"community", environment:"community", digital:"community", sources:"community", adults:"community", "law-rights":"community", "culture-heritage":"community", "social-justice":"community",
    migration:"migration", economy:"migration", agriculture:"migration",
    healthcare:"healthcare", cancer:"healthcare", "mental-health":"healthcare", nutrition:"healthcare",
    elders:"elders",
    relationships:"relationships",
    future:"future", "road-safety":"future", "disaster-readiness":"future"
  };
  const categoryFor = id => {
    if (["children","early-years","school-values","school-safety","teen-life","youth","adults","elders","parents"].includes(id)) return "people";
    if (["teachers","learning","vocational"].includes(id)) return "education";
    if (["healthcare","cancer","mental-health","nutrition"].includes(id)) return "health";
    if (["migration","economy","future","security","environment","sports","agriculture","road-safety","disaster-readiness"].includes(id)) return "future";
    return "society";
  };
  const extra = window.SITE_EXTRA || {};
  const details = window.SITE_DETAILS || {};
  const visuals = window.SITE_VISUALS || null;
  const enriched = pages.map(p => {
    if (p.id === "home") return p;
    const profile = extra[profileFor[p.id]];
    const sections = [...p.sections];
    const detail = details[p.id];
    if (detail) {
      if (Array.isArray(detail.sections)) {
        detail.sections.forEach(s => sections.push({heading:s.heading, body:s.body}));
      } else if (detail.heading && detail.body) {
        sections.push({heading:detail.heading, body:detail.body});
      }
    }
    if (profile) {
      profile.body.forEach((body, i) => sections.push({
        heading:{si:profile.headings[i][0],en:profile.headings[i][1],ta:profile.headings[i][2]},
        body:{si:body[0],en:body[1],ta:body[2]}
      }));
    }
    const actions = detail?.actions?.[lang] ? detail.actions : (profile ? {si:profile.actions[0],en:profile.actions[1],ta:profile.actions[2]} : undefined);
    return {...p, sections, ...(actions ? {actions} : {})};
  });
  const enrichedById = Object.fromEntries(enriched.map(p => [p.id,p]));
  const current = enrichedById[page.id] || page;
  document.documentElement.lang = lang === "si" ? "si-LK" : lang === "ta" ? "ta-LK" : "en";
  document.title = page.id === "home" ? v(byId.home.title) : `${v(current.title)} | ${v(byId.home.title)}`;

  function logo(){return '<img src="logo.svg" width="46" height="46" alt="Our Sri Lanka community emblem">';}
  function header(){
    return `<a class="skip" href="#main">${esc(t("skip"))}</a><div class="progress" id="progress"></div>
      <header class="header"><div class="header-inner">
        <a class="brand" href="index.html" aria-label="${esc(t("home"))}">${logo()}<span><strong>${esc(v(byId.home.title))}</strong><small>${esc(t("brandSub"))}</small></span></a>
        <nav class="nav" aria-label="Primary navigation"><a class="nav-link ${page.id==='home'?'active':''}" href="index.html">${esc(t("home"))}</a><a class="nav-link" href="index.html#topics">${esc(t("topics"))}</a></nav>
        <div class="tools"><label class="sr-only" for="language">${esc(t("language"))}</label><select class="lang" id="language" aria-label="${esc(t("language"))}"><option value="si" ${lang==='si'?'selected':''}>සිංහල</option><option value="en" ${lang==='en'?'selected':''}>English</option><option value="ta" ${lang==='ta'?'selected':''}>தமிழ்</option></select><button class="menu-btn" id="menuToggle" aria-expanded="false" aria-controls="mobileMenu"><span>${esc(t("menu"))}</span><span aria-hidden="true">☰</span></button></div>
      </div><nav class="mobile-menu" id="mobileMenu" aria-label="Page navigation"><a href="index.html">${esc(t("home"))}</a><a href="index.html#topics">${esc(t("topics"))}</a></nav></header>`;
  }
  function art(){
    return `<div class="hero-art" aria-hidden="true"><div class="community-art"><div class="art-ring"></div><svg class="community-svg" viewBox="0 0 360 300" fill="none"><path d="M85 222c13-31 43-48 75-48s62 17 75 48" stroke="#176A57" stroke-width="12" stroke-linecap="round"/><path d="M148 222c13-31 43-48 75-48s62 17 75 48" stroke="#D4A84D" stroke-width="12" stroke-linecap="round"/><circle cx="159" cy="115" r="30" fill="#176A57"/><circle cx="235" cy="115" r="30" fill="#D4A84D"/><circle cx="197" cy="62" r="24" fill="#7DAB85"/><path d="M155 218v-17m80 17v-17M197 91v-9" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M111 90c16-20 39-30 68-30m78 0c16 0 30 6 42 17" stroke="#176A57" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 8" opacity=".45"/><path d="M128 255h104" stroke="#D4A84D" stroke-width="7" stroke-linecap="round" opacity=".8"/><path d="M163 255l34-27 34 27" stroke="#176A57" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="art-chip one">✦ ${esc(t("people"))}</span><span class="art-chip two">♡ ${esc(t("society"))}</span><span class="art-chip three">＋ ${esc(t("education"))}</span></div></div>`;
  }
  function paragraphs(text){return String(text||'').split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean).map(x=>`<p>${esc(x)}</p>`).join('');}
  function card(p){
    const searchIndex = (v(p.title)+' '+v(p.desc)+' '+v(p.lead)+' '+(p.sections||[]).map(s=>v(s.heading)).join(' ')).toLowerCase();
    return `<a class="topic-card reveal" data-topic-card="${esc(categoryFor(p.id))}" data-search="${esc(searchIndex)}" href="${esc(href(p))}"><span class="card-icon">${esc(p.icon||'•')}</span><h3>${esc(v(p.title))}</h3><p>${esc(v(p.desc))}</p><span class="card-link">${esc(t("more"))} <span aria-hidden="true">↗</span></span></a>`;
  }
  function categoryButtons(){return ['all','people','education','society','health','future'].map((key,i)=>`<button class="filter-chip ${i===0?'active':''}" type="button" data-filter="${key}">${esc(t(key))}</button>`).join('');}
  function home(){
    const topicPages = enriched.filter(p=>p.id!=='home');
    const principleSections = page.sections.map((s)=>`<section class="content-section"><h2>${esc(v(s.heading))}</h2>${paragraphs(v(s.body))}</section>`).join('');
    const defaultHomeActions = {
      si:['ඔබට, ඔබේ පවුලට හෝ ප්‍රජාවට අදාළ මාතෘකාවක් තෝරා සම්පූර්ණයෙන් කියවන්න.','සෑම ලිපියකම අවසානයේ ඇති ප්‍රායෝගික ක්‍රියාමාර්ගවලින් අවම වශයෙන් එකක්වත් අදම අරඹන්න.','පවුලේ, පාසලේ, ගමේ හෝ සේවා ස්ථානයේ අය සමඟ කරුණු සාකච්ඡා කරන්න.','සෞඛ්‍ය, නීති, රැකියා හා ආපදා තොරතුරු නිල ආයතනවලින් තහවුරු කරගන්න.','සිංහල, දෙමළ හා ඉංග්‍රීසි භාෂා තුනෙන්ම දැනුම හුවමාරු කරගනිමින් අන් අයටද උදව් වන්න.'],
      en:['Choose a topic relevant to you, your family or your community and read it thoroughly.','Start at least one practical action from the checklist at the end of each guide today.','Discuss these ideas respectfully with family, teachers, neighbours or colleagues.','Verify health, legal, employment and emergency details directly through official institutions.','Share knowledge across Sinhala, Tamil and English so everyone benefits equally.'],
      ta:['உங்களுக்கும் உங்கள் குடும்பத்திற்கும் சமூகத்திற்கும் பொருத்தமான தலைப்பைத் தேர்ந்து முழுமையாக வாசியுங்கள்.','ஒவ்வொரு வழிகாட்டியின் இறுதியிலும் உள்ள நடைமுறைகளில் குறைந்தபட்சம் ஒன்றையாவது இன்றே தொடங்குங்கள்.','குடும்பம், பள்ளி, அயலவர் அல்லது சக ஊழியர்களுடன் கருத்துகளை மரியாதையுடன் விவாதியுங்கள்.','சுகாதாரம், சட்டம், வேலைவாய்ப்பு மற்றும் அவசர விவரங்களை அதிகாரப்பூர்வ நிறுவனங்களில் உறுதிப்படுத்துங்கள்.','சிங்களம், தமிழ், ஆங்கிலம் ஆகிய மூன்று மொழிகளிலும் அறிவைப் பகிர்ந்து அனைவருக்கும் உதவுங்கள்.']
    };
    const actions = (page.actions?.[lang] || defaultHomeActions[lang]).map(x=>`<li>${esc(x)}</li>`).join('');
    const sacrificeBlock = visuals ? `<section class="section soft">${`<div class="container">${visuals.renderSacrificeShowcase(lang, true)}</div>`}</section>` : '';
    const justiceCallout = byId['social-justice'] ? `<section class="section"><div class="container"><div class="callout justice-callout"><div><h2>${esc(v(byId['social-justice'].title))}</h2><p>${esc(v(byId['social-justice'].desc))}</p></div><a href="social-justice.html">${esc(t("read"))} ↗</a></div></div></section>` : '';
    return `<main id="main"><section class="hero"><div class="container hero-grid"><div class="hero-copy"><span class="eyebrow">${esc(t("heroEyebrow"))}</span><h1>${esc(v(page.title))}</h1><p class="hero-lead">${esc(v(page.lead))}</p><p class="hero-description">${esc(v(page.desc))}</p><div class="hero-actions"><a class="btn primary" href="#topics">${esc(t("topics"))} <span>↓</span></a><a class="btn secondary" href="future.html">${esc(v(byId.future.title))} <span>↗</span></a></div><div class="hero-stat"><strong>${topicPages.length}</strong><span>${esc(t("pageCount"))}</span><i></i><strong>3</strong><span>${esc(t("languages"))}</span></div></div>${art()}</div></section>
      ${sacrificeBlock}
      <section class="section directory-section" id="topics"><div class="container"><div class="section-head"><div><span class="eyebrow">${esc(t("directory"))}</span><h2>${esc(t("directory"))}</h2></div><p>${esc(t("directoryIntro"))}</p></div><div class="directory-tools"><label class="search-box"><span aria-hidden="true">⌕</span><input id="topicSearch" type="search" placeholder="${esc(t("search"))}" aria-label="${esc(t("search"))}"></label><div class="filter-row" role="group" aria-label="${esc(t("directory"))}">${categoryButtons()}</div></div><div class="grid topic-grid" id="topicGrid">${topicPages.map(card).join('')}</div><p class="empty-state" id="emptyState" hidden>${esc(t("noResults"))}</p></div></section>
      ${justiceCallout}
      <section class="section soft"><div class="container home-guidance"><div class="guidance-copy"><span class="eyebrow">${esc(t("actions"))}</span><h2>${esc(lang==='si'?'දැනුම ක්‍රියාවට හරවමු':lang==='ta'?'அறிவைச் செயலாக்குவோம்':'Turn knowledge into action')}</h2><p>${esc(v(page.lead))}</p></div><ul class="action-list">${actions}</ul></div></section>
      <section class="section"><div class="container home-principles"><div class="section-head"><div><span class="eyebrow">${esc(t("society"))}</span><h2>${esc(lang==='si'?'අපගේ මූලික අදහස සහ විෂය පරාසය':lang==='ta'?'எங்கள் அடிப்படை நோக்கமும் உள்ளடக்கப் பரப்பும்':'Our shared principles and scope')}</h2></div></div><div class="principle-grid">${principleSections}</div></div></section>
      <section class="section soft"><div class="container"><div class="callout"><div><h2>${esc(t("childHelp"))}</h2><p>${esc(t("childHelpText"))}</p></div><a href="https://childprotection.gov.lk/en/what-we-do/1929-call-centre-helpline" target="_blank" rel="noopener noreferrer">${esc(t("learnMore"))} ↗</a></div></div></section>
      </main>`;
  }
  function relatedCards(){
    const category=categoryFor(page.id);
    return enriched.filter(p=>p.id!==page.id && p.id!=='home' && p.id!=='sources' && categoryFor(p.id)===category).slice(0,3).map(card).join('');
  }
  function estimateMinutes(sections, lead){
    const totalChars = String(lead||'').length + sections.reduce((sum, s) => sum + String(v(s.heading)).length + String(v(s.body)).length, 0);
    return Math.max(3, Math.round(totalChars / 900));
  }
  function article(){
    const toc=current.sections.map((s,i)=>`<a href="#section-${i+1}">${String(i+1).padStart(2,'0')}. ${esc(v(s.heading))}</a>`).join('');
    const sections=current.sections.map((s,i)=>`<section class="content-section reveal" id="section-${i+1}"><span class="section-number">${String(i+1).padStart(2,'0')}</span><h2>${esc(v(s.heading))}</h2>${paragraphs(v(s.body))}</section>`).join('');
    const actions=(current.actions?.[lang] || current.actions?.en || []);
    const actionBox=actions.length?`<section class="action-panel reveal"><span class="eyebrow">${esc(t("actions"))}</span><h2>${esc(t("actions"))}</h2><ul class="action-list">${actions.map(a=>`<li>${esc(a)}</li>`).join('')}</ul></section>`:'';
    const sourcesBlock=page.id==='sources'?`<section class="content-section reveal"><h2>${esc(t("sources"))}</h2><div class="link-list">${DATA.links.map(item=>`<article class="link-item"><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(v(item.name))} ↗</a><p>${esc(v(item.note))}</p></article>`).join('')}</div></section>`:'';
    const childNotice=['children','early-years','school-values','school-safety','teen-life','parents'].includes(page.id)?`<div class="callout child-callout reveal"><div><h2>${esc(t("childHelp"))}</h2><p>${esc(t("childHelpText"))}</p></div><a href="https://childprotection.gov.lk/en/what-we-do/1929-call-centre-helpline" target="_blank" rel="noopener noreferrer">${esc(t("learnMore"))} ↗</a></div>`:'';
    const mentalNotice=['mental-health','relationships'].includes(page.id)?`<div class="callout child-callout reveal"><div><h2>${esc(t("mentalHelp"))}</h2><p>${esc(t("mentalHelpText"))}</p></div><a href="https://nimh.health.gov.lk/" target="_blank" rel="noopener noreferrer">${esc(t("learnMore"))} ↗</a></div>`:'';
    const emergencyNotice=['disaster-readiness','road-safety','security'].includes(page.id)?`<div class="callout child-callout reveal"><div><h2>${esc(t("emergencyHelp"))}</h2><p>${esc(t("emergencyHelpText"))}</p></div><a href="https://www.dmc.gov.lk/" target="_blank" rel="noopener noreferrer">${esc(t("learnMore"))} ↗</a></div>`:'';
    const sacrificeVisual=visuals && ['patriotism','youth','future'].includes(page.id)?`<div class="article-visual-block">${visuals.renderSacrificeShowcase(lang, false)}</div>`:'';
    const topicPhoto=visuals ? visuals.renderTopicPhotoBanner(page.id, lang) : '';
    const preventionVisual=visuals && ['social-justice','relationships','school-safety','teen-life','society'].includes(page.id)?`<div class="article-visual-block">${visuals.renderSocialPreventionVisuals(lang)}</div>`:'';
    const mins = estimateMinutes(current.sections, v(current.lead));
    return `<main id="main"><section class="page-hero"><div class="container"><a class="back-link" href="index.html#topics">← ${esc(t("back"))}</a><div class="eyebrow">${esc(v(current.title))} · ${esc(langNames[lang])}</div><h1>${esc(v(current.title))}</h1><p class="page-lead">${esc(v(current.desc))}</p><div class="reading-meta"><span>${current.sections.length} ${esc(t("sectionsUnit"))}</span><i></i><span>~${mins} ${esc(t("minRead"))}</span></div></div></section><div class="container article-shell"><div class="article-topbar"><a class="btn secondary" href="index.html#topics">← ${esc(t("back"))}</a><details class="contents-menu"><summary>${esc(t("contents"))} <span>☷</span></summary><nav class="toc">${toc}</nav></details></div><article class="article-main"><div class="article-intro reveal">${paragraphs(v(current.lead))}</div>${topicPhoto}${sacrificeVisual}${preventionVisual}${sections}${actionBox}${sourcesBlock}${childNotice}${mentalNotice}${emergencyNotice}<div class="note reveal">${esc(t("note"))}</div><div class="article-bottom"><a class="btn primary" href="index.html#topics">← ${esc(t("back"))}</a><a class="btn secondary" href="index.html">${esc(t("home"))}</a></div></article><section class="related-section"><div class="section-head"><div><span class="eyebrow">${esc(t("related"))}</span><h2>${esc(t("related"))}</h2></div></div><div class="grid">${relatedCards()}</div></section></div></main>`;
  }
  function footer(){
    return `<footer class="footer"><div class="container footer-grid"><div class="footer-about"><a class="brand footer-brand" href="index.html">${logo()}<span><strong>${esc(v(byId.home.title))}</strong><small>${esc(t("brandSub"))}</small></span></a><p>${esc(t("footerAbout"))}</p></div><div><h3>${esc(t("footerExplore"))}</h3><div class="footer-links"><a href="index.html">${esc(t("home"))}</a><a href="index.html#topics">${esc(t("topics"))}</a><a href="sources.html">${esc(t("sources"))}</a></div></div><div><h3>${esc(t("footerSources"))}</h3><div class="footer-links"><a href="https://moe.gov.lk/" target="_blank" rel="noopener noreferrer">${esc(t("moe"))} ↗</a><a href="https://www.health.gov.lk/" target="_blank" rel="noopener noreferrer">${esc(t("moh"))} ↗</a><a href="https://www.cbsl.gov.lk/" target="_blank" rel="noopener noreferrer">${esc(t("cbsl"))} ↗</a><a href="https://www.slbfe.lk/" target="_blank" rel="noopener noreferrer">${esc(t("slbfe"))} ↗</a><a href="https://www.dmc.gov.lk/" target="_blank" rel="noopener noreferrer">${esc(t("dmc"))} ↗</a></div></div></div><div class="container footer-bottom"><span>${esc(t("rights"))}</span><span>Designed by <strong>Chanuka Mindiw</strong> of <strong>Mindiw Digital</strong></span><span>© ${new Date().getFullYear()} Our Sri Lanka</span></div></footer>`;
  }
  const app=document.getElementById('app');
  if(!app)return;
  app.innerHTML=header()+(page.id==='home'?home():article())+footer()+`<button class="backtop" id="backTop" aria-label="${esc(lang==='si'?'ඉහළට යන්න':lang==='ta'?'மேலே செல்லவும்':'Back to top')}">↑</button>`;
  document.getElementById('language')?.addEventListener('change',e=>{try{localStorage.setItem('osl-language',e.target.value);}catch(_){} location.reload();});
  const menuBtn=document.getElementById('menuToggle'), mobileMenu=document.getElementById('mobileMenu');
  menuBtn?.addEventListener('click',()=>{const open=mobileMenu.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));});
  document.addEventListener('click',e=>{if(mobileMenu?.classList.contains('open')&&!e.target.closest('.header')){mobileMenu.classList.remove('open');menuBtn?.setAttribute('aria-expanded','false');}});
  const search=document.getElementById('topicSearch'), grid=document.getElementById('topicGrid'), empty=document.getElementById('emptyState');
  let activeFilter='all';
  function applyFilter(){if(!grid)return;const q=(search?.value||'').trim().toLocaleLowerCase();let count=0;grid.querySelectorAll('[data-topic-card]').forEach(card=>{const matchFilter=activeFilter==='all'||card.dataset.topicCard===activeFilter;const matchSearch=!q||card.dataset.search.includes(q);const show=matchFilter&&matchSearch;card.hidden=!show;if(show)count++;});if(empty)empty.hidden=count!==0;}
  search?.addEventListener('input',applyFilter);
  document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{activeFilter=btn.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b===btn));applyFilter();}));
  const back=document.getElementById('backTop'),progress=document.getElementById('progress');
  const onScroll=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;if(progress)progress.style.width=(max>0?window.scrollY/max*100:0)+'%';if(back)back.classList.toggle('visible',window.scrollY>500);};
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();back?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reducedMotion && 'IntersectionObserver'in window){
    document.documentElement.classList.add('anim-ready');
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in');observer.unobserve(entry.target);}}),{threshold:.06, rootMargin:'0px 0px -24px 0px'});
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));
  }
  if(!reducedMotion){
    document.addEventListener('pointerdown', e => {
      const target = e.target.closest('.btn, .topic-card, .filter-chip, .story-card, .nav-link, .contents-menu summary, .backtop, .callout a, .back-link');
      if (!target) return;
      target.classList.remove('is-clicked');
      void target.offsetWidth;
      target.classList.add('is-clicked');
      setTimeout(() => target.classList.remove('is-clicked'), 420);
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const size = Math.max(rect.width, rect.height) * 1.45;
      const ripple = document.createElement('span');
      ripple.className = 'click-ripple';
      ripple.style.width = size + 'px';
      ripple.style.height = size + 'px';
      ripple.style.left = ((e.clientX ? e.clientX - rect.left : rect.width / 2) - size / 2) + 'px';
      ripple.style.top = ((e.clientY ? e.clientY - rect.top : rect.height / 2) - size / 2) + 'px';
      target.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });
  }
})();
