/* ============================================================
   AMIIA — Application JS (v2, séparée et allégée)
   ============================================================ */

/* ---------- Données par défaut ---------- */
const DEFAULT_SITE_CONFIG = {
  orgSubFr: "Association Marocaine pour l'Innovation en Intelligence Artificielle",
  orgSubAr: "الجمعية المغربية للابتكار في الذكاء الاصطناعي",
  heroBadgeFr: "🇲🇦 Fondée le 18 Juillet 2026 • Rabat, Maroc",
  heroBadgeAr: "🇲🇦 تأسست في 18 يوليوز 2026 • الرباط، المغرب",
  heroTitleFr: "Démocratiser l'Intelligence Artificielle éthique et souveraine au Maroc",
  heroTitleAr: "نشر ثقافة الذكاء الاصطناعي الأخلاقي والسيادي بالمغرب",
  heroDescFr: "L'AMIIA fédère les « Amiianautes », chercheurs, auditeurs, entrepreneurs et jeunes talents autour de la formation pratique, de la gouvernance IA et de l'innovation territoriale.",
  heroDescAr: "تجمع AMIIA الباحثين والمدققين والمقاولين والشباب حول التكوين التطبيقي وحكامة الذكاء الاصطناعي والابتكار الترابي.",
  stat1Num: "18 Juil.", stat1Lbl: "2026 • CCIS Rabat",
  stat3Num: "+150", stat3Lbl: "Amiianautes mobilisés",
  contactEmail: "contact@amiia.ma • www.amiia.ma",
  cityFooter: "© 2026 AMIIA — Rabat, Royaume du Maroc. Tous droits réservés.",
  pillars: [
    { tagFr: "Pilier 01", tagAr: "الركيزة 01", titleFr: "Acculturation & Inclusion", titleAr: "التحسيس والإدماج",
      descFr: "Rendre l'IA accessible aux élèves, étudiants, associations et citoyens à travers tout le Royaume, en français et en arabe.",
      descAr: "تقريب الذكاء الاصطناعي للتلاميذ والطلبة والجمعيات والمواطنين بمختلف جهات المملكة." },
    { tagFr: "Pilier 02", tagAr: "الركيزة 02", titleFr: "Audit, Conformité & Éthique", titleAr: "التدقيق والمطابقة والأخلاقيات",
      descFr: "Accompagner les organisations dans la maîtrise des risques algorithmiques, la protection des données et le contrôle interne assisté par IA.",
      descAr: "مواكبة المؤسسات في التحكم في المخاطر الخوارزمية وحماية المعطيات والرقابة الداخلية." },
    { tagFr: "Pilier 03", tagAr: "الركيزة 03", titleFr: "Synergies & Partenariats", titleAr: "الشراكات والتشبيك",
      descFr: "Connecter universités, incubateurs, PME et institutions publiques lors de forums nationaux et internationaux.",
      descAr: "ربط الجامعات والحاضنات والمقاولات والمؤسسات العمومية خلال الملتقيات الوطنية والدولية." }
  ]
};

const DEFAULT_PROGRAMS = [
  { id: "prog-nov-1", month: "nov", tagFr: "Novembre 2026 • Jeunesse", tagAr: "نونبر 2026 • الشباب", titleFr: "AI Corner School & Cube Generation", titleAr: "ركن الذكاء الاصطناعي المدرسي وجيل المكعب", descFr: "Ateliers d'initiation à l'intelligence artificielle dans les établissements scolaires et clubs partenaires.", descAr: "ورشات التعريف بالذكاء الاصطناعي في المؤسسات التعليمية والأندية الشريكة.", pointsFr: ["Ateliers pratiques en milieu scolaire", "Partenariat Clubsscolaires.com", "Usages responsables"], pointsAr: ["ورشات تطبيقية", "شراكة الأندية المدرسية", "الاستعمال المسؤول"] },
  { id: "prog-nov-2", month: "nov", tagFr: "Novembre 2026 • Académie", tagAr: "نونبر 2026 • الأكاديمية", titleFr: "Académie & Ateliers Amiianautes", titleAr: "أكاديمية وورشات أميانوت", descFr: "Cycle de masterclasses pratiques sur le Prompt Engineering et l'IA générative.", descAr: "دورات تطبيقية حول هندسة الأوامر والذكاء الاصطناعي التوليدي.", pointsFr: ["Sessions à Rabat et en ligne", "Cas d'usage concrets", "Certificats AMIIA"], pointsAr: ["حصص بالرباط وعن بعد", "حالات تطبيقية", "شهادات الجمعية"] },
  { id: "prog-nov-3", month: "nov", tagFr: "Novembre 2026 • Gouvernance", tagAr: "نونبر 2026 • الحكامة", titleFr: "Audit, Gouvernance & Éthique IA", titleAr: "تدقيق وحكامة وأخلاقيات الذكاء الاصطناعي", descFr: "Référentiels d'audit des systèmes d'IA et maîtrise des risques algorithmiques.", descAr: "معايير تدقيق أنظمة الذكاء الاصطناعي والتحكم في المخاطر.", pointsFr: ["Cartographie des risques IA", "Outils d'audit par données", "Conformité & protection"], pointsAr: ["خريطة المخاطر", "أدوات التدقيق", "المطابقة وحماية المعطيات"] },
  { id: "prog-dec-4", month: "dec", tagFr: "Décembre 2026 • Entreprises", tagAr: "دجنبر 2026 • المقاولات", titleFr: "Transformation IA pour PME & Industries", titleAr: "التحول الرقمي والذكاء الاصطناعي للمقاولات", descFr: "Diagnostic de maturité IA et accompagnement opérationnel des PME marocaines.", descAr: "تشخيص نضج الذكاء الاصطناعي ومواكبة المقاولات المغربية.", pointsFr: ["Diagnostic flash de maturité IA", "Automatisation métiers", "Accompagnement sur mesure"], pointsAr: ["تشخيص سريع", "أتمتة العمليات", "مواكبة مخصصة"] },
  { id: "prog-dec-5", month: "dec", tagFr: "Décembre 2026 • FinTech & KYC", tagAr: "دجنبر 2026 • المالية والامتثال", titleFr: "Laboratoire FinTech, KYC & RegTech", titleAr: "مختبر التكنولوجيا المالية والامتثال", descFr: "Solutions d'identification client (KYC) assistées par IA et Open Banking.", descAr: "حلول التعرف على الزبناء بالذكاء الاصطناعي والخدمات البنكية المفتوحة.", pointsFr: ["Conformité KYC assistée par IA", "Veille réglementaire", "Rencontres finance & tech"], pointsAr: ["مطابقة KYC", "يقظة تنظيمية", "لقاءات المالية والتكنولوجيا"] },
  { id: "prog-dec-6", month: "dec", tagFr: "Décembre 2026 • Pavillon National", tagAr: "دجنبر 2026 • الإشعاع الوطني", titleFr: "Caravane Nationale & Écosystème IA", titleAr: "القافلة الوطنية ومنظومة الذكاء الاصطناعي", descFr: "Pavillons associatifs à Casablanca (DIGITAL NOW & Foire AMDIE).", descAr: "أجنحة الجمعية بالدار البيضاء لإبراز المشاريع المغربية.", pointsFr: ["Pavillons à Casablanca", "Synergies universités-entreprises", "Visibilité des startups"], pointsAr: ["أجنحة الدار البيضاء", "تكامل الجامعات والمقاولات", "دعم الشركات الناشئة"] }
];

