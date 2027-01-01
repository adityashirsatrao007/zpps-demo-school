// Turns school.mjs into the finished site in docs/.  Run: node build.mjs   (needs only Node.js)
import { writeFileSync, mkdirSync } from 'fs';
import { school as S } from './school.mjs';
import { hero } from './tools/art.mjs';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PAGES = ['index', 'about', 'activities', 'notices', 'admission'];
const UI = {
  mr: { html: 'mr', nav: ['मुख्यपृष्ठ', 'शाळेविषयी', 'उपक्रम', 'सूचना', 'प्रवेश व संपर्क'], other: 'English', menu: 'मेनू', skip: 'मुख्य मजकुराकडे जा',
    demo: 'नमुना संकेतस्थळ : ही शाळा, नावे आणि माहिती काल्पनिक आहे.', admit: 'प्रवेशाची माहिती', seeNotices: 'सूचना पाहा', thought: 'आजचा सुविचार', notices: 'सूचना फलक', all: 'सर्व सूचना', posted: 'दिनांक',
    life: 'शाळेतले दिवस', allPics: 'सर्व छायाचित्रे', tables: 'बोलकी भिंत : पाढे', tablesSub: 'आकडा निवडा आणि पाढा मोठ्याने म्हणा.', tableOf: 'चा पाढा', join: 'आपल्या मुलाचे नाव नोंदवायचे आहे?', visit: 'शाळेची वेळ', free: 'शाळेत मोफत',
    about: 'शाळेविषयी', msg: 'मुख्याध्यापिकांचे मनोगत', fac: 'शाळेतील सुविधा', staff: 'आमचे शिक्षक', smc: 'शाळा व्यवस्थापन समिती', acts: 'उपक्रम आणि छायाचित्रे', actsSub: 'मोठे पाहण्यासाठी चित्रावर टॅप करा.', cal: 'येणारे कार्यक्रम', noticesSub: 'प्रत्येक सूचना व्हॉट्सॲपवर गावाच्या ग्रुपमध्ये पाठवता येते.', share: 'व्हॉट्सॲपवर पाठवा',
    adm: 'प्रवेश', docs: 'लागणारी कागदपत्रे', faq: 'नेहमी विचारले जाणारे प्रश्न', contact: 'संपर्क', ask: 'शाळेला विचारा', fName: 'आपले नाव', fClass: 'मुलाची इयत्ता', fMsg: 'आपला प्रश्न', send: 'व्हॉट्सॲपवर पाठवा', fNote: 'बटण दाबल्यावर व्हॉट्सॲप उघडेल. ही माहिती संकेतस्थळावर साठवली जात नाही.', addr: 'पत्ता', phone: 'फोन', email: 'ईमेल', map: 'नकाशावर पाहा', udise: 'यू-डायस क्र.', close: 'बंद करा', prev: 'मागील', next: 'पुढील', hello: 'नमस्कार', lost: 'हे पान सापडले नाही', home: 'मुख्यपृष्ठावर जा' },
  en: { html: 'en', nav: ['Home', 'About', 'Activities', 'Notices', 'Admission & contact'], other: 'मराठी', menu: 'Menu', skip: 'Skip to content',
    demo: 'Sample website: this school, its people and its details are made up.', admit: 'How to join', seeNotices: 'See notices', thought: 'Thought for the day', notices: 'Notice board', all: 'All notices', posted: 'Posted',
    life: 'Days at school', allPics: 'All pictures', tables: 'The talking wall: times tables', tablesSub: 'Pick a number and say its table out loud.', tableOf: 'times table', join: 'Want to enrol your child?', visit: 'School hours', free: 'Free at our school',
    about: 'About the school', msg: 'From the headmistress', fac: 'What the school has', staff: 'Our teachers', smc: 'School Management Committee', acts: 'Activities and pictures', actsSub: 'Tap a picture to see it larger.', cal: 'Coming up', noticesSub: 'Any notice can be sent to the village group on WhatsApp.', share: 'Send on WhatsApp',
    adm: 'Admission', docs: 'Documents to bring', faq: 'Common questions', contact: 'Contact', ask: 'Ask the school', fName: 'Your name', fClass: 'Child’s class', fMsg: 'Your question', send: 'Send on WhatsApp', fNote: 'This opens WhatsApp. Nothing you type is stored on this website.', addr: 'Address', phone: 'Phone', email: 'Email', map: 'Open in Maps', udise: 'UDISE no.', close: 'Close', prev: 'Previous', next: 'Next', hello: 'Hello', lost: 'This page could not be found', home: 'Go to the home page' },
};
const num = (v, l) => l === 'mr' ? String(v).replace(/\d/g, d => '०१२३४५६७८९'[d]) : String(v);
const MON = { mr: ['जानेवारी','फेब्रुवारी','मार्च','एप्रिल','मे','जून','जुलै','ऑगस्ट','सप्टेंबर','ऑक्टोबर','नोव्हेंबर','डिसेंबर'], en: ['January','February','March','April','May','June','July','August','September','October','November','December'] };
const date = (iso, l) => { const [y, m, d] = iso.split('-').map(Number); return `${num(d, l)} ${MON[l][m - 1]} ${num(y, l)}`; };
const logo = `<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#1f5fa8"/><circle cx="24" cy="20" r="7" fill="#f6b21b"/><path d="M24 7v3M13 11l2 2.500M35 11l-2 2.500M9 20h3.500M35.500 20H39" stroke="#f6b21b" stroke-width="2.500" stroke-linecap="round"/><path d="M24 29q-7-5-15-3v11q8-2 15 3 7-5 15-3V26q-8-2-15 3z" fill="#fff"/><path d="M24 29v11" stroke="#1f5fa8" stroke-width="1.500"/></svg>`;
const LET = { mr: 'अ आ इ ई उ ऊ ए ऐ ओ औ अं अः क ख ग घ च छ ज झ ट ठ ड ढ ण त थ द ध न'.split(' '), en: 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z'.split(' ') };

function page(l, id, main) {
  const u = UI[l], i = PAGES.indexOf(id), up = l === 'en' ? '../' : '', file = id === 'index' ? '' : id + '.html';
  const other = l === 'mr' ? 'en/' + file : '../' + file;
  const title = id === 'index' ? `${S.name[l]} | ${S.place[l]}` : `${i < 0 ? u.lost : u.nav[i]} | ${S.name[l]}`;
  const abs = S.siteUrl + (l === 'en' ? 'en/' : '');
  return `<!DOCTYPE html>
<html lang="${u.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(S.tagline[l])}">
${S.demo ? '<meta name="robots" content="noindex">\n' : ''}${id === '404' ? `<base href="${S.siteUrl}">\n` : `<link rel="canonical" href="${abs + file}">
<link rel="alternate" hreflang="mr" href="${S.siteUrl + file}">
<link rel="alternate" hreflang="en" href="${S.siteUrl}en/${file}">
`}<meta property="og:title" content="${esc(S.name[l])}">
<meta property="og:description" content="${esc(S.tagline[l])}">
<meta property="og:image" content="${S.siteUrl}img/share.jpg">
<meta property="og:url" content="${abs + file}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1f5fa8">
<link rel="icon" href="${up}assets/icon.svg" type="image/svg+xml">
<link rel="preload" href="${up}assets/fonts/${l === 'mr' ? 'shala-sign-devanagari' : 'shala-sign-latin'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}assets/site.css">
</head>
<body>
<a class="skip" href="#main">${u.skip}</a>
${S.demo ? `<p class="demo">${u.demo}</p>` : ''}
<header class="top"><div class="wrap">
<a class="brand" href="./">${logo}<span><b>${esc(S.name[l])}</b><small>${esc(S.place[l])}</small></span></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">${u.menu}</button>
<nav id="nav">${PAGES.map((p, n) => `<a href="${p === 'index' ? './' : p + '.html'}"${p === id ? ' aria-current="page"' : ''}>${u.nav[n]}</a>`).join('')}</nav>
<a class="lang" href="${other}" lang="${l === 'mr' ? 'en' : 'mr'}" hreflang="${l === 'mr' ? 'en' : 'mr'}">${u.other}</a>
</div></header>
<main id="main">${main}</main>
<footer><div class="wrap foot">
<div><b class="foot-name">${esc(S.name[l])}</b><p>${esc(S.contact.address[l])}</p></div>
<div><p>${u.phone}: ${phone(l)}</p><p>${u.email}: ${esc(S.contact.email)}</p><p>${u.udise}: ${esc(S.contact.udise)}</p></div>
<nav aria-label="${u.menu}">${PAGES.map((p, n) => `<a href="${p === 'index' ? './' : p + '.html'}">${u.nav[n]}</a>`).join('')}</nav>
</div></footer>
<script src="${up}assets/site.js" defer></script>
</body>
</html>
`;
}
const phone = l => S.demo ? num(S.contact.phone, l) : `<a href="tel:${S.contact.phone.replace(/[^\d+]/g, '')}">${num(S.contact.phone, l)}</a>`;
const img = (l, f, alt, w = 1200, h = 900, lazy = true) => `<img src="${l === 'en' ? '../' : ''}img/${f}.jpg" alt="${esc(alt)}" width="${w}" height="${h}"${lazy ? ' loading="lazy"' : ''}>`;
const pic = (l, [f, c]) => `<figure><a class="pic" href="${l === 'en' ? '../' : ''}img/${f}.jpg" data-cap="${esc(c[l])}">${img(l, f, '')}<figcaption>${esc(c[l])}</figcaption></a></figure>`;
const dialog = u => `<dialog class="box" aria-label="${u.acts}"><img alt=""><p></p><div><button type="button" data-go="-1">${u.prev}</button><button type="button" data-go="1">${u.next}</button><button type="button" data-close>${u.close}</button></div></dialog>`;
const hours = l => `<table class="hours"><tbody>${S.timings.map(([a, b]) => `<tr><th scope="row">${a[l]}</th><td>${b[l]}</td></tr>`).join('')}</tbody></table>`;
const frieze = l => `<div class="frieze" aria-hidden="true">${LET[l].map(x => `<span>${x}</span>`).join('')}</div>`;
const head = (h, p = '') => `<div class="phead"><div class="wrap"><h1>${h}</h1>${p ? `<p>${p}</p>` : ''}</div></div>`;

const views = {
  index: (l, u) => `
<section class="hero"><div class="wrap"><h1>${esc(S.name[l])}</h1><p>${esc(S.tagline[l])}</p><div class="btns"><a class="btn" href="admission.html">${u.admit}</a><a class="btn alt" href="notices.html">${u.seeNotices}</a></div></div>${hero(S.board[l][0], S.board[l][1])}</section>
${frieze(l)}
<section class="wrap today">
<div class="board" data-thoughts="${esc(JSON.stringify(S.thoughts.map(x => x[l])))}"><p class="board-date" data-today></p><h2>${u.thought}</h2><p class="chalk">${esc(S.thoughts[1][l])}</p></div>
<div class="nlist"><h2>${u.notices}</h2><ul>${S.notices.slice(0, 3).map(n => `<li><a href="notices.html#${n.id}">${esc(n.title[l])}</a><time datetime="${n.date}">${date(n.date, l)}</time></li>`).join('')}</ul><a class="more" href="notices.html">${u.all}</a></div>
</section>
<section class="facts"><dl class="wrap">${S.facts.map(([v, k]) => `<div><dt>${k[l]}</dt><dd>${v[l]}</dd></div>`).join('')}</dl></section>
<section class="wrap life"><div class="row"><h2>${u.life}</h2><a class="more" href="activities.html">${u.allPics}</a></div><div class="trio">${S.gallery.slice(0, 3).map(g => pic(l, g)).join('')}</div></section>
<section class="tables"><div class="wrap"><div><h2>${u.tables}</h2><p>${u.tablesSub}</p><div class="tiles" role="group" aria-label="${u.tables}">${Array.from({ length: 19 }, (_, i) => `<button type="button" data-n="${i + 2}" aria-pressed="${i === 0}">${num(i + 2, l)}</button>`).join('')}</div></div>
<ol class="sum" aria-live="polite">${Array.from({ length: 10 }, (_, i) => `<li>${num(2, l)} × ${num(i + 1, l)} = <b>${num(2 * (i + 1), l)}</b></li>`).join('')}</ol></div></section>
<section class="wrap join"><div><h2>${u.join}</h2><p>${esc(S.admission.intro[l])}</p><a class="btn" href="admission.html">${u.admit}</a></div><div><h3>${u.visit}</h3>${hours(l)}</div></section>
${dialog(u)}`,
  about: (l, u) => `${head(u.about)}
<section class="wrap split"><div class="prose">${S.about.intro.map(p => `<p>${esc(p[l])}</p>`).join('')}</div>${img(l, 'school', S.gallery.at(-1)[1][l], 1200, 900, false)}</section>
<section class="tint"><div class="wrap msg">${img(l, 'staff-1', '', 400, 400)}<div><h2>${u.msg}</h2><blockquote>${esc(S.about.message[l])}</blockquote><p>${esc(S.about.messageBy[l])}</p></div></div></section>
<section class="wrap"><h2>${u.fac}</h2><dl class="fac">${S.facilities.map(([a, b]) => `<div><dt>${a[l]}</dt><dd>${b[l]}</dd></div>`).join('')}</dl></section>
<section class="wrap"><h2>${u.staff}</h2><ul class="staff">${S.staff.map(([f, n, r]) => `<li>${img(l, f, '', 400, 400)}<b>${esc(n[l])}</b><span>${esc(r[l])}</span></li>`).join('')}</ul></section>
<section class="wrap smc"><h2>${u.smc}</h2><p>${esc(S.smc[l])}</p></section>`,
  activities: (l, u) => `${head(u.acts, u.actsSub)}<section class="wrap"><div class="gal">${S.gallery.map(g => pic(l, g)).join('')}</div></section>${dialog(u)}`,
  notices: (l, u) => `${head(u.notices, u.noticesSub)}<section class="wrap ngrid"><div>${S.notices.map(n => {
    const text = `*${n.title[l]}*\n${n.body[l]}\n\n${S.name[l]}\n${S.siteUrl}${l === 'en' ? 'en/' : ''}notices.html#${n.id}`;
    return `<article class="notice" id="${n.id}"><time datetime="${n.date}">${u.posted}: ${date(n.date, l)}</time><h2>${esc(n.title[l])}</h2><p>${esc(n.body[l])}</p><a class="wa" href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">${u.share}</a></article>`; }).join('')}</div>
