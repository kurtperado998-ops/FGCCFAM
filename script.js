/**
 * FGCC Media Master Suite - Core Engine
 * Manages 16 interactive modules with persistent LocalStorage
 */

const keys = {
    vol: 'fgcc_vol',
    ser: 'fgcc_ser',
    wsh: 'fgcc_wsh',
    bh: 'fgcc_bh',
    pre: 'fgcc_pre',
    verse: 'fgcc_verse',
    alt: 'fgcc_alt',
    pj: 'fgcc_pj',
    kf: 'fgcc_kf',
    cc: 'fgcc_cc',
    ai: 'fgcc_ai',
    gr: 'fgcc_gr',
    notes: 'fgcc_notes',
    tf: 'fgcc_tf',
    ed: 'fgcc_ed',
    stats: 'fgcc_stats',
    personal: 'fgcc_personal',
    links: 'fgcc_links',
    logs: 'fgcc_logs',
    ann: 'fgcc_ann',
    money: 'fgcc_money'
};

const nkjvVerses = [
    { t: "For I know the thoughts that I think toward you, says the LORD, thoughts of peace and not of evil, to give you a future and a hope.", r: "Jeremiah 29:11 NKJV" },
    { t: "I can do all things through Christ who strengthens me.", r: "Philippians 4:13 NKJV" },
    { t: "And we know that all things work together for good to those who love God, to those who are the called according to His purpose.", r: "Romans 8:28 NKJV" },
    { t: "Trust in the LORD with all your heart, And lean not on your own understanding;", r: "Proverbs 3:5 NKJV" },
    { t: "In all your ways acknowledge Him, And He shall direct your paths.", r: "Proverbs 3:6 NKJV" },
    { t: "Fear not, for I am with you; Be not dismayed, for I am your God. I will strengthen you, Yes, I will help you, I will uphold you with My righteous right hand.", r: "Isaiah 41:10 NKJV" },
    { t: "The LORD is my shepherd; I shall not want.", r: "Psalm 23:1 NKJV" },
    { t: "But those who wait on the LORD Shall renew their strength; They shall mount up with wings like eagles, They shall run and not be weary, They shall walk and not faint.", r: "Isaiah 40:31 NKJV" },
    { t: "Be anxious for nothing, but in everything by prayer and supplication, with thanksgiving, let your requests be made known to God;", r: "Philippians 4:6 NKJV" },
    { t: "And the peace of God, which surpasses all understanding, will guard your hearts and minds through Christ Jesus.", r: "Philippians 4:7 NKJV" },
    { t: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.", r: "2 Timothy 1:7 NKJV" },
    { t: "If God is for us, who can be against us?", r: "Romans 8:31 NKJV" },
    { t: "The name of the LORD is a strong tower; The righteous run to it and are safe.", r: "Proverbs 18:10 NKJV" },
    { t: "I have hidden Your word in my heart, That I might not sin against You.", r: "Psalm 119:11 NKJV" },
    { t: "This is the day the LORD has made; We will rejoice and be glad in it.", r: "Psalm 118:24 NKJV" },
    { t: "Whatever you do, do it heartily, as to the Lord and not to men,", r: "Colossians 3:23 NKJV" },
    { t: "Let your light so shine before men, that they may see your good works and glorify your Father in heaven.", r: "Matthew 5:16 NKJV" },
    { t: "Commit your way to the LORD, Trust also in Him, And He shall bring it to pass.", r: "Psalm 37:5 NKJV" },
    { t: "The LORD is my light and my salvation; Whom shall I fear? The LORD is the strength of my life; Of whom shall I be afraid?", r: "Psalm 27:1 NKJV" },
    { t: "Greater is He who is in you than he who is in the world.", r: "1 John 4:4 NKJV" },
    { t: "Every word of God is pure; He is a shield to those who put their trust in Him.", r: "Proverbs 30:5 NKJV" },
    { t: "Cast your burden on the LORD, And He shall sustain you; He shall never permit the righteous to be moved.", r: "Psalm 55:22 NKJV" },
    { t: "Peace I leave with you, My peace I give to you; not as the world gives do I give to you. Let not your heart be troubled, neither let it be afraid.", r: "John 14:27 NKJV" },
    { t: "He who dwells in the secret place of the Most High Shall abide under the shadow of the Almighty.", r: "Psalm 91:1 NKJV" },
    { t: "Your word is a lamp to my feet And a light to my path.", r: "Psalm 119:105 NKJV" },
    { t: "But seek first the kingdom of God and His righteousness, and all these things shall be added to you.", r: "Matthew 6:33 NKJV" },
    { t: "Being confident of this very thing, that He who has begun a good work in you will complete it until the day of Jesus Christ;", r: "Philippians 1:6 NKJV" },
    { t: "God is our refuge and strength, A very present help in trouble.", r: "Psalm 46:1 NKJV" },
    { t: "Delight yourself also in the LORD, And He shall give you the desires of your heart.", r: "Psalm 37:4 NKJV" },
    { t: "Wait on the LORD; Be of good courage, And He shall strengthen your heart; Wait, I say, on the LORD!", r: "Psalm 27:14 NKJV" }
];

// --- Helpers (Defined early to avoid hoisting issues) ---
const getDB = (k, def = []) => JSON.parse(localStorage.getItem(k)) || def;
const setDB = (k, d) => localStorage.setItem(k, JSON.stringify(d));
const val = (id) => {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
};
const clear = (...ids) => ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
});
const addBtn = (id, fn) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', fn);
};
const pushDB = (k, o) => { let db = getDB(k); db.push(o); setDB(k, db); };

