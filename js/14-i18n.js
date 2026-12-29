// UI languages and clearer wording. Unknown text stays English.
{const K='launch story campaign|watch prologue cutscene|free drive & 46-car garage|case file|settings|credits|start practice run|resume|restart|main menu|exit game'.split('|');
// 0-9 menu labels, 10-19 control names, 20 exit game
const L={
en:['English','Start the story|Watch the prologue|Free drive · 46 cars|Case file|Settings|Credits|Start practice|Resume|Restart|Main menu|Drive|Drift|Camera|Boost|Rain|Photo mode|Reset car|Pause|Mute|Hide this card|Exit game'],
hi:['हिन्दी','कहानी शुरू करें|प्रस्तावना देखें|फ्री ड्राइव · 46 कारें|केस फ़ाइल|सेटिंग्स|श्रेय|अभ्यास शुरू करें|जारी रखें|फिर से शुरू करें|मुख्य मेनू|चलाएँ|ड्रिफ्ट|कैमरा|बूस्ट|बारिश|फ़ोटो मोड|कार रीसेट|रोकें|आवाज़ बंद|कार्ड छिपाएँ|गेम से बाहर'],
mr:['मराठी','कथा सुरू करा|प्रस्तावना पहा|फ्री ड्राइव्ह · 46 कार|केस फाइल|सेटिंग्ज|श्रेय|सराव सुरू करा|पुढे चालू ठेवा|पुन्हा सुरू करा|मुख्य मेनू|चालवा|ड्रिफ्ट|कॅमेरा|बूस्ट|पाऊस|फोटो मोड|कार रीसेट|थांबवा|आवाज बंद|कार्ड लपवा|बाहेर पडा'],
bn:['বাংলা','গল্প শুরু করুন|প্রস্তাবনা দেখুন|ফ্রি ড্রাইভ · ৪৬টি গাড়ি|কেস ফাইল|সেটিংস|কৃতিত্ব|অনুশীলন শুরু করুন|চালিয়ে যান|আবার শুরু|প্রধান মেনু|চালান|ড্রিফট|ক্যামেরা|বুস্ট|বৃষ্টি|ফটো মোড|গাড়ি রিসেট|বিরতি|শব্দ বন্ধ|কার্ড লুকান|গেম থেকে বেরোন'],
ta:['தமிழ்','கதையைத் தொடங்கு|முன்னுரையைப் பார்|சுதந்திர ஓட்டம் · 46 கார்கள்|வழக்குக் கோப்பு|அமைப்புகள்|நன்றி|பயிற்சியைத் தொடங்கு|தொடர்|மீண்டும் தொடங்கு|முதன்மை மெனு|ஓட்டு|டிரிஃப்ட்|கேமரா|பூஸ்ட்|மழை|புகைப்பட முறை|காரை மீட்டமை|இடைநிறுத்து|ஒலி நிறுத்து|அட்டையை மறை|வெளியேறு'],
te:['తెలుగు','కథ ప్రారంభించండి|ప్రస్తావన చూడండి|ఫ్రీ డ్రైవ్ · 46 కార్లు|కేస్ ఫైల్|సెట్టింగ్‌లు|క్రెడిట్స్|సాధన ప్రారంభించండి|కొనసాగించు|మళ్లీ ప్రారంభించు|ప్రధాన మెనూ|నడపండి|డ్రిఫ్ట్|కెమెరా|బూస్ట్|వర్షం|ఫోటో మోడ్|కారు రీసెట్|విరామం|మ్యూట్|కార్డ్ దాచు|గేమ్ నిష్క్రమించు'],
es:['Español','Empezar la historia|Ver el prólogo|Conducción libre · 46 coches|Expediente|Ajustes|Créditos|Empezar práctica|Continuar|Reiniciar|Menú principal|Conducir|Derrapar|Cámara|Turbo|Lluvia|Modo foto|Recolocar coche|Pausa|Silenciar|Ocultar|Salir'],
fr:['Français','Lancer l’histoire|Voir le prologue|Conduite libre · 46 voitures|Dossier|Réglages|Crédits|Lancer les essais|Reprendre|Recommencer|Menu principal|Conduire|Drift|Caméra|Turbo|Pluie|Mode photo|Replacer|Pause|Couper le son|Masquer|Quitter'],
de:['Deutsch','Story starten|Prolog ansehen|Freie Fahrt · 46 Autos|Fallakte|Einstellungen|Mitwirkende|Training starten|Weiter|Neustart|Hauptmenü|Fahren|Driften|Kamera|Boost|Regen|Fotomodus|Zurücksetzen|Pause|Stumm|Ausblenden|Beenden'],
pt:['Português','Começar a história|Ver o prólogo|Direção livre · 46 carros|Arquivo do caso|Configurações|Créditos|Começar treino|Continuar|Reiniciar|Menu principal|Dirigir|Derrapar|Câmera|Turbo|Chuva|Modo foto|Reposicionar|Pausa|Silenciar|Ocultar|Sair'],
ru:['Русский','Начать сюжет|Смотреть пролог|Свободный заезд · 46 машин|Досье|Настройки|Авторы|Начать тренировку|Продолжить|Заново|Главное меню|Езда|Дрифт|Камера|Ускорение|Дождь|Фоторежим|Сброс машины|Пауза|Без звука|Скрыть|Выход'],
ja:['日本語','ストーリーを始める|プロローグを見る|フリー走行・46台|事件ファイル|設定|クレジット|練習走行を開始|再開|やり直す|メインメニュー|運転|ドリフト|カメラ|ブースト|雨|フォトモード|車をリセット|一時停止|ミュート|閉じる|終了'],
zh:['中文','开始剧情|观看序章|自由驾驶 · 46辆车|案件档案|设置|制作人员|开始练习|继续|重新开始|主菜单|驾驶|漂移|视角|加速|下雨|拍照模式|重置车辆|暂停|静音|隐藏|退出游戏'],
ko:['한국어','스토리 시작|프롤로그 보기|자유 주행 · 46대|사건 파일|설정|제작진|연습 시작|계속하기|다시 시작|메인 메뉴|운전|드리프트|카메라|부스트|비|사진 모드|차량 리셋|일시정지|음소거|숨기기|게임 종료'],
ar:['العربية','ابدأ القصة|شاهد المقدمة|قيادة حرة · 46 سيارة|ملف القضية|الإعدادات|فريق العمل|ابدأ التدريب|استئناف|إعادة|القائمة الرئيسية|القيادة|انجراف|الكاميرا|دفعة|مطر|وضع التصوير|إعادة السيارة|إيقاف|كتم|إخفاء|خروج']};
const keys=['W A S D / ↑↓←→','Space','C','Shift','V','O','R','P','M','H'],seen=new WeakMap();
let lang='en';try{lang=localStorage.hdLang||navigator.language.slice(0,2)}catch(e){}if(!L[lang])lang='en';
const words=()=>L[lang][1].split('|');
const fix=n=>{if(n.parentElement&&n.parentElement.closest('[data-i18n-skip]'))return;let r=seen.get(n);if(!r||n.nodeValue!==r.out)r={src:n.nodeValue};
 const m=r.src.trim().match(/^(.*?)(\s*→)?$/s),i=K.indexOf(m[1].replace(/\s+/g,' ').toLowerCase());if(i<0)return;
 r.out=words()[i===10?20:i]+(m[2]||'');seen.set(n,r);if(n.nodeValue!==r.out)n.nodeValue=r.out};
const walk=x=>{if(x.nodeType==3)return fix(x);const w=document.createTreeWalker(x,4);for(let n;n=w.nextNode();)fix(n)};
const apply=()=>{document.documentElement.lang=lang;walk(document.body);const h=document.getElementById('help'),w=words();h.dir=lang=='ar'?'rtl':'ltr';
 h.innerHTML=keys.map((k,i)=>`<div class="key-row"><kbd dir="ltr">${k}</kbd><span>${w[10+i]}</span></div>`).join('')+'<div dir="ltr" lang="en">B TV cameras · G town · T time jump · J timelapse · U HUD<br>F wet road · X reflections<br>Drag to look · scroll to zoom</div>'};
const pick=document.createElement('select');pick.id='hd-lang';pick.setAttribute('aria-label','Language');
for(const c in L)pick.add(new Option(L[c][0],c));pick.value=lang;
pick.onchange=()=>{lang=pick.value;try{localStorage.hdLang=lang}catch(e){}apply();pick.blur()};
pick.onkeydown=e=>e.stopPropagation();
document.body.append(pick);apply();
new MutationObserver(ms=>{for(const m of ms){if(m.type=='characterData')fix(m.target);else m.addedNodes.forEach(walk)}}).observe(document.body,{subtree:true,childList:true,characterData:true})}