const DEFAULT_EVENTS = [
  { id: "ev-nov-1", month: "nov", dateFr: "2 Novembre 2026", dateAr: "2 نونبر 2026", location: "UM6P — Benguerir", titleFr: "Participation à AI-MEDX 2026", titleAr: "المشاركة في مؤتمر AI-MEDX 2026", descFr: "Applications de l'IA dans la santé et la recherche scientifique.", descAr: "تطبيقات الذكاء الاصطناعي في الصحة والبحث العلمي." },
  { id: "ev-nov-2", month: "nov", dateFr: "11 Novembre 2026", dateAr: "11 نونبر 2026", location: "Tour Mohammed VI — Rabat", titleFr: "BIM DAY Rabat", titleAr: "يوم BIM DAY بالرباط", descFr: "Convergence entre jumeaux numériques et construction intelligente.", descAr: "التكامل بين التوائم الرقمية والبناء الذكي." },
  { id: "ev-nov-3", month: "nov", dateFr: "19 Novembre 2026", dateAr: "19 نونبر 2026", location: "IFMEREE", titleFr: "Partenariat Stratégique IFMEREE", titleAr: "شراكة استراتيجية مع IFMEREE", descFr: "Synergies énergies renouvelables et intelligence artificielle.", descAr: "التكامل بين الطاقات المتجددة والذكاء الاصطناعي." },
  { id: "ev-nov-4", month: "nov", dateFr: "23 Novembre 2026", dateAr: "23 نونبر 2026", location: "CCIS — Rabat", titleFr: "Rencontre AMIIA & Clubsscolaires.com", titleAr: "لقاء AMIIA والأندية المدرسية بالرباط", descFr: "Atelier de sensibilisation à l'IA à la Chambre de Commerce de Rabat.", descAr: "ورشة تحسيسية بغرفة التجارة والصناعة بالرباط." },
  { id: "ev-dec-5", month: "dec", dateFr: "5–7 Décembre 2026", dateAr: "5-7 دجنبر 2026", location: "Casablanca", titleFr: "Hygie Clean Expo 2026", titleAr: "معرض Hygie Clean Expo 2026", descFr: "Optimisation logistique et maintenance prédictive par IA.", descAr: "تحسين اللوجستيك والصيانة التنبؤية بالذكاء الاصطناعي." },
  { id: "ev-dec-6", month: "dec", dateFr: "16–18 Décembre 2026", dateAr: "16-18 دجنبر 2026", location: "Casablanca", titleFr: "Salon DIGITAL NOW 2026", titleAr: "معرض DIGITAL NOW 2026", descFr: "Stand et panels AMIIA sur la transformation digitale et la gouvernance IA.", descAr: "رواق وندوات الجمعية حول التحول الرقمي وحكامة الذكاء الاصطناعي." },
  { id: "ev-dec-7", month: "dec", dateFr: "25–28 Décembre 2026", dateAr: "25-28 دجنبر 2026", location: "Foire de Casablanca — AMDIE", titleFr: "Foire Internationale de Casablanca (AMDIE)", titleAr: "معرض الدار البيضاء الدولي (AMDIE)", descFr: "Démonstrations en direct des projets portés par les membres de l'AMIIA.", descAr: "عروض حية للمشاريع المبتكرة لأعضاء الجمعية." }
];

