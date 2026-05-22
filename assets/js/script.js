'use strict';

/* -------------------------------------------------------------
 * Translations
 * ---------------------------------------------------------- */
const i18n = {
  en: {
    'meta.title': 'Michalis Smyrlis — CTO & Cybersecurity Researcher',
    'meta.desc': "Michalis Smyrlis is the CTO at Sphynx and a cybersecurity researcher. He architects secure software, leads engineering teams, and coordinates EU-funded research projects.",

    'nav.about': 'About',
    'nav.focus': 'Focus',
    'nav.research': 'Research',
    'nav.experience': 'Experience',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Cybersecurity · Secure software',
    'hero.title': 'Architecting <em>secure</em> software,<br>from research to production.',
    'hero.sub': 'Michalis Smyrlis is the Chief Technology Officer at Sphynx and a cybersecurity researcher. He architects secure software, leads engineering teams, and technically coordinates EU-funded research projects.',

    'btn.download': 'Download CV',
    'btn.explore': 'Explore experience',
    'btn.contact': 'Get in touch',

    'stats.projects': 'EU projects',
    'stats.years': 'Years in cybersec',
    'stats.phd': 'City, University of London',

    'about.eyebrow': 'About',
    'about.title': 'Securing software, from research to production',
    'about.p1': "Michalis Smyrlis is a cybersecurity researcher and software engineer. He holds a BSc from the <strong>University of Crete</strong> and a PhD from <strong>City, University of London</strong>, where his doctoral research introduced a hybrid approach to cyber risk evaluation.",
    'about.p2': "As <strong>CTO at Sphynx</strong>, he leads the company's technical direction — architecting secure software, setting engineering standards, and delivering cybersecurity products from design to production. He has contributed to <strong>30+ European research projects</strong>, many of them as technical coordinator.",
    'about.p3': "He is also a <strong>Scientific Collaborator</strong> at the European University of Cyprus, where he teaches and supervises postgraduate research in the MSc Cybersecurity programme.",

    'focus.eyebrow': 'Focus areas',
    'focus.title': 'What I work on',
    'focus.1.title': 'Cyber risk assessment',
    'focus.1.text': 'His doctoral research introduced a hybrid approach to cyber risk evaluation, which he continues to extend in practice — modelling threats, quantifying exposure, and translating risk into concrete engineering decisions.',
    'focus.2.title': 'Secure software architecture',
    'focus.2.text': 'At Sphynx he designs systems security-first — defining architecture, enforcing security-by-design, and keeping the codebase scalable and maintainable.',
    'focus.3.title': 'Teaching & thesis supervision',
    'focus.3.text': "He teaches cybersecurity courses at MSc level and supervises Master's theses at the European University of Cyprus.",
    'focus.4.title': 'EU research & innovation',
    'focus.4.text': "He has contributed to <strong>30+ EU-funded cybersecurity projects</strong>, many as technical coordinator — translating research outputs into production-ready systems.",

    'research.eyebrow': 'Research',
    'research.title': 'Selected publications',
    'research.lead': 'Peer-reviewed work in cyber risk, security training, and assurance. The full record is on <a href="https://orcid.org/0000-0001-9527-516X" target="_blank" rel="noopener">ORCID</a>.',
    'pub.journal': 'Journal article',
    'pub.conference': 'Conference paper',
    'pub.chapter': 'Book chapter',

    'exp.eyebrow': 'Career',
    'exp.title': 'Experience & education',
    'exp.heading': 'Experience',
    'exp.1.title': 'Chief Technology Officer',
    'exp.1.text': "Leads Sphynx's technical direction — secure software architecture, engineering standards, and product delivery. Recruits and mentors engineers, runs code reviews, and serves as technical lead across multiple EU-funded cybersecurity R&amp;I projects.",
    'exp.2.title': 'Chief Software Engineer',
    'exp.2.text': "Owned software architecture and delivery for Sphynx's products. Defined development methodologies and coding standards, recruited and mentored engineers, and led multiple EU-funded projects.",
    'exp.3.title': 'Scientific Collaborator',
    'exp.3.company': 'European University Cyprus',
    'exp.3.text': 'Instructor for cybersecurity courses and supervisor for MSc theses.',
    'exp.4.title': 'Senior Software Engineer',
    'exp.4.text': 'Designed and built scalable software architectures for complex systems. Collaborated with cross-functional teams on requirements, specifications, and debugging.',
    'exp.5.title': 'Software Engineer',
    'exp.5.text': 'Research and development for the EVOTION H2020 project.',
    'exp.6.title': 'Graduate Teaching Assistant',
    'exp.6.text': 'Taught <em>Security Audit and Certification</em> and <em>Systems Architecture</em>.',
    'exp.7.title': 'Research Assistant',
    'exp.7.text': 'Centre for Adaptive Computing Systems (CeNACS). Research and development on EU-funded projects including TOREADOR and CyberSURE.',
    'exp.8.title': 'Graduate Software Engineer',
    'exp.8.company': 'University General Hospital of Heraklion (PAGNI)',
    'exp.8.text': 'Designed and built the official Android app for PAGNI.',

    'edu.heading': 'Education',
    'edu.1.title': 'PhD, Cybersecurity',
    'edu.1.company': 'City, University of London',
    'edu.1.text': 'Thesis: <em>A hybrid approach to cyber risk evaluation.</em> Supervised by Prof. George Spanoudakis and Dr. Christos Kloukinas.',
    'edu.1.link': 'Read the thesis →',
    'edu.2.title': 'BSc, Computer Science',
    'edu.2.company': 'University of Crete',
    'edu.2.text': 'Thesis: <em>Evaluation and extension of question-answering systems over medical texts.</em>',

    'contact.eyebrow': 'Contact',
    'contact.title': "Let's build secure systems together",
    'contact.lead': 'Open to research collaborations, technical advisory, and conversations about secure software and cyber risk.',
    'contact.work': 'Work',
    'contact.personal': 'Personal',
  },

  el: {
    'meta.title': 'Μιχάλης Σμυρλής — CTO & Ερευνητής Κυβερνοασφάλειας',
    'meta.desc': 'Ο Μιχάλης Σμυρλής είναι CTO στη Sphynx και ερευνητής κυβερνοασφάλειας. Σχεδιάζει ασφαλές λογισμικό, ηγείται ομάδων μηχανικών και συντονίζει ευρωπαϊκά ερευνητικά έργα.',

    'nav.about': 'Σχετικά',
    'nav.focus': 'Τομείς',
    'nav.research': 'Έρευνα',
    'nav.experience': 'Εμπειρία',
    'nav.contact': 'Επικοινωνία',

    'hero.eyebrow': 'Κυβερνοασφάλεια · Ασφαλές λογισμικό',
    'hero.title': 'Σχεδιάζοντας <em>ασφαλές</em> λογισμικό,<br>από την έρευνα στην παραγωγή.',
    'hero.sub': 'Ο Μιχάλης Σμυρλής είναι Τεχνικός Διευθυντής στη Sphynx και ερευνητής κυβερνοασφάλειας. Σχεδιάζει ασφαλές λογισμικό, ηγείται ομάδων μηχανικών και συντονίζει τεχνικά ευρωπαϊκά ερευνητικά έργα.',

    'btn.download': 'Κατέβασμα CV',
    'btn.explore': 'Δες την εμπειρία',
    'btn.contact': 'Επικοινωνία',

    'stats.projects': 'Ευρωπαϊκά έργα',
    'stats.years': 'Χρόνια στην κυβερνοασφάλεια',
    'stats.phd': 'City, University of London',

    'about.eyebrow': 'Σχετικά',
    'about.title': 'Ασφαλές λογισμικό, από την έρευνα στην παραγωγή',
    'about.p1': 'Ο Μιχάλης Σμυρλής είναι ερευνητής κυβερνοασφάλειας και μηχανικός λογισμικού. Κατέχει BSc από το <strong>Πανεπιστήμιο Κρήτης</strong> και PhD από το <strong>City, University of London</strong>, όπου η διδακτορική του έρευνα εισήγαγε μια υβριδική προσέγγιση στην αξιολόγηση κυβερνοκινδύνου.',
    'about.p2': 'Ως <strong>Τεχνικός Διευθυντής στη Sphynx</strong>, ηγείται της τεχνικής κατεύθυνσης της εταιρείας — σχεδιάζοντας ασφαλές λογισμικό, θέτοντας πρότυπα μηχανικής, και παραδίδοντας προϊόντα κυβερνοασφάλειας από τον σχεδιασμό στην παραγωγή. Έχει συνεισφέρει σε <strong>30+ ευρωπαϊκά ερευνητικά έργα</strong>, πολλά ως τεχνικός συντονιστής.',
    'about.p3': 'Είναι επίσης <strong>Επιστημονικός Συνεργάτης</strong> στο Ευρωπαϊκό Πανεπιστήμιο Κύπρου, όπου διδάσκει και επιβλέπει μεταπτυχιακή έρευνα στο πρόγραμμα MSc Κυβερνοασφάλειας.',

    'focus.eyebrow': 'Τομείς εστίασης',
    'focus.title': 'Σε τι εστιάζω',
    'focus.1.title': 'Αξιολόγηση κυβερνοκινδύνου',
    'focus.1.text': 'Η διδακτορική του έρευνα εισήγαγε μια υβριδική προσέγγιση στην αξιολόγηση κυβερνοκινδύνου, την οποία συνεχίζει να επεκτείνει στην πράξη — μοντελοποιώντας απειλές, ποσοτικοποιώντας την έκθεση, και μετατρέποντας τον κίνδυνο σε συγκεκριμένες αποφάσεις μηχανικής.',
    'focus.2.title': 'Ασφαλής αρχιτεκτονική λογισμικού',
    'focus.2.text': 'Στη Sphynx σχεδιάζει συστήματα με προτεραιότητα στην ασφάλεια — ορίζοντας την αρχιτεκτονική, εφαρμόζοντας security-by-design, και διατηρώντας τον κώδικα κλιμακώσιμο και συντηρήσιμο.',
    'focus.3.title': 'Διδασκαλία & επίβλεψη διπλωματικών',
    'focus.3.text': 'Διδάσκει μαθήματα κυβερνοασφάλειας σε μεταπτυχιακό επίπεδο και επιβλέπει διπλωματικές εργασίες στο Ευρωπαϊκό Πανεπιστήμιο Κύπρου.',
    'focus.4.title': 'Ευρωπαϊκή έρευνα & καινοτομία',
    'focus.4.text': 'Έχει συνεισφέρει σε <strong>30+ ευρωπαϊκά έργα κυβερνοασφάλειας</strong>, πολλά ως τεχνικός συντονιστής — μετατρέποντας ερευνητικά αποτελέσματα σε συστήματα παραγωγής.',

    'research.eyebrow': 'Έρευνα',
    'research.title': 'Επιλεγμένες δημοσιεύσεις',
    'research.lead': 'Δημοσιευμένες εργασίες με κρίση σε κυβερνοκίνδυνο, εκπαίδευση ασφάλειας και διασφάλιση. Το πλήρες αρχείο είναι στο <a href="https://orcid.org/0000-0001-9527-516X" target="_blank" rel="noopener">ORCID</a>.',
    'pub.journal': 'Άρθρο περιοδικού',
    'pub.conference': 'Άρθρο συνεδρίου',
    'pub.chapter': 'Κεφάλαιο βιβλίου',

    'exp.eyebrow': 'Καριέρα',
    'exp.title': 'Εμπειρία & εκπαίδευση',
    'exp.heading': 'Εμπειρία',
    'exp.1.title': 'Τεχνικός Διευθυντής',
    'exp.1.text': 'Ηγείται της τεχνικής κατεύθυνσης της Sphynx — ασφαλής αρχιτεκτονική λογισμικού, πρότυπα μηχανικής, και παράδοση προϊόντων. Στρατολογεί και καθοδηγεί μηχανικούς, κάνει ανασκοπήσεις κώδικα, και λειτουργεί ως τεχνικός υπεύθυνος σε πολλαπλά ευρωπαϊκά έργα έρευνας &amp; καινοτομίας κυβερνοασφάλειας.',
    'exp.2.title': 'Επικεφαλής Μηχανικός Λογισμικού',
    'exp.2.text': 'Υπεύθυνος για την αρχιτεκτονική λογισμικού και την παράδοση προϊόντων της Sphynx. Όρισε μεθοδολογίες ανάπτυξης και πρότυπα κώδικα, στρατολόγησε και καθοδήγησε μηχανικούς, και ηγήθηκε πολλαπλών ευρωπαϊκών έργων.',
    'exp.3.title': 'Επιστημονικός Συνεργάτης',
    'exp.3.company': 'Ευρωπαϊκό Πανεπιστήμιο Κύπρου',
    'exp.3.text': 'Διδάσκων μαθημάτων κυβερνοασφάλειας και επιβλέπων μεταπτυχιακών διπλωματικών εργασιών.',
    'exp.4.title': 'Ανώτερος Μηχανικός Λογισμικού',
    'exp.4.text': 'Σχεδίασε και υλοποίησε κλιμακώσιμες αρχιτεκτονικές λογισμικού για πολύπλοκα συστήματα. Συνεργάστηκε με διατμηματικές ομάδες σε απαιτήσεις, προδιαγραφές, και αποσφαλμάτωση.',
    'exp.5.title': 'Μηχανικός Λογισμικού',
    'exp.5.text': 'Έρευνα &amp; ανάπτυξη για το έργο EVOTION (H2020).',
    'exp.6.title': 'Βοηθός Διδασκαλίας',
    'exp.6.text': 'Δίδαξε τα μαθήματα <em>Security Audit and Certification</em> και <em>Systems Architecture</em>.',
    'exp.7.title': 'Ερευνητικός Βοηθός',
    'exp.7.text': 'Centre for Adaptive Computing Systems (CeNACS). Έρευνα &amp; ανάπτυξη σε ευρωπαϊκά έργα, μεταξύ άλλων TOREADOR και CyberSURE.',
    'exp.8.title': 'Απόφοιτος Μηχανικός Λογισμικού',
    'exp.8.company': 'Πανεπιστημιακό Γενικό Νοσοκομείο Ηρακλείου (ΠΑΓΝΗ)',
    'exp.8.text': 'Σχεδίασε και υλοποίησε την επίσημη εφαρμογή Android για το ΠΑΓΝΗ.',

    'edu.heading': 'Εκπαίδευση',
    'edu.1.title': 'PhD, Κυβερνοασφάλεια',
    'edu.1.company': 'City, University of London',
    'edu.1.text': 'Διατριβή: <em>Μια υβριδική προσέγγιση στην αξιολόγηση κυβερνοκινδύνου.</em> Επιβλέποντες: Καθ. George Spanoudakis και Δρ. Christos Kloukinas.',
    'edu.1.link': 'Διάβασε τη διατριβή →',
    'edu.2.title': 'BSc, Επιστήμη Υπολογιστών',
    'edu.2.company': 'Πανεπιστήμιο Κρήτης',
    'edu.2.text': 'Πτυχιακή: <em>Αξιολόγηση και επέκταση συστημάτων απάντησης ερωτήσεων σε ιατρικά κείμενα.</em>',

    'contact.eyebrow': 'Επικοινωνία',
    'contact.title': 'Ας χτίσουμε ασφαλή συστήματα μαζί',
    'contact.lead': 'Ανοιχτός σε ερευνητικές συνεργασίες, τεχνική συμβουλευτική, και συζητήσεις για ασφαλές λογισμικό και κυβερνοκίνδυνο.',
    'contact.work': 'Εργασία',
    'contact.personal': 'Προσωπικό',
  },
};


