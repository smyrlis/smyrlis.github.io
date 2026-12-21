'use strict';

/* -------------------------------------------------------------
 * Translations
 * ---------------------------------------------------------- */
const i18n = {
  en: {
    'meta.title': 'Michalis Smyrlis — CTO & Cybersecurity Researcher',
    'meta.desc': "I'm Michalis Smyrlis — CTO at Sphynx and cybersecurity researcher. I architect secure software, lead engineering teams, and coordinate EU-funded research projects.",

    'skip': 'Skip to content',

    'nav.register': 'Risk register',
    'nav.about': 'About',
    'nav.research': 'Publications',
    'nav.career': 'Career',
    'nav.contact': 'Contact',

    'ctrl.terminal': 'Terminal',
    'ctrl.theme.toLight': 'Switch to light theme',
    'ctrl.theme.toDark': 'Switch to dark theme',
    'ctrl.lang': 'Ελληνικά',
    'flags.label': 'Flags found: {n} of {total}',

    'hero.status': 'Currently CTO at Sphynx',
    'hero.lede': 'Building secure software, with one foot in research.',
    'hero.kicker': 'CTO at Sphynx. Scientific Collaborator at the European University of Cyprus. Contributor and technical coordinator on 30+ EU cybersecurity research projects.',
    'btn.download': 'Download CV',
    'btn.terminal': 'Open terminal',

    'stats.projects': 'EU research projects',
    'stats.years': 'Years in cybersecurity',
    'stats.phd': 'City, University of London',

    'register.title': 'Risk register: working with me',
    'register.intro': 'Five known risks of having me on your project, plotted by likelihood and impact. Pick one on the matrix.',
    'register.treatment': 'Treatment plan for all five: accept the risk.',
    'matrix.label': 'Risk matrix: likelihood against impact',
    'axis.likelihood': 'Likelihood',
    'axis.impact': 'Impact',
    'lvl.low': 'Low',
    'lvl.med': 'Medium',
    'lvl.high': 'High',
    'lvl.crit': 'Critical',
    'l.3': 'Possible',
    'l.4': 'Likely',
    'l.5': 'Almost certain',
    'i.2': 'Minor',
    'i.3': 'Moderate',
    'i.5': 'Severe',

    'risk.1.title': "I'll ask to see your threat model",
    'risk.2.title': 'Security gets designed in from day one',
    'risk.3.title': 'Your thesis draft comes back covered in comments',
    'risk.4.title': 'A research prototype ends up in production',
    'risk.5.title': 'Your pull request gets a real review',

    'focus.1.title': 'Cyber risk assessment',
    'focus.1.text': 'My PhD introduced a hybrid approach to cyber risk evaluation. I keep extending it in practice — modelling threats, quantifying exposure, and turning risk into concrete engineering decisions.',
    'focus.2.title': 'Secure software architecture',
    'focus.2.text': 'At Sphynx I design systems security-first — defining architecture, enforcing security-by-design, and keeping the codebase scalable and maintainable.',
    'focus.3.title': 'Teaching & thesis supervision',
    'focus.3.text': "I teach cybersecurity courses at MSc level and supervise Master's theses at the European University of Cyprus.",
    'focus.4.title': 'EU research & innovation',
    'focus.4.text': "I've contributed to <strong>30+ EU-funded cybersecurity projects</strong>, many as technical coordinator — translating research outputs into production-ready systems.",
    'focus.5.title': 'Engineering leadership',
    'focus.5.text': 'As CTO I set the engineering standards, recruit and mentor engineers, and still review code.',

    'swan.label': 'Likelihood 1, impact 5: nothing logged here',
    'swan.found': 'Unlogged risk found: rare, severe, and nobody wrote it down.',

    'about.title': 'About',
    'about.p1': "I'm a cybersecurity researcher and software engineer. I hold a BSc from the <strong>University of Crete</strong> and a PhD from <strong>City, University of London</strong>, where my doctoral research introduced a hybrid approach to cyber risk evaluation.",
    'about.p2': "As <strong>CTO at Sphynx</strong>, I lead the company's technical direction — architecting secure software, setting engineering standards, and shipping cybersecurity products from design to delivery. I've contributed to <strong>30+ European research projects</strong>, many of them as technical coordinator.",
    'about.p3': "I'm also a <strong>Scientific Collaborator</strong> at the European University of Cyprus, where I teach and supervise postgraduate research in the MSc Cybersecurity programme.",

    'research.title': 'Publications',
    'research.lead': 'Selected peer-reviewed work on cyber risk, security training and assurance. The full record is on <a href="https://orcid.org/0000-0001-9527-516X" target="_blank" rel="noopener">ORCID</a>.',
    'pub.journal': 'journal article',
    'pub.conference': 'conference paper',
    'pub.chapter': 'book chapter',

    'career.title': 'Career',
    'career.cv': 'Download CV (PDF)',
    'career.exp': 'Experience',
    'career.edu': 'Education',

    'edu.1.title': 'PhD, Cybersecurity',
    'edu.1.company': 'City, University of London',
    'edu.1.text': 'Thesis: <em>A hybrid approach to cyber risk evaluation.</em> Supervised by Prof. George Spanoudakis and Dr. Christos Kloukinas.',
    'edu.1.link': 'Read the thesis',
    'edu.2.title': 'BSc, Computer Science',
    'edu.2.company': 'University of Crete',
    'edu.2.text': 'Thesis: <em>Evaluation and extension of question-answering systems over medical texts.</em>',

    'exp.1.title': 'Chief Technology Officer',
    'exp.1.text': "I lead Sphynx's technical direction — secure software architecture, engineering standards, and product delivery. I recruit and mentor engineers, run code reviews, and serve as technical lead across multiple EU-funded cybersecurity R&amp;I projects.",
    'exp.2.title': 'Chief Software Engineer',
    'exp.2.text': "Owned software architecture and delivery for Sphynx's products. Set development methodologies and coding standards, recruited and mentored engineers, and led multiple EU-funded projects.",
    'exp.3.title': 'Scientific Collaborator',
    'exp.3.company': 'European University Cyprus',
    'exp.3.text': 'Instructor for cybersecurity courses and supervisor for MSc theses.',
    'exp.4.title': 'Senior Software Engineer',
    'exp.4.text': 'Designed and built scalable software architectures for complex systems. Worked with cross-functional teams on requirements, specs, and debugging.',
    'exp.5.title': 'Software Engineer',
    'exp.5.text': 'R&amp;D for the EVOTION H2020 project.',
    'exp.6.title': 'Graduate Teaching Assistant',
    'exp.6.text': 'Taught <em>Security Audit and Certification</em> and <em>Systems Architecture</em>.',
    'exp.7.title': 'Research Assistant',
    'exp.7.text': 'Centre for Adaptive Computing Systems (CeNACS). R&amp;D on EU-funded projects including TOREADOR and CyberSURE.',
    'exp.8.title': 'Graduate Software Engineer',
    'exp.8.company': 'University General Hospital of Heraklion (PAGNI)',
    'exp.8.text': 'Designed and built the official Android app for PAGNI.',

    'contact.title': 'Contact',
    'contact.intro': 'Email is the fastest way to reach me.',
    'contact.work': 'Work email',
    'contact.personal': 'Personal email',
    'contact.employment': 'Employer',
    'contact.langs': 'Languages',
    'contact.langs.value': 'English, Greek',

    'footer.hunt': 'Five flags are hidden on this site. Open the terminal and type flags to start.',
  },

  el: {
    'meta.title': 'Μιχάλης Σμυρλής — CTO & Ερευνητής Κυβερνοασφάλειας',
    'meta.desc': 'Είμαι ο Μιχάλης Σμυρλής — CTO στη Sphynx και ερευνητής κυβερνοασφάλειας. Σχεδιάζω ασφαλές λογισμικό, ηγούμαι ομάδων μηχανικών και συντονίζω ευρωπαϊκά ερευνητικά έργα.',

    'skip': 'Μετάβαση στο περιεχόμενο',

    'nav.register': 'Μητρώο κινδύνων',
    'nav.about': 'Σχετικά',
    'nav.research': 'Δημοσιεύσεις',
    'nav.career': 'Πορεία',
    'nav.contact': 'Επικοινωνία',

    'ctrl.terminal': 'Τερματικό',
    'ctrl.theme.toLight': 'Αλλαγή σε φωτεινό θέμα',
    'ctrl.theme.toDark': 'Αλλαγή σε σκοτεινό θέμα',
    'ctrl.lang': 'English',
    'flags.label': 'Σημαίες που βρέθηκαν: {n} από {total}',

    'hero.status': 'Αυτή τη στιγμή CTO στη Sphynx',
    'hero.lede': 'Χτίζοντας ασφαλές λογισμικό, με το ένα πόδι πάντα στην έρευνα.',
    'hero.kicker': 'Τεχνικός Διευθυντής στη Sphynx. Επιστημονικός Συνεργάτης στο Ευρωπαϊκό Πανεπιστήμιο Κύπρου. Συνεισφέρω και συντονίζω τεχνικά σε 30+ ευρωπαϊκά ερευνητικά έργα κυβερνοασφάλειας.',
    'btn.download': 'Κατέβασμα CV',
    'btn.terminal': 'Άνοιγμα τερματικού',

    'stats.projects': 'Ευρωπαϊκά ερευνητικά έργα',
    'stats.years': 'Χρόνια στην κυβερνοασφάλεια',
    'stats.phd': 'City, University of London',

    'register.title': 'Μητρώο κινδύνων: η συνεργασία μαζί μου',
    'register.intro': 'Πέντε γνωστοί κίνδυνοι όταν με έχετε στο έργο σας, κατά πιθανότητα και επίπτωση. Διαλέξτε έναν στον πίνακα.',
    'register.treatment': 'Σχέδιο αντιμετώπισης και για τους πέντε: αποδοχή του κινδύνου.',
    'matrix.label': 'Πίνακας κινδύνων: πιθανότητα προς επίπτωση',
    'axis.likelihood': 'Πιθανότητα',
    'axis.impact': 'Επίπτωση',
    'lvl.low': 'Χαμηλός',
    'lvl.med': 'Μέτριος',
    'lvl.high': 'Υψηλός',
    'lvl.crit': 'Κρίσιμος',
    'l.3': 'Πιθανή',
    'l.4': 'Πολύ πιθανή',
    'l.5': 'Σχεδόν βέβαιη',
    'i.2': 'Μικρή',
    'i.3': 'Μέτρια',
    'i.5': 'Σοβαρή',

    'risk.1.title': 'Θα ζητήσω να δω το μοντέλο απειλών σας',
    'risk.2.title': 'Η ασφάλεια σχεδιάζεται από την πρώτη μέρα',
    'risk.3.title': 'Το προσχέδιο της διπλωματικής σας επιστρέφει γεμάτο σχόλια',
    'risk.4.title': 'Ένα ερευνητικό πρωτότυπο καταλήγει στην παραγωγή',
    'risk.5.title': 'Το pull request σας περνά από πραγματικό έλεγχο',

    'focus.1.title': 'Αξιολόγηση κυβερνοκινδύνου',
    'focus.1.text': 'Το PhD μου εισήγαγε μια υβριδική προσέγγιση στην αξιολόγηση κυβερνοκινδύνου. Συνεχίζω να την επεκτείνω στην πράξη — μοντελοποιώντας απειλές, ποσοτικοποιώντας την έκθεση, και μετατρέποντας τον κίνδυνο σε συγκεκριμένες αποφάσεις μηχανικής.',
    'focus.2.title': 'Ασφαλής αρχιτεκτονική λογισμικού',
    'focus.2.text': 'Στη Sphynx σχεδιάζω συστήματα με προτεραιότητα στην ασφάλεια — ορίζοντας την αρχιτεκτονική, εφαρμόζοντας security-by-design, και διατηρώντας τον κώδικα κλιμακώσιμο και συντηρήσιμο.',
    'focus.3.title': 'Διδασκαλία & επίβλεψη διπλωματικών',
    'focus.3.text': 'Διδάσκω μαθήματα κυβερνοασφάλειας σε μεταπτυχιακό επίπεδο και επιβλέπω διπλωματικές εργασίες στο Ευρωπαϊκό Πανεπιστήμιο Κύπρου.',
    'focus.4.title': 'Ευρωπαϊκή έρευνα & καινοτομία',
    'focus.4.text': 'Έχω συνεισφέρει σε <strong>30+ ευρωπαϊκά έργα κυβερνοασφάλειας</strong>, πολλά ως τεχνικός συντονιστής — μετατρέποντας ερευνητικά αποτελέσματα σε συστήματα παραγωγής.',
    'focus.5.title': 'Ηγεσία ομάδων μηχανικών',
    'focus.5.text': 'Ως Τεχνικός Διευθυντής ορίζω τα πρότυπα μηχανικής, στρατολογώ και καθοδηγώ μηχανικούς, και εξακολουθώ να κάνω ανασκοπήσεις κώδικα.',

    'swan.label': 'Πιθανότητα 1, επίπτωση 5: τίποτα καταγεγραμμένο εδώ',
    'swan.found': 'Βρέθηκε μη καταγεγραμμένος κίνδυνος: σπάνιος, σοβαρός, και κανείς δεν τον σημείωσε.',

    'about.title': 'Σχετικά',
    'about.p1': 'Είμαι ερευνητής κυβερνοασφάλειας και μηχανικός λογισμικού. Κατέχω BSc από το <strong>Πανεπιστήμιο Κρήτης</strong> και PhD από το <strong>City, University of London</strong>, όπου η διδακτορική μου έρευνα εισήγαγε μια υβριδική προσέγγιση στην αξιολόγηση κυβερνοκινδύνου.',
    'about.p2': 'Ως <strong>Τεχνικός Διευθυντής στη Sphynx</strong>, ηγούμαι της τεχνικής κατεύθυνσης της εταιρείας — σχεδιάζοντας ασφαλές λογισμικό, θέτοντας πρότυπα μηχανικής, και παραδίδοντας προϊόντα κυβερνοασφάλειας από τον σχεδιασμό στην παραγωγή. Έχω συνεισφέρει σε <strong>30+ ευρωπαϊκά ερευνητικά έργα</strong>, πολλά ως τεχνικός συντονιστής.',
    'about.p3': 'Είμαι επίσης <strong>Επιστημονικός Συνεργάτης</strong> στο Ευρωπαϊκό Πανεπιστήμιο Κύπρου, όπου διδάσκω και επιβλέπω μεταπτυχιακή έρευνα στο πρόγραμμα MSc Κυβερνοασφάλειας.',

    'research.title': 'Δημοσιεύσεις',
    'research.lead': 'Επιλεγμένες δημοσιεύσεις με κρίση σε κυβερνοκίνδυνο, εκπαίδευση ασφάλειας και διασφάλιση. Το πλήρες αρχείο είναι στο <a href="https://orcid.org/0000-0001-9527-516X" target="_blank" rel="noopener">ORCID</a>.',
    'pub.journal': 'άρθρο περιοδικού',
    'pub.conference': 'άρθρο συνεδρίου',
    'pub.chapter': 'κεφάλαιο βιβλίου',

    'career.title': 'Πορεία',
    'career.cv': 'Κατέβασμα CV (PDF)',
    'career.exp': 'Εμπειρία',
    'career.edu': 'Εκπαίδευση',

    'edu.1.title': 'PhD, Κυβερνοασφάλεια',
    'edu.1.company': 'City, University of London',
    'edu.1.text': 'Διατριβή: <em>Μια υβριδική προσέγγιση στην αξιολόγηση κυβερνοκινδύνου.</em> Επιβλέποντες: Καθ. George Spanoudakis και Δρ. Christos Kloukinas.',
    'edu.1.link': 'Διαβάστε τη διατριβή',
    'edu.2.title': 'BSc, Επιστήμη Υπολογιστών',
    'edu.2.company': 'Πανεπιστήμιο Κρήτης',
    'edu.2.text': 'Πτυχιακή: <em>Αξιολόγηση και επέκταση συστημάτων απάντησης ερωτήσεων σε ιατρικά κείμενα.</em>',

    'exp.1.title': 'Τεχνικός Διευθυντής',
    'exp.1.text': 'Ηγούμαι της τεχνικής κατεύθυνσης της Sphynx — ασφαλής αρχιτεκτονική λογισμικού, πρότυπα μηχανικής, και παράδοση προϊόντων. Στρατολογώ και καθοδηγώ μηχανικούς, κάνω ανασκοπήσεις κώδικα, και λειτουργώ ως τεχνικός υπεύθυνος σε πολλαπλά ευρωπαϊκά έργα έρευνας &amp; καινοτομίας κυβερνοασφάλειας.',
    'exp.2.title': 'Επικεφαλής Μηχανικός Λογισμικού',
    'exp.2.text': 'Υπεύθυνος για την αρχιτεκτονική λογισμικού και την παράδοση προϊόντων της Sphynx. Όρισα μεθοδολογίες ανάπτυξης και πρότυπα κώδικα, στρατολόγησα και καθοδήγησα μηχανικούς, και ηγήθηκα πολλαπλών ευρωπαϊκών έργων.',
    'exp.3.title': 'Επιστημονικός Συνεργάτης',
    'exp.3.company': 'Ευρωπαϊκό Πανεπιστήμιο Κύπρου',
    'exp.3.text': 'Διδάσκων μαθημάτων κυβερνοασφάλειας και επιβλέπων μεταπτυχιακών διπλωματικών εργασιών.',
    'exp.4.title': 'Ανώτερος Μηχανικός Λογισμικού',
    'exp.4.text': 'Σχεδίασα και υλοποίησα κλιμακώσιμες αρχιτεκτονικές λογισμικού για πολύπλοκα συστήματα. Συνεργασία με διατμηματικές ομάδες σε απαιτήσεις, προδιαγραφές, και αποσφαλμάτωση.',
    'exp.5.title': 'Μηχανικός Λογισμικού',
    'exp.5.text': 'Έρευνα &amp; ανάπτυξη για το έργο EVOTION (H2020).',
    'exp.6.title': 'Βοηθός Διδασκαλίας',
    'exp.6.text': 'Δίδαξα τα μαθήματα <em>Security Audit and Certification</em> και <em>Systems Architecture</em>.',
    'exp.7.title': 'Ερευνητικός Βοηθός',
    'exp.7.text': 'Centre for Adaptive Computing Systems (CeNACS). Έρευνα &amp; ανάπτυξη σε ευρωπαϊκά έργα, μεταξύ άλλων TOREADOR και CyberSURE.',
    'exp.8.title': 'Απόφοιτος Μηχανικός Λογισμικού',
    'exp.8.company': 'Πανεπιστημιακό Γενικό Νοσοκομείο Ηρακλείου (ΠΑΓΝΗ)',
    'exp.8.text': 'Σχεδίασα και υλοποίησα την επίσημη εφαρμογή Android για το ΠΑΓΝΗ.',

    'contact.title': 'Επικοινωνία',
    'contact.intro': 'Το email είναι ο πιο γρήγορος τρόπος να με βρείτε.',
    'contact.work': 'Email εργασίας',
    'contact.personal': 'Προσωπικό email',
    'contact.employment': 'Εργοδότης',
    'contact.langs': 'Γλώσσες',
    'contact.langs.value': 'Αγγλικά, Ελληνικά',

    'footer.hunt': 'Πέντε σημαίες είναι κρυμμένες σε αυτή τη σελίδα. Ανοίξτε το τερματικό και γράψτε flags για να ξεκινήσετε.',
  },
};