if (!localStorage.getItem(keys.kf)) setDB(keys.kf, {raw: [], edit: [], rev: [], final: []});

document.addEventListener('DOMContentLoaded', () => {
    // Clock/Date
    const updateTime = () => {
        const opts = { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        document.getElementById('current-date').textContent = new Date().toLocaleString('en-US', opts);
    };
    updateTime(); setInterval(updateTime, 1000);

    // Dynamic Background Interaction
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        document.body.style.setProperty('--mouse-x', `${x}%`);
        document.body.style.setProperty('--mouse-y', `${y}%`);
    });

    renderAll();
    initListeners();

    // Notepad Auto-save (Safe initialization)
    const notepad = document.getElementById('ms-notepad');
    if (notepad) {
        notepad.value = localStorage.getItem(keys.notes) || '';
        notepad.addEventListener('input', (e) => localStorage.setItem(keys.notes, e.target.value));
    }
});

function renderAll() {
    renderVol(); renderSer(); renderWsh();
    renderBH(); renderPre(); renderVerse(); renderAlt();
    renderPJ(); renderKF(); renderCC(); renderAI();
    renderGR(); renderTF(); renderED(); renderStats(); renderPersonal();
    renderLinks(); startEGRCountdown(); logVisit();
    renderAnn(); renderMoney();
}

function logVisit() {
    let logs = getDB(keys.logs);
    const time = new Date().toLocaleString();
    const platform = navigator.platform;
    const browser = navigator.userAgent.split(') ')[1] || 'Unknown';
    logs.unshift({ time, platform, browser });
    setDB(keys.logs, logs.slice(0, 100)); // Keep last 100 visits
}

