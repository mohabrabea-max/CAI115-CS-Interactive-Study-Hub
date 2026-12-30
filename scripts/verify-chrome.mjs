import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const DESKTOP_HTML = 'C:\\Users\\PC\\OneDrive\\Desktop\\CAI115-CS-Study-Hub\\CAI115-CS-Interactive-Study-Hub.html';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9234;
const TARGET_URL = 'file:///' + DESKTOP_HTML.replace(/\\/g, '/');

if (!fs.existsSync(DESKTOP_HTML)) {
  throw new Error(`Missing Desktop HTML: ${DESKTOP_HTML}`);
}

const userDataDir = path.join(process.env.TEMP || 'C:\\Temp', `cai115-verify-${Date.now()}`);
fs.mkdirSync(userDataDir, { recursive: true });

const chrome = spawn(
  CHROME_PATH,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${userDataDir}`,
    `--remote-debugging-port=${PORT}`,
    'about:blank',
  ],
  { stdio: 'ignore' }
);

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForDevTools() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      if (r.ok) return r.json();
    } catch {}
    await sleep(200);
  }
  throw new Error('Chrome DevTools failed to start.');
}

async function run() {
  const targets = await waitForDevTools();
  const page = targets.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.onopen = res;
    ws.onerror = rej;
  });

  let nextId = 1;
  const pending = new Map();
  const consoleErrors = [];
  const pageErrors = [];

  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      consoleErrors.push(msg.params.args.map((a) => a.value ?? a.description).join(' '));
    } else if (msg.method === 'Runtime.exceptionThrown') {
      pageErrors.push(msg.params.exceptionDetails.text);
    }
  };

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  const evalJs = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
    return r.result.value;
  };

  const checkOverflow = async (label) => {
    const res = await evalJs(`(() => {
      const main = document.querySelector('main');
      return {
        docScrollW: document.documentElement.scrollWidth,
        innerW: window.innerWidth,
        mainScrollW: main ? main.scrollWidth : 0,
        mainClientW: main ? main.clientWidth : 0,
      };
    })()`);
    const ok = res.docScrollW <= res.innerW && res.mainScrollW <= res.mainClientW + 1;
    console.log(`[${ok ? 'OK' : 'OVERFLOW'}] ${label}: doc=${res.docScrollW}/${res.innerW}, main=${res.mainScrollW}/${res.mainClientW}`);
    if (!ok) throw new Error(`Horizontal overflow on ${label}`);
  };

  const clickText = async (substr) => {
    const ok = await evalJs(`(() => {
      const btns = Array.from(document.querySelectorAll('button'));
      const found = btns.find(b => b.innerText && b.innerText.includes(${JSON.stringify(substr)}));
      if (!found) return false;
      found.click();
      return true;
    })()`);
    await sleep(350);
    return ok;
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: TARGET_URL });
  await sleep(1200);

  await checkOverflow('Desktop Dashboard');

  // === REAL MOUSE-WHEEL SCROLL TEST ===
  const scrollBefore = await evalJs(`document.querySelector('main').scrollTop`);
  const scrollableRange = await evalJs(`(() => { const m = document.querySelector('main'); return m.scrollHeight - m.clientHeight; })()`);
  console.log(`[INFO] main scrollTop before wheel: ${scrollBefore}, scrollable range: ${scrollableRange}px`);
  await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY: 500 });
  await sleep(250);
  await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY: 500 });
  await sleep(350);
  const scrollAfterDown = await evalJs(`document.querySelector('main').scrollTop`);
  console.log(`[${scrollAfterDown > 150 ? 'OK' : 'FAIL'}] Real CDP mouseWheel DOWN -> main.scrollTop=${scrollAfterDown}`);
  if (scrollAfterDown <= 150) throw new Error(`Mouse wheel DOWN failed! main.scrollTop=${scrollAfterDown}`);

  await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY: -1200 });
  await sleep(350);
  const scrollAfterUp = await evalJs(`document.querySelector('main').scrollTop`);
  console.log(`[${scrollAfterUp < scrollAfterDown ? 'OK' : 'FAIL'}] Real CDP mouseWheel UP -> main.scrollTop=${scrollAfterUp}`);
  if (scrollAfterUp >= scrollAfterDown) throw new Error(`Mouse wheel UP failed! scrollAfterUp=${scrollAfterUp}`);

  // Verify Drawer Open & Close
  const openedDrawer = await clickText('القائمة');
  console.log(`[${openedDrawer ? 'OK' : 'FAIL'}] Sidebar drawer opened: ${openedDrawer}`);
  await evalJs(`document.querySelector('button[aria-label="Close sidebar drawer"]')?.click()`);
  await sleep(250);

  const clickSidebar = async (substr) => {
    const ok = await evalJs(`(() => {
      const btns = Array.from(document.querySelectorAll('aside button'));
      const found = btns.find(b => b.innerText && b.innerText.includes(${JSON.stringify(substr)}));
      if (!found) return false;
      found.click();
      return true;
    })()`);
    await sleep(350);
    return ok;
  };

  // Verify Module 9 Animated CPU SVG
  await clickText('القائمة');
  await clickSidebar('09');
  await sleep(300);
  await clickText('المحاكي التفاعلي');
  const hasCpuSvg = await evalJs(`!!document.querySelector('svg #cpuGlow')`);
  console.log(`[${hasCpuSvg ? 'OK' : 'FAIL'}] Animated CPU Instruction Cycle SVG: ${hasCpuSvg}`);
  if (!hasCpuSvg) throw new Error('CPU animated SVG missing!');
  await checkOverflow('Desktop Module 9 CPU Sim');

  // Verify Module 13 Animated Logic Gates SVG
  await clickText('القائمة');
  await clickSidebar('13');
  await sleep(300);
  await clickText('المحاكي التفاعلي');
  const hasLedSvg = await evalJs(`!!document.querySelector('svg #ledGlow')`);
  console.log(`[${hasLedSvg ? 'OK' : 'FAIL'}] Animated Logic Gates LED SVG: ${hasLedSvg}`);
  if (!hasLedSvg) throw new Error('Logic animated SVG missing!');
  await checkOverflow('Desktop Module 13 Logic Sim');

  // Verify C++ Compiler Live Output
  await clickText('الرجوع للرئيسية');
  await clickText('كومبايلر C++');
  await checkOverflow('Desktop C++ Playground');
  const compilerOut = await evalJs(`document.querySelector('pre')?.innerText ?? ''`);
  if (!compilerOut.includes('Welcome to CAI115')) throw new Error(`Unexpected C++ output: ${compilerOut}`);
  console.log(`[OK] C++ Playground stdout verified`);

  // Verify Number Systems Converter
  await clickText('الرجوع للرئيسية');
  await clickText('مختبر التحويلات');
  const convOk = await evalJs(`document.body.innerText.includes('10011.1')`);
  if (!convOk) throw new Error('Number Systems converter missing 10011.1');
  console.log(`[OK] Number Systems Converter verified`);

  // Verify Module 5 Quiz filter pill "الكويزات" (Quiz 3 official bank)
  await clickText('القائمة');
  await clickSidebar('05');
  await sleep(300);
  await clickText('اختبار');
  await sleep(300);
  const hasQuizFilter = await evalJs(`document.body.innerText.includes('الكويزات')`);
  console.log(`[${hasQuizFilter ? 'OK' : 'FAIL'}] Module 5 Quiz filter pill "الكويزات": ${hasQuizFilter}`);
  if (!hasQuizFilter) throw new Error('Module 5 missing Official Quizzes filter pill!');

  // Verify Module 7 Study Notes include <cmath>, Prototypes, Default Parameters & Overloading
  await clickText('القائمة');
  await clickSidebar('07');
  await sleep(300);
  const mod7NotesCheck = await evalJs(`(() => {
    const t = document.body.innerText;
    return {
      hasCmath: t.includes('<cmath>'),
      hasPrototypes: t.includes('Prototype') || t.includes('Prototypes'),
      hasDefaults: t.includes('Default Parameters'),
      hasOverloading: t.includes('Overloading'),
    };
  })()`);
  console.log(`[${Object.values(mod7NotesCheck).every(Boolean) ? 'OK' : 'FAIL'}] Module 7 Drive upgrade check:`, mod7NotesCheck);
  if (!Object.values(mod7NotesCheck).every(Boolean)) {
    throw new Error('Module 7 missing Drive Lec 8/Lab 09 topics: ' + JSON.stringify(mod7NotesCheck));
  }

  // Verify Module 7 Quiz (q7-1 self-contained codeSnippet, zero raw backticks, zero 'سؤال الأسبوع 13')
  await clickText('اختبار');
  await sleep(300);
  const mod7QuizCheck = await evalJs(`(() => {
    const preTexts = Array.from(document.querySelectorAll('pre')).map(p => p.innerText).join('\\n');
    const bodyText = document.body.innerText;
    return {
      hasUpdateDef: preTexts.includes('void update(int a, int& b)'),
      hasOldRef: bodyText.includes('سؤال الأسبوع 13'),
      hasBacktick: bodyText.includes('\`'),
    };
  })()`);
  console.log(`[${mod7QuizCheck.hasUpdateDef && !mod7QuizCheck.hasOldRef && !mod7QuizCheck.hasBacktick ? 'OK' : 'FAIL'}] Module 7 Quiz check:`, mod7QuizCheck);
  if (!mod7QuizCheck.hasUpdateDef) throw new Error('Module 7 q7-1 missing void update(int a, int& b) codeSnippet!');
  if (mod7QuizCheck.hasOldRef) throw new Error('Module 7 q7-1 still mentions سؤال الأسبوع 13!');
  if (mod7QuizCheck.hasBacktick) throw new Error('Module 7 Quiz contains raw backtick character!');
  await checkOverflow('Desktop Module 7 Quiz');

  // Verify Live 40-Question C++ Mastery Exam has 40 distinct questions (0 duplicates!)
  await clickText('الرجوع للرئيسية');
  await clickText('امتحانات ومقالي');
  await sleep(300);
  const clicked40 = await evalJs(`(() => {
    const btn40 = Array.from(document.querySelectorAll('button')).find(b => b.innerText.trim() === '40');
    if (btn40) { btn40.click(); return true; }
    return false;
  })()`);
  await sleep(200);
  const clickedStart = await evalJs(`(() => {
    const h3 = Array.from(document.querySelectorAll('h3')).find(el => el.innerText.trim() === 'C++ Mastery');
    const card = h3 ? h3.closest('div.rounded-2xl') : null;
    const startBtn = card ? card.querySelector('button') : null;
    if (startBtn) { startBtn.click(); return true; }
    return false;
  })()`);
  if (!clicked40 || !clickedStart) {
    const dbg = await evalJs(`({ btns: Array.from(document.querySelectorAll('button')).slice(0, 20).map(b => b.innerText.trim().slice(0, 30)), h3s: Array.from(document.querySelectorAll('h3')).map(h => h.innerText.trim().slice(0, 30)) })`);
    throw new Error('Could not start 40-Q C++ Mastery exam: ' + JSON.stringify({ clicked40, clickedStart, dbg }));
  }
  await sleep(500);
  const examDupCheck = await evalJs(`(() => {
    const qHeaders = Array.from(document.querySelectorAll('span')).filter(s => /^Question \\d+$/.test(s.innerText.trim()));
    const texts = qHeaders.map(h => {
      const card = h.closest('div.rounded-2xl');
      if (!card) return '';
      const pre = card.querySelector('pre')?.innerText?.replace(/\\s+/g, ' ').trim() || '';
      const prompt = card.querySelector('div.font-bold')?.innerText?.replace(/\\s+/g, ' ').trim() || '';
      return prompt + '||' + pre;
    });
    const unique = new Set(texts);
    return { total: texts.length, uniqueCount: unique.size };
  })()`);
  console.log(`[${examDupCheck.total === 40 && examDupCheck.uniqueCount === 40 ? 'OK' : 'FAIL'}] Live 40-Q C++ Mastery Exam dedup check:`, examDupCheck);
  if (examDupCheck.total !== 40 || examDupCheck.uniqueCount !== 40) {
    throw new Error(`Expected 40 unique exam questions, got ${examDupCheck.uniqueCount}/${examDupCheck.total}`);
  }
  await checkOverflow('Desktop 40-Q C++ Mastery Exam');

  // Verify Mobile 390x844
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await clickText('إنهاء');
  await sleep(200);
  await clickText('الرجوع للرئيسية');
  await sleep(300);
  await checkOverflow('Mobile Dashboard');
  await clickText('كومبايلر C++');
  await checkOverflow('Mobile C++ Playground');
  await clickText('الرجوع للرئيسية');
  await clickText('مختبر التحويلات');
  await checkOverflow('Mobile Number Systems Converter');
  await clickText('القائمة');
  await clickSidebar('07');
  await sleep(250);
  await clickText('اختبار');
  await sleep(250);
  await checkOverflow('Mobile Module 7 Quiz');

  console.log(`Console errors: ${consoleErrors.length}, Page errors: ${pageErrors.length}`);
  if (consoleErrors.length || pageErrors.length) {
    console.error({ consoleErrors, pageErrors });
    throw new Error('Runtime errors detected!');
  }
  console.log('ALL WHEEL-SCROLL, ANIMATION, DESKTOP & MOBILE CHECKS PASSED!');
  ws.close();
}

run()
  .catch((err) => {
    console.error('VERIFY FAILED:', err);
    process.exitCode = 1;
  })
  .finally(() => {
    try {
      chrome.kill();
    } catch {}
    setTimeout(() => {
      try {
        fs.rmSync(userDataDir, { recursive: true, force: true });
      } catch {}
      process.exit(process.exitCode ?? 0);
    }, 300);
  });