const root = document.documentElement;

function store(key, value) {
  try { localStorage.setItem(key, value); } catch (e) {}
}

function read(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function currentLang() {
  return root.getAttribute('lang') === 'el' ? 'el' : 'en';
}

function t(key) {
  const value = i18n[currentLang()][key];
  return value != null ? value : i18n.en[key];
}


/* -------------------------------------------------------------
 * Theme
 * ---------------------------------------------------------- */
const themeBtn = document.querySelector('[data-theme-toggle]');

function currentTheme() {
  return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function labelThemeBtn() {
  if (themeBtn) themeBtn.setAttribute('aria-label', t(currentTheme() === 'dark' ? 'ctrl.theme.toLight' : 'ctrl.theme.toDark'));
}

function setTheme(theme, persist = true) {
  if (theme !== 'light' && theme !== 'dark') return false;
  root.setAttribute('data-theme', theme);
  if (persist) store('theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0E1320' : '#ECEFF3');
  labelThemeBtn();
  return true;
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => setTheme(currentTheme() === 'dark' ? 'light' : 'dark'));
}


/* -------------------------------------------------------------
 * Language
 * ---------------------------------------------------------- */
const langBtn = document.querySelector('[data-lang-toggle]');
const langLabel = document.querySelector('[data-lang-label]');

function setLang(lang, persist = true) {
  if (!Object.prototype.hasOwnProperty.call(i18n, lang)) return false;
  const dict = i18n[lang];
  root.setAttribute('lang', lang);
  if (persist) store('lang', lang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n')];
    if (value != null) el.textContent = value;
  });

  // The dictionary is a constant in this file, so this is not a path for untrusted HTML.
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-html')];
    if (value != null) el.innerHTML = value;
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-aria')];
    if (value != null) el.setAttribute('aria-label', value);
  });

  document.title = dict['meta.title'];
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict['meta.desc']);

  if (langLabel) langLabel.textContent = lang === 'en' ? 'EL' : 'EN';
  if (langBtn) {
    langBtn.setAttribute('aria-label', dict['ctrl.lang']);
    langBtn.setAttribute('lang', lang === 'en' ? 'el' : 'en');
  }
  labelThemeBtn();
  labelPins();

  document.dispatchEvent(new CustomEvent('site:lang'));
  return true;
}