function initListeners() {

    addBtn('add-vol-btn', () => {
        const p = val('vol-pos'), n = val('vol-name'); if(!n) return;
        pushDB(keys.vol, {pos: p, name: n}); clear('vol-name'); renderVol();
    });
    addBtn('add-ser-btn', () => {
        const s = val('ser-spk'), t = val('ser-tl'); if(!s) return;
        pushDB(keys.ser, {spk: s, tl: t}); clear('ser-spk','ser-tl'); renderSer();
    });
    addBtn('add-wsh-btn', () => {
        const s = val('wsh-song'); if(!s) return;
        pushDB(keys.wsh, s); clear('wsh-song'); renderWsh();
    });
    addBtn('add-bh-btn', () => {
        const p = val('bh-plat'), s = val('bh-stat'); if(!s) return;
        pushDB(keys.bh, {p, s}); clear('bh-stat'); renderBH();
    });
    addBtn('add-pre-btn', () => {
        const t = val('pre-task'); if(!t) return;
        pushDB(keys.pre, {t, done: false}); clear('pre-task'); renderPre();
    });
    addBtn('get-v-btn', () => {
        const rand = nkjvVerses[Math.floor(Math.random() * nkjvVerses.length)];
        setDB(keys.verse, rand);
        renderVerse();
    });
    addBtn('add-alt-btn', () => {
        const m = val('alt-msg'), l = val('alt-lv'); if(!m) return;
        window.addAlt(m, l); clear('alt-msg');
    });

    window.addAlt = (msg, level) => {
        const db = getDB(keys.alt);
        db.unshift({ msg, level, time: Date.now() });
        setDB(keys.alt, db);
        renderAlt();

        // Card Pulse on new Critical alerts
        if (level === 'crit') {
            const card = document.getElementById('alerts-card');
            card.classList.add('pulse-card');
            setTimeout(() => card.classList.remove('pulse-card'), 5000);
        }
    };

    // Auto-clear logic (every 60s)
    setInterval(() => {
        const db = getDB(keys.alt);
        const filtered = db.filter(a => {
            if (a.level === 'crit') return true; // Never auto-clear critical
            const age = (Date.now() - a.time) / 1000 / 60; // in minutes
            return age < 10;
        });
        if (filtered.length !== db.length) { setDB(keys.alt, filtered); renderAlt(); }
    }, 60000);

    // Media Production
    addBtn('add-pj-btn', () => {
        const t = val('pj-title'), g = val('pj-tag'); if(!t) return;
        pushDB(keys.pj, {t, g: g || 'Project'}); clear('pj-title','pj-tag'); renderPJ();
    });
    addBtn('add-kf-btn', () => {
        const s = val('kf-stage'), t = val('kf-title'); if(!t) return;
        let db = getDB(keys.kf); db[s].push(t); setDB(keys.kf, db); clear('kf-title'); renderKF();
    });
    addBtn('add-cc-btn', () => {
        const d = val('cc-date'), t = val('cc-title'); if(!t) return;
        pushDB(keys.cc, {d: d || 'TBD', t}); clear('cc-date','cc-title'); renderCC();
    });
    addBtn('add-ai-btn', () => {
        const p = val('ai-pri'), t = val('ai-text'); if(!t) return;
        pushDB(keys.ai, {p, t, done: false}); clear('ai-text'); renderAI();
    });
    addBtn('add-gr-btn', () => {
        const i = val('gr-item'); if(!i) return;
        pushDB(keys.gr, {i, ok: false}); clear('gr-item'); renderGR();
    });
    addBtn('add-tf-btn', () => {
        const n = val('tf-name'), m = val('tf-msg'); if(!m) return;
        let db = getDB(keys.tf); db.unshift({n: n || 'Anon', m, time: new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}); setDB(keys.tf, db); clear('tf-msg'); renderTF();
    });
    addBtn('add-ed-btn', () => {
        const i = val('ed-icon'), t = val('ed-title'); if(!t) return;
        pushDB(keys.ed, {i, t}); clear('ed-title'); renderED();
    });

    addBtn('add-st-btn', () => {
        const p = val('st-plat'), m = val('st-met'), v = val('st-val'); if(!m) return;
        pushDB(keys.stats, {p, m, v: v || 0}); clear('st-met','st-val'); renderStats();
    });

    addBtn('add-pt-btn', () => {
        const p = val('pt-pri'), t = val('pt-text'); if(!t) return;
        pushDB(keys.personal, {p, t, done: false}); clear('pt-text'); renderPersonal();
    });

    addBtn('add-lib-btn', () => {
        const n = val('lib-name'), u = val('lib-url'); if(!u) return;
        pushDB(keys.links, {n: n || 'Resource', u: u.startsWith('http') ? u : 'https://'+u}); 
        clear('lib-name', 'lib-url'); renderLinks();
    });

    // Sidebar Toggles
    const sb = document.getElementById('sidebar');
    const ov = document.getElementById('sidebar-overlay');
    if (sb && ov) {
        addBtn('open-sidebar', () => { sb.classList.add('show'); ov.classList.add('show'); });
        addBtn('close-sidebar', () => { sb.classList.remove('show'); ov.classList.remove('show'); });
        addBtn('sidebar-overlay', () => { sb.classList.remove('show'); ov.classList.remove('show'); });
    }

    // Sidebar Content Listeners
    addBtn('add-ann-btn', () => {
        const t = val('side-ann'); if(!t) return;
        pushDB(keys.ann, { t, time: new Date().toLocaleDateString() }); 
        clear('side-ann'); renderAnn();
    });

    addBtn('add-money-btn', () => {
        const type = val('money-type'), desc = val('money-desc'), amt = parseFloat(val('money-amt'));
        if(!desc || isNaN(amt)) return;
        pushDB(keys.money, { type, desc, amt, date: new Date().toLocaleDateString() });
        clear('money-desc', 'money-amt'); renderMoney();
    });
}

