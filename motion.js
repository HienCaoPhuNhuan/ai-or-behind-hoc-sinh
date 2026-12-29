/* Progressive enhancement: no external dependencies, no student data sent anywhere. */
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const make = (tag, cls, txt) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (txt != null) el.textContent = txt;
    return el;
  };
  const KEY = 'aob-study-v2';
  const load = () => {
    try {
      const x = JSON.parse(localStorage.getItem(KEY) || '{}');
      return { completed: Array.isArray(x?.completed) ? x.completed.filter(v => /^0[1-8]$/.test(v)) : [], last: /^0[1-8]$/.test(x?.last || '') ? x.last : '' };
    } catch { return { completed: [], last: '' }; }
  };
  const state = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
  const main = $('main');
  if (!main) return;
  if (main.classList.contains('home')) {
    const summary = $('.study-summary');
    if (summary) {
      const count = new Set(state.completed).size;
      const label = make('span', '', 'Đã đánh dấu hoàn thành ' + count + '/8 bài');
      const meter = make('div', 'course-progress');
      meter.setAttribute('role', 'progressbar');
      meter.setAttribute('aria-label', 'Số bài đã đánh dấu hoàn thành');
      meter.setAttribute('aria-valuemin', '0');
      meter.setAttribute('aria-valuemax', '8');
      meter.setAttribute('aria-valuenow', String(count));
      const fill = make('span');
      fill.style.width = (count / 8 * 100) + '%';
      meter.append(fill);
      summary.append(label, meter);
      if (state.last) {
        const resume = make('a', 'resume-link', 'Mở lại bài ' + state.last);
        resume.href = 'bai-' + state.last + '.html';
        summary.append(resume);
      }
      summary.hidden = false;
    }
    $$('.lesson-card[data-lesson]').forEach(card => {
      if (state.completed.includes(card.dataset.lesson)) {
        card.classList.add('is-complete');
        const marker = make('span', 'done-mark', '✓ Đã hoàn thành');
        card.insertBefore(marker, $('.card-bottom', card));
      }
    });
    return;
  }
  const article = $('.prose'), intro = $('.lesson-intro'), aside = $('.lesson-grid aside');
  if (!article || !intro || !aside) return;
  const id = main.dataset.lesson;
  if (/^0[1-8]$/.test(id)) { state.last = id; save(); }

  const allLinks = $$('a[href^="#"]', aside);
  const items = allLinks.map(link => {
    let target = null;
    try { target = document.getElementById(decodeURIComponent(link.hash.slice(1))); } catch {}
    return { link, target };
  }).filter(x => x.target);
  const toggle = make('button', 'toc-toggle', 'Mục lục bài học');
  toggle.type = 'button';
  toggle.setAttribute('aria-controls', 'toc-links');
  const linksBox = make('div', 'toc-links');
  linksBox.id = 'toc-links';
  allLinks.forEach(link => linksBox.append(link));
  aside.append(toggle, linksBox);
  aside.classList.add('toc-ready');
  const compact = matchMedia('(max-width:700px)');
  function setToc(open) {
    toggle.setAttribute('aria-expanded', String(open));
    linksBox.hidden = !open;
  }
  setToc(!compact.matches);
  const syncToc = () => setToc(!compact.matches);
  if (compact.addEventListener) compact.addEventListener('change', syncToc);
  else if (compact.addListener) compact.addListener(syncToc);
  toggle.addEventListener('click', () => setToc(linksBox.hidden));
  allLinks.forEach(link => link.addEventListener('click', () => { if (compact.matches) setToc(false); }));

  const tools = make('div', 'reading-tools');
  const label = make('span', 'progress-label', 'Tiến độ đọc: 0%');
  const complete = make('button', 'completion-control');
  complete.type = 'button';
  function renderComplete() {
    const done = state.completed.includes(id);
    complete.textContent = done ? '✓ Đã hoàn thành (bấm để bỏ đánh dấu)' : 'Đánh dấu đã hoàn thành';
    complete.setAttribute('aria-pressed', String(done));
  }
  renderComplete();
  complete.addEventListener('click', () => {
    if (state.completed.includes(id)) state.completed = state.completed.filter(x => x !== id);
    else if (/^0[1-8]$/.test(id)) state.completed.push(id);
    save();
    renderComplete();
  });
  tools.append(label, complete);
  intro.append(tools);

  const header = $('header');
  const progress = make('div', 'reading-progress');
  progress.setAttribute('role', 'progressbar');
  progress.setAttribute('aria-label', 'Tiến độ cuộn bài đọc');
  progress.setAttribute('aria-valuemin', '0');
  progress.setAttribute('aria-valuemax', '100');
  progress.setAttribute('aria-valuenow', '0');
  const bar = make('span');
  progress.append(bar);
  header.append(progress);
  const top = make('button', 'top-link', '↑');
  top.type = 'button';
  top.title = 'Về đầu trang';
  top.setAttribute('aria-label', 'Về đầu trang');
  top.hidden = true;
  top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }));
  document.body.append(top);

  // Only style existing explicit examples/cautions, never infer a correct answer.
  let inQuiz = false;
  Array.from(article.children).forEach(el => {
    if (el.matches('h2')) inQuiz = /luyện tập|đề luyện|đề thi|câu hỏi/i.test(el.textContent);
    if (el.matches('p:not(.question)') && !inQuiz) {
      const t = el.textContent.trim();
      if (/^(ví dụ|tình huống)(\s|:|\d)/i.test(t)) el.classList.add('example-callout');
      else if (/^(lưu ý|cảnh báo|chú ý|quan trọng)(\s|:)/i.test(t)) el.classList.add('caution-callout');
    }
  });

  let raf = 0, active = null;
  function update() {
    raf = 0;
    const rect = article.getBoundingClientRect();
    const offset = header.offsetHeight + 18;
    const distance = Math.max(1, rect.height - (innerHeight - offset));
    const percent = Math.round(Math.max(0, Math.min(1, (offset - rect.top) / distance)) * 100);
    bar.style.width = percent + '%';
    label.textContent = 'Tiến độ đọc: ' + percent + '%';
    progress.setAttribute('aria-valuenow', String(percent));
    top.hidden = scrollY < 500;
    let current = items[0] || null;
    for (const item of items) if (item.target.getBoundingClientRect().top <= offset + 24) current = item;
    if (current !== active) {
      if (active) active.link.removeAttribute('aria-current');
      if (current) {
        current.link.setAttribute('aria-current', 'location');
        if (current.target.getBoundingClientRect().top > 0) {
          current.target.classList.remove('section-arrived');
          requestAnimationFrame(() => current.target.classList.add('section-arrived'));
        }
      }
      active = current;
    }
  }
  function schedule() { if (!raf) raf = requestAnimationFrame(update); }
  addEventListener('scroll', schedule, { passive:true });
  addEventListener('resize', schedule, { passive:true });
  addEventListener('hashchange', schedule);
  update();
})();