if (langBtn) {
  langBtn.addEventListener('click', () => setLang(currentLang() === 'en' ? 'el' : 'en'));
}


/* -------------------------------------------------------------
 * Risk matrix <-> register
 * ---------------------------------------------------------- */
const risks = Array.from(document.querySelectorAll('details.risk'));
const pins = Array.from(document.querySelectorAll('.pin'));

function riskFor(pin) {
  return document.getElementById('risk-' + pin.dataset.risk);
}

/* Each pin announces the risk it stands for, in the current language. */
function labelPins() {
  pins.forEach((pin) => {
    const risk = riskFor(pin);
    if (!risk) return;
    const id = risk.querySelector('.risk-id').textContent;
    const title = risk.querySelector('.risk-title').textContent;
    pin.setAttribute('aria-label', id + ': ' + title);
  });
}

function syncPins() {
  const open = risks.find((risk) => risk.open);
  pins.forEach((pin) => {
    const on = Boolean(open) && open.dataset.risk === pin.dataset.risk;
    pin.setAttribute('aria-pressed', String(on));
    pin.parentElement.classList.toggle('is-active', on);
  });
}

risks.forEach((risk) => {
  risk.addEventListener('toggle', () => {
    // <details name> already does this where it is supported; this covers older browsers.
    if (risk.open) risks.forEach((other) => { if (other !== risk) other.open = false; });
    syncPins();
  });
});