// Global simple safety helper
function safeSet(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
}

// --- End of Helpers ---


function renderVol() {
    safeSet('vol-container', getDB(keys.vol).map((v, i) => `
        <div class="list-item"><span><span class="badge badge-Low">${v.pos}</span> &nbsp; ${v.name}</span><i class="fa-solid fa-xmark del" onclick="del('vol', ${i})"></i></div>
    `).join(''));
}

function renderSer() {
    safeSet('ser-container', getDB(keys.ser).map((s, i) => `
        <div class="list-item"><span><strong>${s.spk}</strong>: ${s.tl}</span><i class="fa-solid fa-xmark del" onclick="del('ser', ${i})"></i></div>
    `).join(''));
}

function renderWsh() {
    safeSet('wsh-container', getDB(keys.wsh).map((w, i) => `
        <div class="list-item"><span><i class="fa-solid fa-music" style="font-size:0.7rem; opacity:0.5;"></i> &nbsp; ${w}</span><i class="fa-solid fa-xmark del" onclick="del('wsh', ${i})"></i></div>
    `).join(''));
}

function renderBH() {
    safeSet('bh-container', getDB(keys.bh).map((b, i) => `
        <div class="list-item"><span><strong>${b.p}</strong>: ${b.s}</span><i class="fa-solid fa-xmark del" onclick="del('bh', ${i})"></i></div>
    `).join(''));
}

function renderPre() {
    safeSet('pre-container', getDB(keys.pre).map((p, i) => `
        <div class="list-item" style="cursor:pointer" onclick="tog('pre', ${i}, 'done')">
            <span><i class="fa-regular ${p.done?'fa-square-check':'fa-square'}"></i> &nbsp; <span style="${p.done?'text-decoration:line-through;opacity:0.5':''}">${p.t}</span></span>
            <i class="fa-solid fa-xmark del" onclick="event.stopPropagation(); del('pre', ${i})"></i>
        </div>
    `).join(''));
}

function renderVerse() {
    const v = JSON.parse(localStorage.getItem(keys.verse)) || nkjvVerses[0];
    safeSet('verse-container', `
        <div class="verse-card" style="padding: 1.5rem; text-align: center; background: rgba(16, 185, 129, 0.05); border-radius: 12px; border: 1px dashed rgba(16, 185, 129, 0.2);">
            <p style="font-size: 1.1rem; line-height: 1.6; font-style: italic; color: var(--text-primary); margin-bottom: 1rem;">"${v.t}"</p>
            <span style="font-weight: 700; color: var(--accent-main); font-size: 0.85rem; letter-spacing: 1px;">- ${v.r}</span>
        </div>
    `);
}

function renderAlt() {
    const db = getDB(keys.alt);
    safeSet('alt-container', db.map((a, i) => `
        <div class="alt-item alt-${a.level || 'info'}">
            <div style="display:flex; align-items:center; gap:0.6rem;">
                <i class="fa-solid ${a.level === 'crit' ? 'fa-triangle-exclamation' : a.level === 'warn' ? 'fa-circle-exclamation' : 'fa-circle-info'}"></i>
                <span style="font-size:0.85rem; font-weight:600;">${a.msg}</span>
            </div>
            <i class="fa-solid fa-check del" onclick="del('alt', ${i})" style="color:var(--text-secondary); opacity:0.6; cursor:pointer;"></i>
        </div>
    `).join('') || '<p style="font-size:0.75rem; text-align:center; color:var(--text-secondary); margin-top:1rem;">No active alerts.</p>');
}

