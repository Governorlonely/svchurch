const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.join(__dirname,'../..');
const siteDir=path.join(__dirname,'..');

const LEGAL_CHECKS=[
  'Местная религиозная организация Церковь христиан веры евангельской (пятидесятников) «Сила Воскресения» г. Казани',
  '420133, Республика Татарстан',
  'ул. Академика Лаврентьева, д.17',
  'ИНН 1657115440 ОГРН 1121600004855',
  'Свидетельство о государственной регистрации некоммерческой организации № 1611011715 выдано Управлением Министерства Юстиции Российской Федерации по Республике Татарстан 19.09.2012г.',
  '+79272494466',
  'sila.voskresenia@yandex.ru',
  'Политика обработки персональных данных'
];
const YOHC_LEGAL_CHECKS=[
  'Местная религиозная организация Церковь христиан веры евангельской (пятидесятников) «Йошкар-Олинский Христианский Центр» 424032, Республика Марий Эл, г.Йошкар-Ола, ул.Мира, д. 2',
  'ИНН 1215041048 ОГРН 1021200009632',
  'Политика обработки персональных данных'
];
const CONSENT_TEXT='Даю согласие на обработку моих персональных данных.';
const POLICY_HREF='/Politika-svchurch-Kazan.pdf';
const YOHC_POLICY_HREF='/Politika-YOHC.pdf';

for(const pdfPath of [
  path.join(root,'Politika-svchurch-Kazan.pdf'),
  path.join(siteDir,'Politika-svchurch-Kazan.pdf'),
  path.join(root,'Politika-YOHC.pdf'),
  path.join(siteDir,'Politika-YOHC.pdf')
]){
  assert(fs.existsSync(pdfPath),'Missing PDF: '+pdfPath);
  assert(fs.statSync(pdfPath).size>100000,'PDF unexpectedly small: '+pdfPath);
}

const app={innerHTML:'',querySelector:()=>({value:''})};
const ctx={document:{getElementById:()=>app,querySelector:()=>({classList:{remove(){}}}),addEventListener(){}},window:{addEventListener(){},scrollTo(){}},location:{hash:'#/'},console};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(siteDir,'app.js'),'utf8'),ctx);

for(const route of ['','locations','city/0','city/1','city/2','about','beliefs','courses','course/0','events','sermons','resources','children/0','children/1','donate','donate/0','donate/1','donate/2','donate/3','question/1/team','privacy','legal']){
  ctx.location.hash='#/'+route;
  vm.runInContext('render()',ctx);
  assert(app.innerHTML.length>200,route);
  console.log('OK',route||'home');
}

ctx.location.hash='#/city/0';vm.runInContext('render()',ctx);
for(const x of ['ЙОХЦ','ул. Мира, 2','11:00','Александр Викторов','https://vk.ru/yoccenter','children/0','donate/0'])assert(app.innerHTML.includes(x),x);

ctx.location.hash='#/city/1';vm.runInContext('render()',ctx);
for(const x of ['Академика Лаврентьева, 17','10:00, 12:00 и 18:00','Сергей Горохов','question/1/team','donate/1'])assert(app.innerHTML.includes(x),x);

ctx.location.hash='#/donate/2';vm.runInContext('render()',ctx);
assert(!app.innerHTML.includes('href="https://qr.nspk.ru/'));

ctx.location.hash='#/about';vm.runInContext('render()',ctx);
for(const x of ['about-intro-grid','about-pastors','purpose-grid','vision-card','mission-card','about-values','Место любви','Место вдохновения','Место роста','Проповедовать послание веры'])assert(app.innerHTML.includes(x),x);

ctx.location.hash='#/privacy';vm.runInContext('render()',ctx);
for(const x of ['152-ФЗ','1657115440','1121600004855','1611011715','sila.voskresenia@yandex.ru',POLICY_HREF])assert(app.innerHTML.includes(x),'Missing in #/privacy: '+x);

ctx.location.hash='#/legal';vm.runInContext('render()',ctx);
for(const x of ['1657115440','1121600004855','1611011715','+79272494466','sila.voskresenia@yandex.ru',POLICY_HREF,'1215041048','1021200009632',YOHC_POLICY_HREF])assert(app.innerHTML.includes(x),'Missing in #/legal: '+x);

for(const formRoute of ['','question','question/1/team']){
  ctx.location.hash='#/'+formRoute;vm.runInContext('render()',ctx);
  assert(app.innerHTML.includes('<input type="checkbox" name="consent" required'),'Missing required consent checkbox on #/'+formRoute);
  assert(app.innerHTML.includes(CONSENT_TEXT),'Missing consent text on #/'+formRoute);
  assert(app.innerHTML.includes(POLICY_HREF),'Missing policy PDF link on #/'+formRoute);
}

const shell=fs.readFileSync(path.join(siteDir,'shell.html'),'utf8');
for(const x of LEGAL_CHECKS)assert(shell.includes(x),'Missing legal string in shell.html footer: '+x);