/* -------------------------------------------------------------
 * Theme toggle
 * ---------------------------------------------------------- */
const themeBtn = document.querySelector('[data-theme-toggle]');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem('theme', theme); } catch (e) {}
  if (themeBtn) {
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0c10' : '#f4f6f9');
}

if (themeBtn) {
  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');
  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}


/* -------------------------------------------------------------
 * Language toggle
 * ---------------------------------------------------------- */
const langBtn = document.querySelector('[data-lang-toggle]');
const langLabel = document.querySelector('.ctrl-lang-label');

function applyLang(lang) {
  const dict = i18n[lang];
  if (!dict) return;
  document.documentElement.setAttribute('lang', lang);
  try { localStorage.setItem('lang', lang); } catch (e) {}

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] != null) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] != null) el.innerHTML = dict[key];
  });

  if (dict['meta.title']) document.title = dict['meta.title'];
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && dict['meta.desc']) metaDesc.setAttribute('content', dict['meta.desc']);

  if (langLabel) langLabel.textContent = lang === 'en' ? 'EL' : 'EN';
  if (langBtn) langBtn.setAttribute('aria-label', lang === 'en' ? 'Μετάφραση στα ελληνικά' : 'Translate to English');
}

(function initLang() {
  let saved;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const browserIsEl = (navigator.language || '').toLowerCase().startsWith('el');
  const initial = saved || (browserIsEl ? 'el' : 'en');
  applyLang(initial);
})();

if (langBtn) {
  langBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('lang') || 'en';
    applyLang(current === 'en' ? 'el' : 'en');
  });
}


/* -------------------------------------------------------------
 * Scrollspy — highlight active nav link
 * ---------------------------------------------------------- */
const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
const sections = navLinks
  .map((link) => document.getElementById(link.dataset.key))
  .filter(Boolean);

if (sections.length && 'IntersectionObserver' in window) {
  const setActive = (key) => {
    navLinks.forEach((link) => link.classList.toggle('active', link.dataset.key === key));
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5, 1] }
  );

  sections.forEach((section) => observer.observe(section));
}


/* -------------------------------------------------------------
 * Footer year
 * ---------------------------------------------------------- */
const yearEl = document.querySelector('[data-year]');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