const DEFAULT_MEMBERS = [
  { id: "DOS-2026-101", matricule: "AMIIA-2026-0001", name: "Salma El Idrissi", college: "Membre Actif / Expert IA", city: "Rabat", phone: "+212 6 61 12 34 56", email: "salma.elidrissi@exemple.ma", motivation: "Gouvernance et audit des systèmes IA", status: "approved" },
  { id: "DOS-2026-102", matricule: "", name: "Mehdi Tazi", college: "Entrepreneur / PME", city: "Meknès", phone: "+212 6 62 98 76 54", email: "mehdi.tazi@exemple.ma", motivation: "Automatisation IA pour PME industrielle", status: "pending" }
];

/* ---------- Traductions ---------- */
const I18N = {
  fr: {
    navAbout: "À propos", navPrograms: "Programmes", navEvents: "Événements 2026", navJoin: "Adhésion",
    heroCtaJoin: "Demander mon adhésion", heroCtaProg: "Découvrir nos programmes",
    aboutTitle: "Mission & Gouvernance",
    progTitle: "Programmes & Initiatives",
    progDesc: "Filtrez par mois pour afficher uniquement les programmes concernés.",
    evTitle: "Agenda 2026",
    evDesc: "Suivez la participation de l'AMIIA aux grands rendez-vous du Maroc.",
    fltAll: "Tous (2026)", fltNov: "Novembre 2026", fltDec: "Décembre 2026",
    joinBadge: "Rejoindre la communauté", joinTitle: "Formulaire d'Adhésion",
    joinDesc: "Soumettez votre demande. Après validation par le bureau, votre badge officiel sera édité dans l'espace admin.",
    lblName: "Nom et Prénom *", lblCollege: "Collège *", lblCity: "Ville *", lblPhone: "Téléphone *",
    lblEmail: "Email *", lblMotiv: "Domaine d'intérêt", btnSubmitJoin: "Envoyer ma demande"
  },
  ar: {
    navAbout: "من نحن", navPrograms: "البرامج", navEvents: "أنشطة 2026", navJoin: "الانخراط",
    heroCtaJoin: "طلب الانخراط", heroCtaProg: "اكتشف برامجنا",
    aboutTitle: "رسالة وحكامة الجمعية",
    progTitle: "برامجنا ومبادراتنا",
    progDesc: "اختر الشهر لعرض البرامج الخاصة به فقط.",
    evTitle: "أجندة 2026",
    evDesc: "تابعوا مشاركة الجمعية في أبرز التظاهرات بالمغرب.",
    fltAll: "الكل (2026)", fltNov: "نونبر 2026", fltDec: "دجنبر 2026",
    joinBadge: "انضم إلى المجتمع", joinTitle: "استمارة الانخراط",
    joinDesc: "أرسل طلب انخراطك. بعد المصادقة، يتم إصدار بطاقتك الرسمية من طرف الإدارة.",
    lblName: "الاسم الكامل *", lblCollege: "الفئة *", lblCity: "المدينة *", lblPhone: "الهاتف *",
    lblEmail: "البريد الإلكتروني *", lblMotiv: "مجال الاهتمام", btnSubmitJoin: "إرسال الطلب"
  }
};

/* ---------- État ---------- */
let currentLang = "fr";
let currentMonthFilter = "all";
let isAdminUnlocked = false;
let activeBadgeMember = null;

/* ---------- Utils ---------- */
const $ = (id) => document.getElementById(id);

function normalizeMonth(val) {
  const s = String(val || "").trim().toLowerCase();
  return (s === "dec" || s.indexOf("déc") === 0 || s === "12") ? "dec" : "nov";
}

function loadData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
  } catch { return JSON.parse(JSON.stringify(fallback)); }
}

function saveAll() {
  try {
    localStorage.setItem("amiia_v2_cfg", JSON.stringify(siteConfig));
    localStorage.setItem("amiia_v2_prog", JSON.stringify(programs));
    localStorage.setItem("amiia_v2_ev", JSON.stringify(events));
    localStorage.setItem("amiia_v2_mem", JSON.stringify(members));
  } catch (e) { showToast("Erreur de sauvegarde locale", "error"); }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}

function showToast(msg, type = "success") {
  const zone = $("toastZone");
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = msg;
  zone.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity 0.3s"; setTimeout(() => el.remove(), 300); }, 3500);
}

/* ---------- État persistant ---------- */
let siteConfig = loadData("amiia_v2_cfg", DEFAULT_SITE_CONFIG);
let programs = loadData("amiia_v2_prog", DEFAULT_PROGRAMS).map(p => ({ ...p, month: normalizeMonth(p.month) }));
let events = loadData("amiia_v2_ev", DEFAULT_EVENTS).map(e => ({ ...e, month: normalizeMonth(e.month) }));
let members = loadData("amiia_v2_mem", DEFAULT_MEMBERS);
// PIN "hashé" en base64 (dissuasif, pas cryptographique)
let adminPin = localStorage.getItem("amiia_v2_pin") || btoa("2026");

function checkPin(input) { return btoa(input) === adminPin; }