function renderPJ() {
    safeSet('pj-container', getDB(keys.pj).map((p, i) => `
        <div class="project-item" style="margin-bottom:0.5rem; display:flex; justify-content:space-between; align-items:center; background:var(--bg-color); padding:0.75rem; border-radius:8px; border:1px solid var(--border-color);">
            <div class="p-info"><h3>${p.t}</h3><p>${p.g}</p></div>
            <i class="fa-solid fa-trash del" onclick="del('pj', ${i})"></i>
        </div>
    `).join(''));
}

function renderKF() {
    const db = getDB(keys.kf);
    const map = (s) => db[s].map((t, i) => `<div class="k-card"><span>${t}</span><i class="fa-solid fa-xmark del" onclick="delKF('${s}', ${i})"></i></div>`).join('');
    safeSet('kf-raw', map('raw'));
    safeSet('kf-edit', map('edit'));
    safeSet('kf-rev', map('rev'));
    safeSet('kf-final', map('final'));
}

function renderCC() {
    safeSet('cc-container', getDB(keys.cc).map((c, i) => `
        <div class="list-item"><span><strong>${c.d}</strong>: ${c.t}</span><i class="fa-solid fa-xmark del" onclick="del('cc', ${i})"></i></div>
    `).join(''));
}

function renderAI() {
    safeSet('ai-container', getDB(keys.ai).map((a, i) => `
        <div class="list-item" onclick="tog('ai', ${i}, 'done')" style="cursor:pointer">
            <span><span class="badge badge-${a.p}">${a.p[0]}</span> &nbsp; <span style="${a.done?'text-decoration:line-through;opacity:0.5':''}">${a.t}</span></span>
            <i class="fa-solid fa-xmark del" onclick="event.stopPropagation(); del('ai', ${i})"></i>
        </div>
    `).join(''));
}

function renderGR() {
    safeSet('gr-container', getDB(keys.gr).map((g, i) => `
        <div class="list-item" onclick="tog('gr', ${i}, 'ok')" style="cursor:pointer">
            <span><i class="fa-solid ${g.ok?'fa-check-circle':'fa-circle-notch'}" style="color:${g.ok?'var(--accent-main)':'var(--text-secondary)'}"></i> &nbsp; ${g.i}</span>
            <i class="fa-solid fa-xmark del" onclick="event.stopPropagation(); del('gr', ${i})"></i>
        </div>
    `).join(''));
}

function renderTF() {
    safeSet('tf-container', getDB(keys.tf).map((f, i) => `
        <div class="msg-item" style="padding:0.5rem; background:rgba(255,255,255,0.02); border-radius:6px; margin-bottom:0.4rem;">
            <div style="display:flex; justify-content:space-between; font-size:0.65rem; color:var(--accent-main); margin-bottom:0.2rem;">
                <strong>${f.n}</strong> <span>${f.time} <i class="fa-solid fa-xmark del" onclick="del('tf', ${i})" style="margin-left:5px"></i></span>
            </div>
            <div style="font-size:0.8rem;">${f.m}</div>
        </div>
    `).join(''));
}

function renderED() {
    safeSet('ed-container', `<div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem">` + getDB(keys.ed).map((e, i) => `
        <div style="background:var(--bg-color); border:1px solid var(--border-color); padding:0.5rem; border-radius:6px; display:flex; align-items:center; gap:0.5rem;">
            <i class="fa-solid ${e.i}" style="color:var(--accent-main)"></i>
            <span style="font-size:0.75rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${e.t}</span>
            <i class="fa-solid fa-circle-xmark del" style="margin-left:auto" onclick="del('ed', ${i})"></i>
        </div>
    `).join('') + `</div>`);
}

function renderLinks() {
    safeSet('links-container', getDB(keys.links).map((l, i) => `
        <a href="${l.u}" target="_blank" class="link-chip">
            <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.6rem;"></i> ${l.n}
            <i class="fa-solid fa-xmark" style="margin-left:5px; cursor:pointer;" onclick="event.preventDefault(); del('links', ${i});"></i>
        </a>
    `).join('') || '<p style="font-size:0.7rem; color:var(--text-secondary);">No links added.</p>');
}