<aside><h2>${u.cal}</h2><table class="cal"><tbody>${S.calendar.map(([d, e]) => `<tr><th scope="row">${d[l]}</th><td>${esc(e[l])}</td></tr>`).join('')}</tbody></table></aside></section>`,
  admission: (l, u) => { const A = S.admission, c = S.contact; return `${head(u.adm, esc(A.intro[l]))}
<section class="wrap"><ol class="steps">${A.steps.map(([a, b]) => `<li><h2>${a[l]}</h2><p>${b[l]}</p></li>`).join('')}</ol></section>
<section class="wrap two"><div><h2>${u.docs}</h2><ul class="ticks">${A.documents.map(d => `<li>${d[l]}</li>`).join('')}</ul></div><div class="free"><h2>${u.free}</h2><ul>${A.free.map(d => `<li>${d[l]}</li>`).join('')}</ul></div></section>
<section class="wrap faq"><h2>${u.faq}</h2>${A.faq.map(([q, a]) => `<details><summary>${q[l]}</summary><p>${a[l]}</p></details>`).join('')}</section>
<section class="tint" id="contact"><div class="wrap two"><div><h2>${u.contact}</h2><dl class="cont"><dt>${u.addr}</dt><dd>${esc(c.address[l])}${c.mapUrl ? `<br><a href="${esc(c.mapUrl)}">${u.map}</a>` : ''}</dd><dt>${u.phone}</dt><dd>${phone(l)}</dd><dt>${u.email}</dt><dd>${esc(c.email)}</dd></dl><h3>${u.visit}</h3>${hours(l)}</div>
<form class="ask" data-wa="${esc(c.whatsapp)}" data-hello="${u.hello}"><h2>${u.ask}</h2><label>${u.fName}<input name="name" autocomplete="name" required></label><label>${u.fClass}<select name="cls">${[1, 2, 3, 4, 5].map(n => `<option>${num(n, l)}</option>`).join('')}</select></label><label>${u.fMsg}<textarea name="msg" rows="3" required></textarea></label><button class="btn">${u.send}</button><p class="fine">${u.fNote}</p></form></div></section>`; },
};
for (const l of ['mr', 'en']) {
  const dir = new URL(`docs/${l === 'en' ? 'en/' : ''}`, import.meta.url); mkdirSync(dir, { recursive: true });
  for (const p of PAGES) writeFileSync(new URL(p + '.html', dir), page(l, p, views[p](l, UI[l])));
}
writeFileSync(new URL('docs/404.html', import.meta.url), page('mr', '404', `${head(UI.mr.lost, UI.en.lost)}<section class="wrap"><a class="btn" href="./">${UI.mr.home}</a></section>`));
writeFileSync(new URL('docs/assets/icon.svg', import.meta.url), logo.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));
writeFileSync(new URL('docs/.nojekyll', import.meta.url), '');
console.log('Built', S.name.en);