/* ---------- Rendu public ---------- */
function renderPublicSite() {
  const isAr = currentLang === "ar";
  $("uiOrgSub").textContent = isAr ? siteConfig.orgSubAr : siteConfig.orgSubFr;
  $("uiHeroBadge").textContent = isAr ? siteConfig.heroBadgeAr : siteConfig.heroBadgeFr;
  $("uiHeroTitle").textContent = isAr ? siteConfig.heroTitleAr : siteConfig.heroTitleFr;
  $("uiHeroDesc").textContent = isAr ? siteConfig.heroDescAr : siteConfig.heroDescFr;
  $("uiStat1Num").textContent = siteConfig.stat1Num;
  $("uiStat1Lbl").textContent = siteConfig.stat1Lbl;
  $("uiStat2Num").textContent = programs.length;
  $("uiStat2Lbl").textContent = isAr ? "برامج مهيكلة" : "Programmes structurants";
  $("uiStat3Num").textContent = siteConfig.stat3Num;
  $("uiStat3Lbl").textContent = siteConfig.stat3Lbl;
  $("uiStat4Lbl").textContent = isAr ? "أخلاقيات وتدقيق وحكامة" : "Éthique, Audit & Gouvernance";
  $("uiFooterCity").textContent = siteConfig.cityFooter;
  $("uiFooterEmail").textContent = siteConfig.contactEmail;

  const styles = [
    "background:var(--ma-green-light);color:var(--ma-green);",
    "background:var(--ma-red-light);color:var(--ma-red);",
    "background:var(--accent-light);color:#0284C7;"
  ];
  $("publicPillarsGrid").innerHTML = siteConfig.pillars.map((pil, i) => `
    <article class="card">
      <div>
        <span class="badge" style="${styles[i % 3]}margin-bottom:0.75rem;">${escapeHtml(isAr ? pil.tagAr : pil.tagFr)}</span>
        <h3>${escapeHtml(isAr ? pil.titleAr : pil.titleFr)}</h3>
        <p>${escapeHtml(isAr ? pil.descAr : pil.descFr)}</p>
      </div>
    </article>
  `).join("");

  renderPublicPrograms();
  renderPublicEvents();
}

function getPeriodLabel(month) {
  const m = normalizeMonth(month);
  if (currentLang === "ar") return m === "dec" ? "دجنبر 2026" : "نونبر 2026";
  return m === "dec" ? "Décembre 2026" : "Novembre 2026";
}

function setGlobalMonthFilter(month) {
  currentMonthFilter = month;
  document.querySelectorAll(".period-filter-bar .filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-month") === month);
  });
  renderPublicPrograms();
  renderPublicEvents();
}

function renderPublicPrograms() {
  const grid = $("publicProgramsGrid");
  const banner = $("progStatusBanner");
  const filtered = currentMonthFilter === "all" ? programs : programs.filter(p => normalizeMonth(p.month) === currentMonthFilter);

  banner.textContent = currentLang === "ar"
    ? `📌 ${currentMonthFilter === "all" ? "جميع الأشهر" : getPeriodLabel(currentMonthFilter)} — ${filtered.length} برامج`
    : `📌 ${currentMonthFilter === "all" ? "Tous les mois" : getPeriodLabel(currentMonthFilter)} — ${filtered.length} programme${filtered.length > 1 ? "s" : ""}`;

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state">${currentLang === "ar" ? "لا توجد برامج لهذه الفترة." : "Aucun programme pour cette période."}</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const isDec = normalizeMonth(p.month) === "dec";
    const badgeStyle = isDec ? "background:var(--ma-red-light);color:var(--ma-red);" : "background:var(--ma-green-light);color:var(--ma-green);";
    const pts = (currentLang === "ar" ? p.pointsAr : p.pointsFr) || [];
    return `
      <article class="card">
        <div>
          <div class="badge-row">
            <span class="badge" style="${badgeStyle}">${escapeHtml(currentLang === "ar" ? p.tagAr : p.tagFr)}</span>
            <span class="period-tag">🗓 ${getPeriodLabel(p.month)}</span>
          </div>
          <h3>${escapeHtml(currentLang === "ar" ? p.titleAr : p.titleFr)}</h3>
          <p>${escapeHtml(currentLang === "ar" ? p.descAr : p.descFr)}</p>
        </div>
        <ul class="bullet-list">${pts.map(pt => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>
      </article>
    `;
  }).join("");
}

function renderPublicEvents() {
  const grid = $("publicEventsGrid");
  const filtered = currentMonthFilter === "all" ? events : events.filter(e => normalizeMonth(e.month) === currentMonthFilter);

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state">${currentLang === "ar" ? "لا توجد أنشطة لهذه الفترة." : "Aucun événement pour cette période."}</div>`;
    return;
  }

  grid.innerHTML = filtered.map(ev => {
    const isDec = normalizeMonth(ev.month) === "dec";
    const tagStyle = isDec ? "background:var(--ma-red-light);color:var(--ma-red);" : "background:var(--ma-green-light);color:var(--ma-green);";
    return `
      <article class="card">
        <div>
          <div class="badge-row">
            <span class="badge" style="${tagStyle}">${getPeriodLabel(ev.month)}</span>
            <span style="font-size:0.8rem;color:var(--text-muted);font-weight:600;">📍 ${escapeHtml(ev.location)}</span>
          </div>
          <div class="event-meta"><span>📅 ${escapeHtml(currentLang === "ar" ? ev.dateAr : ev.dateFr)}</span></div>
          <h3>${escapeHtml(currentLang === "ar" ? ev.titleAr : ev.titleFr)}</h3>
          <p>${escapeHtml(currentLang === "ar" ? ev.descAr : ev.descFr)}</p>
        </div>
      </article>
    `;
  }).join("");
}

function toggleLanguage() {
  currentLang = currentLang === "fr" ? "ar" : "fr";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  $("langToggleBtn").textContent = currentLang === "fr" ? "العربية" : "Français";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (I18N[currentLang][key]) el.textContent = I18N[currentLang][key];
  });
  renderPublicSite();
}