ctx.location.hash='#/';vm.runInContext('render()',ctx);
assert(app.innerHTML.includes('href="#/about">Узнать нас ближе</a>')&&!app.innerHTML.includes('class="textlink" href="#/about"'),'Узнать нас ближе must be a button');

for(const route of ['','locations','city/0','city/1','city/2','about','beliefs','courses','course/0','events','sermons','resources','children/0','children/1','donate','donate/0','donate/1','donate/2','donate/3','question/1/team','privacy','legal']){
  ctx.location.hash='#/'+route;vm.runInContext('render()',ctx);
  for(const bad of ['✳','✴','↗','▶','icon-ne','11.8 4.2','M14 42L42 14','href="/now','href="#/now','now.html','href="/yohc','href="#/yohc','yohc.html','href="/yola','href="#/yola','yola.html']){
    assert(!shell.includes(bad)&&!app.innerHTML.includes(bad),'Forbidden symbol/link on '+(route||'home')+': '+bad);
  }
}

/* Kazan /now checks */
const nowShell=fs.readFileSync(path.join(siteDir,'now-shell.html'),'utf8');
for(const x of [
  'Рады, что ты',
  'Ты у нас впервые?',
  'Давайте знакомиться',
  'assets/welcome-slide.jpg',
  '10 января (вс) в 14:00',
  'Лаврентьева, 17Б, 3 этаж',
  'Найти свой следующий шаг',
  'Наши социальные сети',
  'https://vk.ru/svchurch',
  'https://max.ru/join/eJNuptBO5_vV8uZXIui1ZoSwsvQ7LwKe2GDDfEVkF1A',
  'https://t.me/svchurchkazan',
  'https://rutube.ru/channel/76571906/',
  'https://www.youtube.com/channel/UCNl_qndWWCwbVViJs8qrhLw',
  POLICY_HREF,
  ...LEGAL_CHECKS
])assert(nowShell.includes(x),'Missing in now-shell: '+x);

const sheetBody={innerHTML:'',scrollTop:0},modalEl={classList:{add(){},remove(){}},setAttribute(){}},backEl={classList:{toggle(){}}};
const nowCtx={document:{body:{style:{}},getElementById:id=>id==='now-modal'?modalEl:id==='sheet-body'?sheetBody:id==='sheet-back'?backEl:null,addEventListener(){}},window:{sessionStorage:{getItem:()=>null,setItem(){}},addEventListener(){}},location:{hash:'',pathname:'/now/',search:'?utm_medium=nfc_tag'},history:{pushState(){}},encodeURIComponent,console};
vm.createContext(nowCtx);
vm.runInContext(fs.readFileSync(path.join(siteDir,'now.js'),'utf8'),nowCtx);

const FORM_VIEWS=['new','meet','prayer','christ','question'];
for(const [view,checks] of [
  ['steps',['Нужна молитва','Прийти на богослужение','Хочу следовать за Христом','Задать вопрос','Пожертвовать']],
  ['new',['Ты у нас впервые?','Telegram','WhatsApp','MAX']],
  ['meet',['Welcome встреча','10 января (вс) в 14:00','Лаврентьева, 17Б, 3 этаж']],
  ['prayer',['Нужна молитва','Поделитесь вашей молитвенной просьбой']],
  ['service',['Добро пожаловать в церковь «Сила Воскресения»!','1,5 часа','Академика Лаврентьева, 17','10:00','12:00','18:00','Построить маршрут','3–6 лет','7–13 лет','14–16 лет — подростковая группа','комната для мам и малышей']],
  ['christ',['Хочу следовать за Христом','Расскажите о своём решении']],
  ['question',['Задать вопрос','Ваш вопрос']],
  ['give',['Пожертвовать','https://qr.nspk.ru/AS1A000R97OGB5H48LFBICOUO4T2S1J8?type=01&bank=100000000111&crc=5547']]
]){
  vm.runInContext(`openSheet('${view}','steps')`,nowCtx);
  for(const c of checks)assert(sheetBody.innerHTML.includes(c),`Missing "${c}" in /now view ${view}`);
  if(FORM_VIEWS.includes(view)){
    assert(sheetBody.innerHTML.includes('<input type="checkbox" name="consent" required'),`Missing required consent checkbox in /now#${view}`);
    assert(!sheetBody.innerHTML.includes('name="consent" required checked'),`Consent checkbox must NOT be pre-checked in /now#${view}`);
    assert(sheetBody.innerHTML.includes(CONSENT_TEXT),`Missing consent text in /now#${view}`);
    assert(sheetBody.innerHTML.includes(POLICY_HREF),`Missing policy PDF link in /now#${view}`);
  }
  for(const bad of ['✳','✴','↗','▶'])assert(!nowShell.includes(bad)&&!sheetBody.innerHTML.includes(bad),'Emoji/arrow in /now: '+bad);
  console.log('OK /now#'+view);
}