function startEGRCountdown() {
    const target = new Date('April 30, 2026 00:00:00').getTime();
    const tick = () => {
        const dist = target - Date.now();
        const display = document.getElementById('egr-display-hero');
        if (!display) return;
        if (dist < 0) { display.innerHTML = "<h3>EGR IS LIVE!</h3>"; return; }
        const d = Math.floor(dist / (1000 * 60 * 60 * 24));
        const h = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((dist % (1000 * 60)) / 1000);
        safeSet('egr-display-hero', `
            <div class="egr-unit"><span class="egr-val">${d}</span><span class="egr-lab">Days</span></div>
            <div class="egr-unit"><span class="egr-val">${h}</span><span class="egr-lab">Hrs</span></div>
            <div class="egr-unit"><span class="egr-val">${m}</span><span class="egr-lab">Min</span></div>
            <div class="egr-unit"><span class="egr-val">${s}</span><span class="egr-lab">Sec</span></div>
        `);
    };
    tick(); setInterval(tick, 1000);
}

function renderStats() {
    safeSet('stats-container', getDB(keys.stats).map((s, i) => `
        <div class="list-item">
            <span><strong>${s.p}</strong>: ${s.m} <span style="color:var(--accent-main); font-weight:700; margin-left:5px;">${s.v}</span></span>
            <i class="fa-solid fa-xmark del" onclick="del('stats', ${i})"></i>
        </div>
    `).join(''));
}

function renderPersonal() {
    safeSet('personal-container', getDB(keys.personal).map((p, i) => `
        <div class="list-item" onclick="tog('personal', ${i}, 'done')" style="cursor:pointer">
            <span><span class="badge badge-${p.p}">${p.p[0]}</span> &nbsp; <span style="${p.done?'text-decoration:line-through;opacity:0.5':''}">${p.t}</span></span>
            <i class="fa-solid fa-xmark del" onclick="event.stopPropagation(); del('personal', ${i})"></i>
        </div>
    `).join(''));
}



function renderAnn() {
    safeSet('ann-container', getDB(keys.ann).map((a, i) => `
        <div class="list-item" style="font-size:0.8rem; margin-bottom:0.5rem; background:rgba(255,255,255,0.02); padding:0.6rem; border-radius:6px;">
            <div style="color:var(--accent-main); font-size:0.6rem; margin-bottom:0.2rem;">${a.time}</div>
            <div style="display:flex; justify-content:space-between;">
                <span>${a.t}</span>
                <i class="fa-solid fa-trash del" onclick="del('ann', ${i})" style="font-size:0.7rem;"></i>
            </div>
        </div>
    `).reverse().join('') || '<p style="font-size:0.7rem; opacity:0.5; text-align:center;">No announcements.</p>');
}

function renderMoney() {
    const db = getDB(keys.money);
    const total = db.reduce((acc, curr) => curr.type === 'in' ? acc + curr.amt : acc - curr.amt, 0);
    const totalEl = document.getElementById('money-total');
    if (totalEl) totalEl.textContent = `₱ ${total.toLocaleString(undefined, {minimumFractionDigits: 2})}`;
    
    safeSet('money-container', db.map((m, i) => `
        <div class="money-item">
            <div>
                <span class="${m.type === 'in' ? 'money-in' : 'money-out'}" style="font-weight:700;">${m.type === 'in' ? '+' : '-'} ₱${m.amt}</span>
                <div style="font-size:0.65rem; opacity:0.6;">${m.desc}</div>
            </div>
            <i class="fa-solid fa-xmark del" onclick="del('money', ${i})" style="font-size:0.65rem;"></i>
        </div>
    `).reverse().join(''));
}

// Window actions
window.del = (k, i) => { let db = getDB(keys[k]); db.splice(i, 1); setDB(keys[k], db); renderAll(); };
window.delKF = (s, i) => { let db = getDB(keys.kf); db[s].splice(i, 1); setDB(keys.kf, db); renderKF(); };
window.tog = (k, i, prop) => { let db = getDB(keys[k]); db[i][prop] = !db[i][prop]; setDB(keys[k], db); renderAll(); };