/* ---------- Inscription ---------- */
function handleMemberSignup(e) {
  e.preventDefault();
  const form = e.target;
  if (!form.checkValidity()) { showToast("Veuillez remplir tous les champs obligatoires.", "error"); return; }

  const dossierId = "DOS-2026-" + Math.floor(100 + Math.random() * 900);
  members.unshift({
    id: dossierId, matricule: "",
    name: $("mName").value.trim(),
    college: $("mCollege").value,
    city: $("mCity").value.trim(),
    phone: $("mPhone").value.trim(),
    email: $("mEmail").value.trim(),
    motivation: $("mMotivation").value.trim(),
    status: "pending"
  });
  saveAll();

  const conf = $("signupConfirmation");
  conf.style.display = "block";
  conf.innerHTML = currentLang === "ar"
    ? `✅ <strong>تم تسجيل طلبك!</strong> المرجع : <strong>${dossierId}</strong>. في انتظار المصادقة.`
    : `✅ <strong>Demande enregistrée !</strong> Référence : <strong>${dossierId}</strong>.<br>Statut : en attente de validation dans l'espace admin.`;
  form.reset();
  showToast("Demande envoyée avec succès.");
}

/* ---------- Admin : navigation ---------- */
function openAdminCmd() {
  const adminVisible = $("adminView").style.display === "block";
  if (adminVisible) return switchView("public");
  if (isAdminUnlocked) return switchView("admin");
  $("pinError").hidden = true;
  $("pinInput").value = "";
  $("pinModal").classList.add("open");
  setTimeout(() => $("pinInput").focus(), 50);
}

function verifyPin() {
  if (checkPin($("pinInput").value.trim())) {
    isAdminUnlocked = true;
    $("pinModal").classList.remove("open");
    switchView("admin");
  } else {
    $("pinError").hidden = false;
  }
}

function switchView(mode) {
  const pub = $("publicView"), adm = $("adminView"), nav = $("publicNavLinks"), btn = $("adminCmdBtn");
  if (mode === "admin" && isAdminUnlocked) {
    pub.style.display = "none"; adm.style.display = "block"; nav.style.display = "none";
    btn.textContent = "👁 Site public";
    renderAdminWorkspace();
  } else {
    adm.style.display = "none"; pub.style.display = "block"; nav.style.display = "flex";
    btn.textContent = isAdminUnlocked ? "⚙️ Admin" : "🔒 Admin";
    renderPublicSite();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ---------- Admin : rendu ---------- */
function renderAdminWorkspace() {
  $("pendingCountBadge").textContent = members.filter(m => m.status === "pending").length;
  $("progCountBadge").textContent = programs.length;
  $("evCountBadge").textContent = events.length;

  $("cfgOrgSubFr").value = siteConfig.orgSubFr;
  $("cfgOrgSubAr").value = siteConfig.orgSubAr;
  $("cfgHeroBadgeFr").value = siteConfig.heroBadgeFr;
  $("cfgHeroBadgeAr").value = siteConfig.heroBadgeAr;
  $("cfgHeroTitleFr").value = siteConfig.heroTitleFr;
  $("cfgHeroTitleAr").value = siteConfig.heroTitleAr;
  $("cfgHeroDescFr").value = siteConfig.heroDescFr;
  $("cfgHeroDescAr").value = siteConfig.heroDescAr;
  $("cfgStat1Num").value = siteConfig.stat1Num;
  $("cfgStat1Lbl").value = siteConfig.stat1Lbl;
  $("cfgStat3Num").value = siteConfig.stat3Num;
  $("cfgStat3Lbl").value = siteConfig.stat3Lbl;
  $("cfgContactEmail").value = siteConfig.contactEmail;
  $("cfgCityFooter").value = siteConfig.cityFooter;

  $("adminPillarsInputs").innerHTML = siteConfig.pillars.map((pil, i) => `
    <div class="card" style="background:var(--bg-soft);">
      <strong style="margin-bottom:0.5rem;">Pilier ${i + 1}</strong>
      <div class="form-group" style="margin-bottom:0.5rem;"><label>Titre (FR)</label><input type="text" id="pilTitleFr_${i}" value="${escapeHtml(pil.titleFr)}" /></div>
      <div class="form-group" style="margin-bottom:0.5rem;"><label>Titre (AR)</label><input type="text" id="pilTitleAr_${i}" value="${escapeHtml(pil.titleAr)}" dir="rtl" /></div>
      <div class="form-group" style="margin-bottom:0.5rem;"><label>Description (FR)</label><textarea id="pilDescFr_${i}" rows="2">${escapeHtml(pil.descFr)}</textarea></div>
      <div class="form-group"><label>Description (AR)</label><textarea id="pilDescAr_${i}" rows="2" dir="rtl">${escapeHtml(pil.descAr)}</textarea></div>
    </div>
  `).join("");

  renderAdminMembers();
  renderAdminPrograms();
  renderAdminEvents();
}

function saveSiteConfig(e) {
  e.preventDefault();
  siteConfig.orgSubFr = $("cfgOrgSubFr").value.trim();
  siteConfig.orgSubAr = $("cfgOrgSubAr").value.trim();
  siteConfig.heroBadgeFr = $("cfgHeroBadgeFr").value.trim();
  siteConfig.heroBadgeAr = $("cfgHeroBadgeAr").value.trim();
  siteConfig.heroTitleFr = $("cfgHeroTitleFr").value.trim();
  siteConfig.heroTitleAr = $("cfgHeroTitleAr").value.trim();
  siteConfig.heroDescFr = $("cfgHeroDescFr").value.trim();
  siteConfig.heroDescAr = $("cfgHeroDescAr").value.trim();
  siteConfig.stat1Num = $("cfgStat1Num").value.trim();
  siteConfig.stat1Lbl = $("cfgStat1Lbl").value.trim();
  siteConfig.stat3Num = $("cfgStat3Num").value.trim();
  siteConfig.stat3Lbl = $("cfgStat3Lbl").value.trim();
  siteConfig.contactEmail = $("cfgContactEmail").value.trim();
  siteConfig.cityFooter = $("cfgCityFooter").value.trim();
  siteConfig.pillars = siteConfig.pillars.map((pil, i) => ({
    ...pil,
    titleFr: $(`pilTitleFr_${i}`).value.trim(),
    titleAr: $(`pilTitleAr_${i}`).value.trim(),
    descFr: $(`pilDescFr_${i}`).value.trim(),
    descAr: $(`pilDescAr_${i}`).value.trim()
  }));
  saveAll();
  showToast("Composants mis à jour !");
}

/* ---------- Admin : membres ---------- */
function renderAdminMembers() {
  const tbody = $("adminMembersTable");
  tbody.innerHTML = members.map((m, idx) => {
    const statusHtml = m.status === "approved"
      ? `<span class="status-pill status-approved">Validé (${escapeHtml(m.matricule)})</span>`
      : m.status === "rejected"
      ? `<span class="status-pill status-rejected">Refusé</span>`
      : `<span class="status-pill status-pending">En attente</span>`;

    const actionBtn = m.status === "approved"
      ? `<button type="button" class="btn btn-green btn-sm" data-action="badge" data-idx="${idx}">🪪 Badge</button>`
      : `<button type="button" class="btn btn-dark btn-sm" data-action="approve" data-idx="${idx}">✓ Valider</button>`;

    return `
      <tr>
        <td><strong>${escapeHtml(m.id)}</strong></td>
        <td><strong>${escapeHtml(m.name)}</strong><br><small class="text-muted-sm">${escapeHtml(m.motivation || "")}</small></td>
        <td>${escapeHtml(m.college)}<br><small>📍 ${escapeHtml(m.city)}</small></td>
        <td>${escapeHtml(m.phone)}<br><small>${escapeHtml(m.email)}</small></td>
        <td>${statusHtml}</td>
        <td><div class="row-actions">
          ${actionBtn}
          ${m.status === "pending" ? `<button type="button" class="btn btn-outline btn-sm" data-action="reject" data-idx="${idx}" aria-label="Refuser">✕</button>` : ""}
          <button type="button" class="btn btn-outline btn-sm" data-action="delete" data-idx="${idx}" aria-label="Supprimer">🗑</button>
        </div></td>
      </tr>
    `;
  }).join("");
}

/* Délégation d'événements pour la table membres */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const idx = Number(btn.dataset.idx);
  const action = btn.dataset.action;
  if (action === "approve") approveMember(idx);
  if (action === "reject") rejectMember(idx);
  if (action === "delete") deleteMember(idx);
  if (action === "badge") openBadgeModal(idx);
});

