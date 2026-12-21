'use strict';

/* -------------------------------------------------------------
 * Pop-up terminal and the flag hunt.
 *
 * Everything printed goes through textContent, never innerHTML:
 * whatever a visitor types is echoed back as text.
 * ---------------------------------------------------------- */
(function () {
  const dialog = document.getElementById('terminal');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const SITE = window.SITE;
  const out = dialog.querySelector('[data-term-out]');
  const form = dialog.querySelector('form');
  const input = dialog.querySelector('input');
  const promptEl = dialog.querySelector('[data-term-prompt]');
  const titleEl = dialog.querySelector('[data-term-title]');
  const counter = document.querySelector('[data-flag-counter]');
  const countEl = document.querySelector('[data-flag-count]');

  const CV_URL = './assets/cv/Michalis_Smyrlis_CV.pdf';


  /* -----------------------------------------------------------
   * Flags. Only SHA-256 hashes live here, so reading this file
   * does not hand over the answers.
   * -------------------------------------------------------- */
  const FLAGS = [
    { id: 'source',  hash: '5a0e02dc48dde96bf779e4e6d77a417b82defc47dda62e88acf687db275dc49d', hint: 'Recon first. Read what this page is made of.' },
    { id: 'console', hash: 'e22406f31bbe4c8d0dad2af3cf4d0343b8cf4f1e64856d29172f2c73dc682a43', hint: 'Browsers keep logs too. Check the developer console.' },
    { id: 'env',     hash: '0ea2c05bff5ccbca6c084230154e8f88cc76d7367f4c540730ee8e354bb7147e', hint: 'Not every file shows up with a plain ls.' },
    { id: 'base64',  hash: 'd7ba614676b457e3e6c432df3d5965368400fd07723d23b85ddbbba4e8e781c3', hint: 'The footer is saying something. It is encoded, not encrypted.' },
    { id: 'swan',    hash: 'd1fa984276214feb1ee2ef536a91640daf1dbf9e05ecec80bdf0ced9afe1a264', hint: 'One risk never made it into the register: rare, but severe.' },
  ];

  function loadFound() {
    try {
      const saved = JSON.parse(localStorage.getItem('flags') || '[]');
      return new Set(saved.filter((id) => FLAGS.some((flag) => flag.id === id)));
    } catch (e) {
      return new Set();
    }
  }

  let found = loadFound();

  function saveFound() {
    try { localStorage.setItem('flags', JSON.stringify(Array.from(found))); } catch (e) {}
  }

  function isRoot() {
    return found.size === FLAGS.length;
  }

  function refreshFlags() {
    if (countEl) countEl.textContent = found.size + '/' + FLAGS.length;
    if (counter) {
      counter.setAttribute('aria-label', SITE.t('flags.label').replace('{n}', found.size).replace('{total}', FLAGS.length));
      counter.classList.toggle('is-complete', isRoot());
    }
    promptEl.textContent = isRoot() ? 'root@smyrlis:~#' : 'guest@smyrlis:~$';
    titleEl.textContent = (isRoot() ? 'root' : 'guest') + '@smyrlis: ~';
  }

  async function sha256(text) {
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(bytes)).map((b) => b.toString(16).padStart(2, '0')).join('');
  }


  /* -----------------------------------------------------------
   * Output
   * -------------------------------------------------------- */
  function print(text, cls) {
    const line = document.createElement('div');
    line.className = cls ? 'ln ' + cls : 'ln';
    line.textContent = text == null ? '' : String(text);
    out.append(line);
    out.scrollTop = out.scrollHeight;
    return line;
  }

  function printAll(lines, cls) {
    lines.forEach((text) => print(text, cls));
  }

  function printLink(before, label, href, cls) {
    const line = print(before, cls);
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    if (!href.startsWith('mailto:')) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    line.append(a);
  }

  function echo(raw) {
    const line = print('', 'cmd');
    const b = document.createElement('b');
    b.textContent = promptEl.textContent;
    line.append(b, raw);
  }

  function clean(el) {
    return el.textContent.replace(/\s+/g, ' ').trim();
  }


  /* -----------------------------------------------------------
   * Files. Their contents are read from the page itself, so they
   * always match what is on screen, in the current language.
   * -------------------------------------------------------- */
  const FILES = {
    'about.txt': () => Array.from(document.querySelectorAll('#about .prose p')).flatMap((p) => [clean(p), '']).slice(0, -1),

    'focus.txt': () => Array.from(document.querySelectorAll('details.risk')).flatMap((risk) => [
      clean(risk.querySelector('.risk-body h3')),
      '  ' + clean(risk.querySelector('.risk-body p')),
      '',
    ]).slice(0, -1),

    'publications.txt': () => Array.from(document.querySelectorAll('#research .entry')).flatMap((entry) => [
      clean(entry.querySelector('.entry-date')) + '  ' + clean(entry.querySelector('h3')),
      '      ' + clean(entry.querySelector('.entry-org')),
    ]),

    'career.log': () => Array.from(document.querySelectorAll('#career .entry')).map((entry) =>
      clean(entry.querySelector('.entry-date')).padEnd(22) +
      clean(entry.querySelector('h4')) + ', ' + clean(entry.querySelector('.entry-org'))),

    'contact.txt': () => Array.from(document.querySelectorAll('#contact .file dl > div')).map((row) =>
      (clean(row.querySelector('dt')) + ':').padEnd(18) + clean(row.querySelector('dd'))),

    'cv.pdf': () => ['cat: cv.pdf: binary file. Run cv to open it.'],

    '.env': () => [
      '# TODO: remove this before pushing (too late)',
      'SITE_ENV=production',
      'SECRET=' + atob('ZmxhZ3tuZXZlcl9jb21taXRfeW91cl9kb3RlbnZ9'),
    ],
  };

  const VISIBLE = Object.keys(FILES).filter((name) => !name.startsWith('.'));
  const HIDDEN = Object.keys(FILES).filter((name) => name.startsWith('.'));


  /* -----------------------------------------------------------
   * Commands
   * -------------------------------------------------------- */
  const HELP = [
    'help                 show this list',
    'whoami               who you are here',
    'ls [-a]              list files',
    'cat <file>           print a file',
    'risk                 show the risk register',
    'cv                   open the CV (PDF)',
    'theme <dark|light>   switch the colour theme',
    'lang <en|el>         switch the language',
    'flags                flag hunt: progress and hints',
    'submit <flag>        check a flag you found',
    'base64 [-d] <text>   encode, or decode with -d',
    'clear                clear the screen',
    'exit                 close the terminal',
  ];

  const commands = {
    help() {
      printAll(HELP);
    },

    whoami() {
      print(isRoot() ? 'root' : 'guest');
      print('This shell belongs to Michalis Smyrlis, CTO at Sphynx.', 'dim');
    },

    ls(args) {
      const all = args.some((arg) => /^-\w*a/.test(arg));
      print((all ? HIDDEN.concat(VISIBLE) : VISIBLE).join('   '));
    },

    cat(args) {
      if (!args.length) return print('usage: cat <file>', 'err');
      args.forEach((arg) => {
        const name = arg.replace(/^\.\//, '');
        if (Object.prototype.hasOwnProperty.call(FILES, name)) printAll(FILES[name]());
        else print('cat: ' + arg + ': No such file', 'err');
      });
    },

    risk() {
      document.querySelectorAll('details.risk').forEach((risk) => {
        print(clean(risk.querySelector('.risk-id')) + '  ' +
          clean(risk.querySelector('.sev')).padEnd(13) +
          clean(risk.querySelector('.risk-title')));
      });
      print(clean(document.querySelector('.treatment')), 'dim');
    },

    cv() {
      window.open(CV_URL, '_blank', 'noopener');
      printLink('Opening the CV. If nothing happened: ', 'Michalis_Smyrlis_CV.pdf', CV_URL);
    },

    contact() {
      printAll(FILES['contact.txt']());
    },

    theme(args) {
      if (SITE.setTheme(args[0])) print('Theme set to ' + args[0] + '.', 'ok');
      else print('usage: theme <dark|light>   (now: ' + SITE.currentTheme() + ')', 'err');
    },

    lang(args) {
      if (args[0] && SITE.setLang(args[0])) print('Language set to ' + args[0] + '.', 'ok');
      else print('usage: lang <en|el>   (now: ' + SITE.currentLang() + ')', 'err');
    },

    flags(args) {
      if (args[0] === '--reset') {
        found = new Set();
        saveFound();
        refreshFlags();
        return print('Progress cleared.', 'ok');
      }
      print('Flags found: ' + found.size + ' of ' + FLAGS.length);
      FLAGS.forEach((flag, i) => {
        if (found.has(flag.id)) print('  [x] ' + (i + 1) + '  found', 'ok');
        else print('  [ ] ' + (i + 1) + '  ' + flag.hint);
      });
      print('A flag looks like flag{some_words}. Check one with: submit flag{...}', 'dim');
    },

    async submit(args) {
      const guess = args.join(' ').trim();
      if (!guess) return print('usage: submit flag{...}', 'err');
      if (!window.crypto || !crypto.subtle) {
        return print('Flag checking needs a secure page (https or localhost).', 'err');
      }
      const hash = await sha256(guess);
      const flag = FLAGS.find((candidate) => candidate.hash === hash);
      if (!flag) return print('Not a flag. Check the spelling, braces included.', 'err');
      if (found.has(flag.id)) return print('Already counted. ' + found.size + ' of ' + FLAGS.length + ' found.', 'dim');

      found.add(flag.id);
      saveFound();
      refreshFlags();
      print('Correct. ' + found.size + ' of ' + FLAGS.length + ' found.', 'ok');

      if (isRoot()) {
        printAll(['', 'All five. You are root now.', 'Recon, logs, leaked secrets, weak encoding, and the risk nobody logged:'], 'ok');
        printLink('that is most of a pentest report. Tell me how it went: ', 'smyrlis@sphynx.ch', 'mailto:smyrlis@sphynx.ch', 'ok');
      }
    },

    base64(args) {
      const decode = args[0] === '-d' || args[0] === '--decode';
      const text = (decode ? args.slice(1) : args).join(' ');
      if (!text) return print('usage: base64 [-d] <text>', 'err');
      try {
        print(decode ? atob(text) : btoa(text));
      } catch (e) {
        print(decode ? 'base64: invalid input' : 'base64: plain ASCII text only', 'err');
      }
    },

    clear() {
      out.replaceChildren();
    },

    exit() {
      dialog.close();
    },

    /* The rest are not in help. */

    sudo(args) {
      if (isRoot()) return print('You are already root.');
      if (!args.length) return print('usage: sudo <command>', 'err');
      print('guest is not in the sudoers file. This incident will be reported.', 'err');
    },

    pwd() { print(isRoot() ? '/root' : '/home/guest'); },
    cd() { print('cd: restricted shell. Everything worth reading is right here.', 'err'); },
    echo(args) { print(args.join(' ')); },
    date() { print(new Date().toString()); },
    env() { printAll(['USER=' + (isRoot() ? 'root' : 'guest'), 'SHELL=/bin/rsh', 'LANG=' + SITE.currentLang(), 'THEME=' + SITE.currentTheme()]); },
    rm() { print('rm: read-only file system. Nice try.', 'err'); },
    vim() { print('vim: not installed. Nobody could exit it anyway.', 'err'); },
    nmap() { printAll(['PORT     STATE  SERVICE', '443/tcp  open   https', 'That is the whole attack surface.']); },
    ping() { print('pong'); },
    ssh() { print('ssh: you are already as far in as this goes.', 'err'); },
  };

  commands.quit = commands.exit;
  commands.close = commands.exit;
  commands.nano = commands.vim;
  commands.emacs = commands.vim;

  async function run(raw) {
    const text = raw.trim();
    echo(text);
    if (!text) return;
    const parts = text.split(/\s+/);
    const name = parts[0].toLowerCase();
    if (Object.prototype.hasOwnProperty.call(commands, name)) {
      await commands[name](parts.slice(1));
    } else {
      print('sh: ' + parts[0] + ': command not found. Type help.', 'err');
    }
    out.scrollTop = out.scrollHeight;
  }


  /* -----------------------------------------------------------
   * Input: history and tab completion
   * -------------------------------------------------------- */
  const history = [];
  let cursor = 0;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const raw = input.value;
    input.value = '';
    if (raw.trim()) history.push(raw);
    cursor = history.length;
    run(raw);
  });

  function complete(value) {
    const parts = value.split(/\s+/);
    const last = parts[parts.length - 1];
    const pool = parts.length === 1
      ? HELP.map((line) => line.split(' ')[0])
      : (last.startsWith('.') ? HIDDEN : VISIBLE);
    const hits = pool.filter((candidate) => candidate.startsWith(last));
    if (hits.length !== 1) return value;
    parts[parts.length - 1] = hits[0];
    return parts.join(' ') + (parts.length === 1 ? ' ' : '');
  }

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp' && cursor > 0) {
      event.preventDefault();
      input.value = history[--cursor];
    } else if (event.key === 'ArrowDown' && cursor < history.length) {
      event.preventDefault();
      cursor += 1;
      input.value = cursor < history.length ? history[cursor] : '';
    } else if (event.key === 'Tab' && input.value) {
      event.preventDefault();
      input.value = complete(input.value);
    } else if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault();
      commands.clear();
    }
  });


  /* -----------------------------------------------------------
   * Opening and closing
   * -------------------------------------------------------- */
  let greeted = false;

  function open(command) {
    if (!dialog.open) dialog.showModal();
    if (!greeted) {
      greeted = true;
      print('Restricted shell on smyrlis.github.io. Type help to see what you can do.', 'dim');
    }
    input.focus();
    if (command) run(command);
  }

  document.querySelectorAll('[data-term-open]').forEach((button) => {
    button.hidden = false;
    button.addEventListener('click', () => open());
  });

  if (counter) {
    counter.hidden = false;
    counter.addEventListener('click', () => open('flags'));
  }

  dialog.querySelector('[data-term-close]').addEventListener('click', () => dialog.close());

  // A click on the backdrop lands on the dialog element itself.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // The backquote key opens the terminal, unless the visitor is typing somewhere.
  document.addEventListener('keydown', (event) => {
    // event.code is the physical key, so this also works on a Greek keyboard layout.
    if (event.code !== 'Backquote' && event.key !== '`') return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (dialog.open) return;
    const target = event.target;
    if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
    event.preventDefault();
    open();
  });

  document.addEventListener('site:lang', refreshFlags);
  refreshFlags();


  /* -----------------------------------------------------------
   * For whoever opens the developer console
   * -------------------------------------------------------- */
  console.log(
    'Hello, console reader.\n\n' +
    'If someone told you to paste code in here, that is social engineering. Close the tab.\n' +
    'If you came on your own, this one is yours: ' + atob('ZmxhZ3thbHdheXNfcmVhZF90aGVfbG9nc30=') + '\n\n' +
    'Press ` on the page and run: submit flag{...}'
  );
})();
