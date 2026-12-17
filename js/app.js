(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const dialog = byId('reveal');
  const heading = byId('heading');
  const sections = dialog.querySelectorAll('section');
  const choices = Array.from(document.querySelectorAll('.category'));
  const systemMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let selected = choices[0];
  let current = null;
  let databaseRequest;
  let revealTimer;
  let toastTimer;
  let sequence = 0;

  function select(choice) {
    selected = choice;
    for (const option of choices) {
      option.setAttribute('aria-checked', String(option === choice));
      option.tabIndex = option === choice ? 0 : -1;
    }
  }

  choices.forEach((choice, index) => {
    choice.addEventListener('click', () => select(choice));
    choice.addEventListener('keydown', event => {
      const positions = {
        ArrowLeft: index + 1, ArrowRight: index - 1, ArrowDown: index + 1,
        ArrowUp: index - 1, Home: 0, End: choices.length - 1
      };
      if (!Object.hasOwn(positions, event.key)) return;
      event.preventDefault();
      select(choices[(positions[event.key] + choices.length) % choices.length]);
      selected.focus();
    });
  });

  function stage(name, title) {
    clearTimeout(toastTimer);
    byId('toast').textContent = '';
    dialog.classList.toggle('waiting', name === 'waiting');
    sections.forEach(section => { section.hidden = section.id !== name; });
    heading.textContent = title;
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('.reading').scrollTop = 0;
    const focusTarget = name === 'intention' ? byId('ready-btn') : heading;
    focusTarget.focus({ preventScroll: true });
  }

  function loadDivan() {
    if (window.HAFEZ_DB?.length) return Promise.resolve(true);
    if (!databaseRequest) {
      databaseRequest = new Promise(resolve => {
        const script = document.createElement('script');
        const finish = success => {
          script.remove();
          databaseRequest = null;
          resolve(success);
        };
        script.src = 'js/hafez-database.js';
        script.onload = () => finish(Boolean(window.HAFEZ_DB?.length));
        script.onerror = () => finish(false);
        document.head.append(script);
      });
    }
    return databaseRequest;
  }

  function reveal() {
    const attempt = ++sequence;
    const category = selected.dataset.category;
    const delay = current ? 480 : 850;
    current = null;
    stage('waiting', 'فال تو در راه است…');
    const ready = category === 'hafez' ? loadDivan() : true;
    revealTimer = setTimeout(async () => {
      const loaded = await ready;
      if (attempt !== sequence || !dialog.open) return;
      const fortune = category === 'hafez'
        ? loaded && window.HafezEngine?.pick()
        : window.YaldaFortunes?.pickFortune(category);
      if (!fortune) {
        stage('error', 'فال باز نشد');
        return;
      }
      current = fortune;
      byId('result-title').hidden = category === 'hafez' && fortune.text.startsWith(fortune.title);
      byId('result-title').textContent = fortune.title;
      byId('result-body').textContent = fortune.text;
      byId('result-interpretation').textContent = fortune.interpretation;
      byId('result-closing').textContent = fortune.closing;
      stage('result', fortune.label);
    }, systemMotion.matches || byId('motion').checked ? 0 : delay);
  }

  byId('start-btn').onclick = () => {
    stage('intention', 'نیت کن');
    if (selected.dataset.category === 'hafez') loadDivan();
  };
  byId('settings').onclick = () => stage('settings-view', 'تنظیمات');
  byId('info').onclick = () => stage('help', 'راهنمای فال');
  byId('large').onchange = event => dialog.classList.toggle('large', event.target.checked);
  byId('motion').onchange = event => document.body.classList.toggle('still', event.target.checked);
  byId('ready-btn').onclick = byId('new-btn').onclick = byId('retry').onclick = reveal;
  byId('close-btn').onclick = byId('home-btn').onclick = () => dialog.close();
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  dialog.onclose = () => {
    sequence++;
    current = null;
    clearTimeout(revealTimer);
    clearTimeout(toastTimer);
  };

  async function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {}
    }
    const previous = document.activeElement;
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;opacity:0;inset:0;pointer-events:none';
    dialog.append(field);
    field.select();
    try { return document.execCommand('copy'); }
    catch { return false; }
    finally {
      field.remove();
      previous?.focus({ preventScroll: true });
    }
  }

  async function exportFortune(share) {
    const fortune = current;
    if (!fortune) return;
    const title = fortune.category === 'hafez' ? fortune.label : `${fortune.label} — ${fortune.title}`;
    const text = [title, fortune.text, `تفسیر: ${fortune.interpretation}`, fortune.closing].join('\n\n');
    if (share && navigator.share) {
      try {
        await navigator.share({ title: 'یلدا گلس', text });
        return;
      } catch (error) {
        if (error.name === 'AbortError' || current !== fortune) return;
      }
    }
    const copied = await copy(text);
    if (current !== fortune) return;
    const notice = byId('toast');
    notice.textContent = copied
      ? (share ? 'متن فال برای اشتراک کپی شد' : 'متن فال کپی شد')
      : 'کپی انجام نشد؛ متن را دستی انتخاب کن.';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { notice.textContent = ''; }, 2400);
  }

  byId('copy-btn').onclick = () => exportFortune(false);
  byId('share-btn').onclick = () => exportFortune(true);
})();