pins.forEach((pin) => {
  pin.addEventListener('click', () => {
    const risk = riskFor(pin);
    if (!risk) return;
    risk.open = true;
    const box = risk.getBoundingClientRect();
    if (box.top < 0 || box.bottom > window.innerHeight) {
      risk.scrollIntoView({ block: 'nearest' });
    }
  });
});

/* The one risk nobody logged. */
const swan = document.querySelector('[data-swan]');
const swanNote = document.querySelector('[data-swan-note]');
const swanFlag = document.querySelector('[data-swan-flag]');

if (swan && swanNote && swanFlag) {
  swan.addEventListener('click', () => {
    swan.classList.add('is-found');
    swanFlag.textContent = atob('ZmxhZ3tibGFja19zd2Fuc19za2lwX3RoZV9yZWdpc3Rlcn0=');
    swanNote.hidden = false;
  });
}


/* -------------------------------------------------------------
 * Start
 * ---------------------------------------------------------- */
window.SITE = { t, setTheme, setLang, currentTheme, currentLang };

(function init() {
  const saved = read('lang');
  const browserIsEl = (navigator.language || '').toLowerCase().startsWith('el');
  // Not persisted here: only an explicit choice should override the browser's settings.
  setLang(saved === 'el' || saved === 'en' ? saved : (browserIsEl ? 'el' : 'en'), false);
  setTheme(currentTheme(), false);
  syncPins();
})();