function approveMember(idx) {
  const count = members.filter(m => m.status === "approved").length + 1;
  members[idx].status = "approved";
  members[idx].matricule = "AMIIA-2026-" + String(count).padStart(4, "0");
  saveAll();
  renderAdminWorkspace();
  openBadgeModal(idx);
}

function rejectMember(idx) {
  members[idx].status = "rejected";
  saveAll();
  renderAdminWorkspace();
}

function deleteMember(idx) {
  if (!confirm("Supprimer ce dossier adhérent ?")) return;
  members.splice(idx, 1);
  saveAll();
  renderAdminWorkspace();
}

function openBadgeModal(idx) {
  const m = members[idx];
  if (!m || m.status !== "approved") return;
  activeBadgeMember = m;
  $("bPreviewName").textContent = m.name;
  $("bPreviewCollege").textContent = m.college;
  $("bPreviewCity").textContent = "📍 " + m.city + " • " + m.email;
  $("bPreviewMatricule").textContent = m.matricule;
  $("badgeModal").classList.add("open");
}

function downloadBadgePNG() {
  if (!activeBadgeMember) return;
  const canvas = $("badgeCanvas");
  const ctx = canvas.getContext("2d");
  const W = 1000, H = 600;
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#FFFFFF"; ctx.fillRect(12, 12, W - 24, H - 24);
  ctx.strokeStyle = "rgba(0,98,51,0.065)"; ctx.lineWidth = 1.2;
  for (let gx = 0; gx < W; gx += 100) for (let gy = 0; gy < H; gy += 100) ctx.strokeRect(gx + 26, gy + 26, 48, 48);
  ctx.strokeStyle = "#006233"; ctx.lineWidth = 6; ctx.strokeRect(12, 12, W - 24, H - 24);
  ctx.fillStyle = "#006233"; ctx.fillRect(15, 15, 620, 22);
  ctx.fillStyle = "#C1272D"; ctx.fillRect(635, 15, 350, 22);
  ctx.font = "900 56px Arial Black, sans-serif"; ctx.fillStyle = "#006233"; ctx.fillText("AMI", 56, 125);
  const amiW = ctx.measureText("AMI").width;
  ctx.fillStyle = "#C1272D"; ctx.fillText("IA", 58 + amiW, 125);
  ctx.font = "700 17px Segoe UI, sans-serif"; ctx.fillStyle = "#334155";
  ctx.fillText("Association Marocaine pour l'Innovation en Intelligence Artificielle", 56, 160);
  ctx.font = "800 38px Segoe UI, sans-serif"; ctx.fillStyle = "#0F172A";
  ctx.fillText(activeBadgeMember.name, 56, 265);
  ctx.font = "700 22px Segoe UI, sans-serif"; ctx.fillStyle = "#C1272D";
  ctx.fillText(activeBadgeMember.college, 56, 308);
  ctx.font = "600 19px Segoe UI, sans-serif"; ctx.fillStyle = "#334155";
  ctx.fillText("Ville : " + activeBadgeMember.city + "  |  Email : " + activeBadgeMember.email, 56, 355);
  ctx.fillStyle = "#006233"; ctx.fillRect(56, 470, 290, 48);
  ctx.font = "800 22px monospace"; ctx.fillStyle = "#FFFFFF";
  ctx.fillText(activeBadgeMember.matricule, 76, 502);
  ctx.font = "600 17px Segoe UI, sans-serif"; ctx.fillStyle = "#475569";
  ctx.fillText("Membre Validé AMIIA 2026 • www.amiia.ma", 560, 502);

  const link = document.createElement("a");
  link.download = `Badge-${activeBadgeMember.matricule}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

/* ---------- Admin : programmes ---------- */
function renderAdminPrograms() {
  $("adminProgramsList").innerHTML = programs.map((p, idx) => `
    <article class="card">
      <div>
        <small style="font-weight:700;color:var(--ma-green);">${normalizeMonth(p.month) === "dec" ? "Décembre 2026" : "Novembre 2026"} • ${escapeHtml(p.tagFr)}</small>
        <h3 style="margin:0.4rem 0;">${escapeHtml(p.titleFr)}</h3>
        <p>${escapeHtml(p.descFr)}</p>
      </div>
      <div class="row-actions">
        <button type="button" class="btn btn-dark btn-sm" data-prog-action="edit" data-idx="${idx}">✎ Modifier</button>
        <button type="button" class="btn btn-outline btn-sm" data-prog-action="delete" data-idx="${idx}">🗑</button>
      </div>
    </article>
  `).join("");
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-prog-action]");
  if (!btn) return;
  const idx = Number(btn.dataset.idx);
  if (btn.dataset.progAction === "edit") editProgram(idx);
  if (btn.dataset.progAction === "delete") deleteProgram(idx);
});

function editProgram(idx) {
  const p = programs[idx];
  $("progId").value = p.id;
  $("progTagFr").value = p.tagFr;
  $("progTagAr").value = p.tagAr;
  $("progTitleFr").value = p.titleFr;
  $("progTitleAr").value = p.titleAr;
  $("progMonth").value = normalizeMonth(p.month);
  $("progDescFr").value = p.descFr;
  $("progDescAr").value = p.descAr;
  $("progPointsFr").value = (p.pointsFr || []).join(", ");
  $("progPointsAr").value = (p.pointsAr || []).join(", ");
  $("adminProgramForm").scrollIntoView({ behavior: "smooth" });
}

function deleteProgram(idx) {
  if (!confirm("Supprimer ce programme ?")) return;
  programs.splice(idx, 1);
  saveAll();
  renderAdminWorkspace();
}

function saveProgram(e) {
  e.preventDefault();
  const id = $("progId").value;
  const obj = {
    id: id || "prog-" + Date.now(),
    month: normalizeMonth($("progMonth").value),
    tagFr: $("progTagFr").value.trim(),
    tagAr: $("progTagAr").value.trim(),
    titleFr: $("progTitleFr").value.trim(),
    titleAr: $("progTitleAr").value.trim(),
    descFr: $("progDescFr").value.trim(),
    descAr: $("progDescAr").value.trim(),
    pointsFr: $("progPointsFr").value.split(",").map(s => s.trim()).filter(Boolean),
    pointsAr: $("progPointsAr").value.split(",").map(s => s.trim()).filter(Boolean)
  };
  if (id) {
    const i = programs.findIndex(p => p.id === id);
    if (i !== -1) programs[i] = obj;
  } else programs.push(obj);
  saveAll();
  e.target.reset();
  $("progId").value = "";
  renderAdminWorkspace();
  showToast("Programme enregistré.");
}

/* ---------- Admin : événements ---------- */
function renderAdminEvents() {
  $("adminEventsList").innerHTML = events.map((ev, idx) => `
    <article class="card">
      <div>
        <small style="font-weight:700;color:var(--ma-red);">${normalizeMonth(ev.month) === "dec" ? "Décembre 2026" : "Novembre 2026"} • ${escapeHtml(ev.dateFr)}</small>
        <h3 style="margin:0.4rem 0;">${escapeHtml(ev.titleFr)}</h3>
        <p>📍 ${escapeHtml(ev.location)} — ${escapeHtml(ev.descFr)}</p>
      </div>
      <div class="row-actions">
        <button type="button" class="btn btn-dark btn-sm" data-ev-action="edit" data-idx="${idx}">✎ Modifier</button>
        <button type="button" class="btn btn-outline btn-sm" data-ev-action="delete" data-idx="${idx}">🗑</button>
      </div>
    </article>
  `).join("");
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-ev-action]");
  if (!btn) return;
  const idx = Number(btn.dataset.idx);
  if (btn.dataset.evAction === "edit") editEvent(idx);
  if (btn.dataset.evAction === "delete") deleteEvent(idx);
});

function editEvent(idx) {
  const ev = events[idx];
  $("evId").value = ev.id;
  $("evDateFr").value = ev.dateFr;
  $("evDateAr").value = ev.dateAr;
  $("evMonth").value = normalizeMonth(ev.month);
  $("evLocation").value = ev.location;
  $("evTitleFr").value = ev.titleFr;
  $("evTitleAr").value = ev.titleAr;
  $("evDescFr").value = ev.descFr;
  $("evDescAr").value = ev.descAr;
  $("adminEventForm").scrollIntoView({ behavior: "smooth" });
}

function deleteEvent(idx) {
  if (!confirm("Supprimer cet événement ?")) return;
  events.splice(idx, 1);
  saveAll();
  renderAdminWorkspace();
}

function saveEvent(e) {
  e.preventDefault();
  const id = $("evId").value;
  const obj = {
    id: id || "ev-" + Date.now(),
    dateFr: $("evDateFr").value.trim(),
    dateAr: $("evDateAr").value.trim(),
    month: normalizeMonth($("evMonth").value),
    location: $("evLocation").value.trim(),
    titleFr: $("evTitleFr").value.trim(),
    titleAr: $("evTitleAr").value.trim(),
    descFr: $("evDescFr").value.trim(),
    descAr: $("evDescAr").value.trim()
  };
  if (id) {
    const i = events.findIndex(x => x.id === id);
    if (i !== -1) events[i] = obj;
  } else events.push(obj);
  saveAll();
  e.target.reset();
  $("evId").value = "";
  renderAdminWorkspace();
  showToast("Événement enregistré.");
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  $("langToggleBtn").addEventListener("click", toggleLanguage);
  $("adminCmdBtn").addEventListener("click", openAdminCmd);
  $("brandHomeBtn").addEventListener("click", (e) => { e.preventDefault(); switchView("public"); });
  $("backToSiteBtn").addEventListener("click", () => switchView("public"));
  $("lockAdminBtn").addEventListener("click", () => { isAdminUnlocked = false; switchView("public"); });

  $("confirmPinBtn").addEventListener("click", verifyPin);
  $("closePinBtn").addEventListener("click", () => $("pinModal").classList.remove("open"));
  $("pinInput").addEventListener("keydown", e => { if (e.key === "Enter") verifyPin(); });

  $("closeBadgeBtn").addEventListener("click", () => $("badgeModal").classList.remove("open"));
  $("downloadPngBtn").addEventListener("click", downloadBadgePNG);

  document.querySelectorAll(".period-filter-bar .filter-btn").forEach(btn => {
    btn.addEventListener("click", () => setGlobalMonthFilter(btn.getAttribute("data-month")));
  });

  document.querySelectorAll(".admin-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      ["tabSiteConfig", "tabMembers", "tabPrograms", "tabEvents", "tabSecurity"].forEach(id => {
        $(id).hidden = id !== tab.dataset.tab;
      });
      document.querySelectorAll(".admin-tab").forEach(t => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
    });
  });

  $("memberSignupForm").addEventListener("submit", handleMemberSignup);
  $("siteConfigForm").addEventListener("submit", saveSiteConfig);
  $("adminProgramForm").addEventListener("submit", saveProgram);
  $("adminEventForm").addEventListener("submit", saveEvent);

  const resetProg = () => { $("adminProgramForm").reset(); $("progId").value = ""; };
  const resetEv = () => { $("adminEventForm").reset(); $("evId").value = ""; };
  $("resetProgBtn").addEventListener("click", resetProg);
  $("cancelProgBtn").addEventListener("click", resetProg);
  $("resetEvBtn").addEventListener("click", resetEv);
  $("cancelEvBtn").addEventListener("click", resetEv);

  $("savePinBtn").addEventListener("click", () => {
    const np = $("newAdminPin").value.trim();
    if (np.length < 4) return showToast("Le PIN doit contenir au moins 4 caractères.", "error");
    adminPin = btoa(np);
    localStorage.setItem("amiia_v2_pin", adminPin);
    $("newAdminPin").value = "";
    showToast("Code PIN mis à jour.");
  });

  $("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify({ siteConfig, programs, events, members }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "amiia-site-complet.json";
    a.click();
  });

  $("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data.siteConfig) siteConfig = data.siteConfig;
        if (data.programs) programs = data.programs.map(p => ({ ...p, month: normalizeMonth(p.month) }));
        if (data.events) events = data.events.map(x => ({ ...x, month: normalizeMonth(x.month) }));
        if (data.members) members = data.members;
        saveAll();
        renderAdminWorkspace();
        showToast("Sauvegarde importée avec succès.");
      } catch { showToast("Fichier JSON invalide.", "error"); }
    };
    reader.readAsText(file);
  });

  $("resetDefaultsBtn").addEventListener("click", () => {
    if (!confirm("Réinitialiser tous les composants ?")) return;
    siteConfig = JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG));
    programs = JSON.parse(JSON.stringify(DEFAULT_PROGRAMS));
    events = JSON.parse(JSON.stringify(DEFAULT_EVENTS));
    members = JSON.parse(JSON.stringify(DEFAULT_MEMBERS));
    saveAll();
    renderAdminWorkspace();
    showToast("Réinitialisation effectuée.");
  });

  renderPublicSite();
});