/* Yoshkar-Ola /yohc checks */
const yohcShell=fs.readFileSync(path.join(siteDir,'yohc-shell.html'),'utf8');
for(const forbidden of ['logo.png','Сила Воскресения','Лаврентьева','1657115440',POLICY_HREF,'href="/now']){
  assert(!yohcShell.includes(forbidden),'Forbidden Kazan branding/link in yohc-shell: '+forbidden);
}
for(const x of [
  'Йошкар-Олинский',
  'христианский центр',
  'Йошкар-Ола',
  'Рады, что ты',
  'Ты у нас впервые?',
  'Давайте знакомиться',
  'assets/welcome-slide-yola.jpg',
  '14 января (вс) в 14:00',
  'ул. Мира, 2',
  'Найти свой следующий шаг',
  'Наши социальные сети',
  'https://vk.ru/yoccenter',
  'https://rutube.ru/channel/25806339/',
  YOHC_POLICY_HREF,
  ...YOHC_LEGAL_CHECKS
])assert(yohcShell.includes(x),'Missing in yohc-shell: '+x);

const yohcBody={innerHTML:'',scrollTop:0},yohcModal={classList:{add(){},remove(){}},setAttribute(){}},yohcBack={classList:{toggle(){}}};
const yohcCtx={document:{body:{style:{}},getElementById:id=>id==='now-modal'?yohcModal:id==='sheet-body'?yohcBody:id==='sheet-back'?yohcBack:null,addEventListener(){}},window:{sessionStorage:{getItem:()=>null,setItem(){}},addEventListener(){}},location:{hash:'',pathname:'/yohc/',search:'?utm_medium=nfc_tag'},history:{pushState(){}},encodeURIComponent,console};
vm.createContext(yohcCtx);
vm.runInContext(fs.readFileSync(path.join(siteDir,'yohc.js'),'utf8'),yohcCtx);

for(const [view,checks] of [
  ['steps',['Нужна молитва','Прийти на богослужение','Хочу следовать за Христом','Задать вопрос','Пожертвовать']],
  ['new',['Ты у нас впервые?','Telegram','WhatsApp','MAX']],
  ['meet',['Welcome встреча','14 января (вс) в 14:00','ул. Мира, 2']],
  ['prayer',['Нужна молитва','Поделитесь вашей молитвенной просьбой']],
  ['service',['Добро пожаловать в «Йошкар-Олинский христианский центр»!','1,5 часа','г. Йошкар-Ола, ул. Мира, 2','11:00','Построить маршрут','3–7 лет','7–11 лет','11–15 лет — подростковая группа']],
  ['christ',['Хочу следовать за Христом','Расскажите о своём решении']],
  ['question',['Задать вопрос','Ваш вопрос']],
  ['give',['Пожертвовать','Йошкар-Олинский христианский центр','https://qr.nspk.ru/AS1A006BU00VGA3B80B9L95BL423VRI6?type=01&bank=100000000020&crc=8B7F']]
]){
  vm.runInContext(`openSheet('${view}','steps')`,yohcCtx);
  for(const c of checks)assert(yohcBody.innerHTML.includes(c),`Missing "${c}" in /yohc view ${view}`);
  for(const forbidden of ['Сила Воскресения','Лаврентьева','AS1A000R97OGB5H48LFBICOUO4T2S1J8',POLICY_HREF]){
    assert(!yohcBody.innerHTML.includes(forbidden),`Forbidden Kazan data "${forbidden}" in /yohc view ${view}`);
  }
  if(FORM_VIEWS.includes(view)){
    assert(yohcBody.innerHTML.includes('<input type="checkbox" name="consent" required'),`Missing required consent checkbox in /yohc#${view}`);
    assert(!yohcBody.innerHTML.includes('name="consent" required checked'),`Consent checkbox must NOT be pre-checked in /yohc#${view}`);
    assert(yohcBody.innerHTML.includes(CONSENT_TEXT),`Missing consent text in /yohc#${view}`);
    assert(yohcBody.innerHTML.includes(YOHC_POLICY_HREF),`Missing YOHC policy PDF link in /yohc#${view}`);
  }
  for(const bad of ['✳','✴','↗','▶'])assert(!yohcShell.includes(bad)&&!yohcBody.innerHTML.includes(bad),'Emoji/arrow in /yohc: '+bad);
  console.log('OK /yohc#'+view);
}

const yohcBundle=fs.readFileSync(path.join(root,'yohc/index.html'),'utf8');
assert(!yohcBundle.includes('Сила Воскресения')&&!yohcBundle.includes('logo.png'),'yohc/index.html must not contain Kazan logo or name');

console.log('Content, Kazan /now, Yoshkar-Ola /yohc, legal footers, and mandatory 152-FZ consent checks passed');
