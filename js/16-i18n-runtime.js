// Hindi and English game UI translations. The observer covers menus and story panels
// that are rendered later by the legacy engine without modifying its simulation loop.
(() => {
  'use strict';

  const hi = {
    'PADDOCK LIVE · DECCAN RIDGE':'पैडॉक लाइव · दक्कन रिज',
    'CIRCUIT READY · 46 MACHINES':'सर्किट तैयार · 46 कारें',
    'NOTEBOOK':'नोटबुक',
    'SETTINGS':'सेटिंग्स',
    'CREDITS':'श्रेय',
    'EXIT':'बाहर जाएँ',
    'RACE CONTROL · DECCAN RIDGE':'रेस कंट्रोल · दक्कन रिज',
    'Select a race discipline, continue the Waterline campaign, or inspect all 46 machines in the live 3D garage.':'रेस चुनें, वॉटरलाइन अभियान जारी रखें या 3D गैराज में 46 कारें देखें।',
    'STORY MODE · WATERLINE':'कहानी मोड · वॉटरलाइन',
    '10 MISSIONS · 5 SECTORS →':'10 मिशन · 5 सेक्टर →',
    'CIRCUIT RACE':'सर्किट रेस',
    '3 LAPS · 11 AI RIVALS':'3 लैप · 11 प्रतिद्वंद्वी',
    'TIME ATTACK':'टाइम अटैक',
    '1 LAP · SOLO HOTLAP':'1 लैप · अकेली तेज़ दौड़',
    'DRIFT TEST':'ड्रिफ्ट टेस्ट',
    '1 LAP · ANGLE & COMBO':'1 लैप · एंगल और कॉम्बो',
    '46-CAR GARAGE':'46-कार गैराज',
    'INSPECT & CUSTOMIZE · Q':'देखें और सजाएँ · Q',
    'ACTIVE MACHINE · TELEMETRY':'चुनी कार · टेलीमेट्री',
    'ACTIVE VEHICLE':'चुनी हुई कार',
    'GARAGE SPEC':'गैराज जानकारी',
    'ACCEL':'त्वरण',
    'TOP SPD':'अधिकतम गति',
    'GRIP':'पकड़',
    'POWERTRAIN':'इंजन',
    'TOP SPEED':'अधिकतम गति',
    'BEST LAP':'सर्वश्रेष्ठ लैप',
    'ROSTER':'कार सूची',
    'CAMERA':'कैमरा',
    'HERO':'हीरो',
    'BRAKE':'ब्रेक',
    'RIDGE':'पहाड़ी',
    'REAR':'पीछे',
    'WEATHER':'मौसम',
    'DUSK':'साँझ',
    'DAY':'दिन',
    'NIGHT':'रात',
    'STORM':'तूफ़ान',
    'DRAG TO ORBIT · SCROLL TO ZOOM':'घुमाने के लिए खींचें · ज़ूम के लिए स्क्रोल करें',
    'CONTROLS: WASD / ARROWS DRIVE · SPACE DRIFT · SHIFT BOOST · C CAMERA · Q GARAGE · P PAUSE':'कंट्रोल: WASD / तीर चलाएँ · Space ड्रिफ्ट · Shift बूस्ट · C कैमरा · Q गैराज · P रोकें',
    'DECCAN RIDGE · SECTOR LOOP 01–05':'दक्कन रिज · सेक्टर लूप 01–05',
    'SETTINGS':'सेटिंग्स',
    'LIVE ENGINE & AUDIO':'इंजन और ऑडियो',
    'MASTER AUDIO LEVEL':'मुख्य ऑडियो स्तर',
    'MUSIC VOLUME':'संगीत आवाज़',
    'RENDER QUALITY TIER':'ग्राफ़िक्स गुणवत्ता',
    'HIGH (4K SHADOWS & GI)':'उच्च (4K छाया और रोशनी)',
    'MEDIUM (BALANCED)':'मध्यम (संतुलित)',
    'LOW (MAX FPS)':'कम (अधिक FPS)',
    'CAMERA SHAKE':'कैमरा कंपन',
    'REDUCED MOTION':'कम गति प्रभाव',
    'RESET DEFAULTS':'डिफ़ॉल्ट बहाल करें',
    'SAVE & CLOSE':'सहेजें और बंद करें',
    'AUDIO & GRAPHICS SETTINGS':'ऑडियो और ग्राफ़िक्स सेटिंग्स',
    'RACE PAUSED':'रेस रुकी हुई',
    'TELEMETRY SUSPENDED · DECCAN RIDGE':'टेलीमेट्री रुकी · दक्कन रिज',
    'RESUME RACE':'रेस जारी रखें',
    'RESTART RACE':'रेस फिर शुरू करें',
    'RETURN TO MAIN MENU':'मुख्य मेनू पर जाएँ',
    'MAIN MENU':'मुख्य मेनू',
    'GARAGE':'गैराज',
    'CLOSE':'बंद करें',
    'SKIP SCENE':'दृश्य छोड़ें',
    'CONTINUE':'आगे बढ़ें',
    'START RACE':'रेस शुरू करें',
    'MISSION COMPLETE':'मिशन पूरा',
    'WATERLINE · ENDING':'वॉटरलाइन · अंत',
    'BALA’S NOTEBOOK · WATERLINE':'बाला की नोटबुक · वॉटरलाइन',
    'RESET STORY':'कहानी रीसेट करें',
    'CLOSE NOTEBOOK':'नोटबुक बंद करें',
    'LANGUAGE':'भाषा',
    'English':'English',
    'हिन्दी':'हिन्दी',
    'DRIVE':'चलाएँ',
    'DRIFT':'ड्रिफ्ट',
    'Camera':'कैमरा',
    'Boost':'बूस्ट',
    'Rain':'बारिश',
    'Photo mode':'फ़ोटो मोड',
    'Reset car':'कार रीसेट',
    'Pause':'रोकें',
    'Mute':'आवाज़ बंद',
    'Hide this card':'यह कार्ड छिपाएँ',
    'Market Road':'बाज़ार रोड',
    'Ferry Bank':'फेरी किनारा',
    'Cloud Bends':'बादल मोड़',
    'Quarry Descent':'खदान ढलान',
    'The Low Road':'नीची सड़क',
    'Night Legs':'रात की दौड़',
    'Shutters':'बंद होते शटर',
    'The Temple Bend':'मंदिर वाला मोड़',
    'Steps Under':'पानी में सीढ़ियाँ',
    'Cloud Cover':'बादलों की ओट',
    'Names on the Radio':'रेडियो पर नाम',
    'The Long Forgiveness':'लंबी ढलान की सीख',
    'Quarry Light':'खदान की रोशनी',
    'The Last Inspection':'आख़िरी जाँच',
    'Low Road':'नीची सड़क',
    'Qualify for the regional series before 9 a.m. and establish Tara’s training goal.':'सुबह 9 बजे से पहले क्षेत्रीय सीरीज़ के लिए क्वालिफ़ाई करें और तारा का प्रशिक्षण लक्ष्य तय करें।',
    'Race the changing settlement road as Bhosale’s relocation deadline approaches.':'बोसले की पुनर्वास समय-सीमा नज़दीक है—बदलती बस्ती की सड़क पर दौड़ें।',
    'Match Zoya’s control on Ferry Bank without shredding your tyres.':'टायर घिसे बिना फेरी किनारे पर ज़ोया जैसा नियंत्रण दिखाएँ।',
    'Navigate the ferry landing loop as the waterline climbs.':'पानी चढ़ते समय फ़ेरी के लूप का रास्ता सँभालें।',
    'Read the fog-bound ridge independently using Bala’s landmarks.':'बाला के निशानों से धुंधली पहाड़ी सड़क खुद पहचानें।',
    'Take over bend calls on the open channel as Bala’s recall falters.':'बाला को मोड़ों के नाम याद नहीं आ रहे—खुले रेडियो पर अब आप रास्ता बताएँ।',
    'Manage brake temperature on the wet quarry descent without fading.':'गीली खदान ढलान पर ब्रेक का तापमान सँभालें, ताकि उनकी पकड़ कम न हो।',
    'Peak rivalry with Zoya in heavy rain—choose judgement over a reckless pass.':'तेज़ बारिश में ज़ोया से कड़ी टक्कर—लापरवाह ओवरटेक के बजाय समझदारी चुनें।',
    'Drive the low road with Prakash and map what the new workshop needs.':'प्रकाश के साथ नीची सड़क चलें और नई वर्कशॉप की ज़रूरतें दर्ज करें।',
    'Carry the road’s names forward on the final dawn pass.':'सुबह की आख़िरी दौड़ में सड़क के नाम आगे तक ले जाएँ।',
    'Give him the exact time':'उसे सही समय बताएँ',
    'Make him ask again':'उसे दोबारा पूछने दें',
    'Take the chipped cup':'टूटा कप लें',
    'Check the front-left pressure instead':'पहले बाएँ टायर का दबाव जाँचें',
    'Ask Bala how he remembers every bend':'बाला से पूछें कि उन्हें हर मोड़ कैसे याद है',
    'Stay quiet and watch the fog lift':'चुप रहें और धुंध छँटते देखें',
    'RESET STORY':'कहानी रीसेट करें',
    'HIGH':'उच्च',
    'MEDIUM':'मध्यम',
    'LOW':'कम'
  };
  const en = new Map(Object.entries(hi).map(([source, translated]) => [translated, source]));
  const valid = new Set(['en', 'hi']);
  let language = (() => {
    try { return valid.has(localStorage.getItem('hd-language')) ? localStorage.getItem('hd-language') : 'en'; }
    catch (_) { return 'en'; }
  })();

  function mapped(value, target) {
    const leading = value.match(/^\s*/)?.[0] || '';
    const trailing = value.match(/\s*$/)?.[0] || '';
    const core = value.slice(leading.length, value.length - trailing.length || undefined);
    const table = target === 'hi' ? hi : en;
    const result = table[core];
    return result ? leading + result + trailing : value;
  }

  function translateTextNode(node) {
    if (node.nodeType !== Node.TEXT_NODE || !node.nodeValue) return;
    const next = mapped(node.nodeValue, language);
    if (next !== node.nodeValue) node.nodeValue = next;
  }

  function translateElement(el) {
    if (el.nodeType === Node.TEXT_NODE) { translateTextNode(el); return; }
    if (el.nodeType !== Node.ELEMENT_NODE) return;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);
    for (const attr of ['aria-label', 'title', 'placeholder']) {
      if (el.hasAttribute(attr)) {
        const next = mapped(el.getAttribute(attr), language);
        if (next !== el.getAttribute(attr)) el.setAttribute(attr, next);
      }
    }
  }

  function apply(next) {
    language = valid.has(next) ? next : 'en';
    document.documentElement.lang = language;
    document.documentElement.dir = 'ltr';
    document.body.classList.toggle('hd-language-hi', language === 'hi');
    try { localStorage.setItem('hd-language', language); } catch (_) {}
    translateElement(document.body);
    const select = document.getElementById('hd-language');
    if (select) select.value = language;
  }

  function ensureSelector() {
    const card = document.getElementById('hd-modal-card');
    if (!card || !document.getElementById('hd-s-vol') || document.getElementById('hd-language')) return;
    const row = document.createElement('label');
    row.className = 'hd-modal-row hd-language-row';
    row.htmlFor = 'hd-language';
    row.innerHTML = '<span>LANGUAGE</span><select id="hd-language" aria-label="Language"><option value="en">English</option><option value="hi">हिन्दी</option></select>';
    const actions = card.querySelector('.hd-modal-actions');
    if (actions) card.insertBefore(row, actions);
    else card.appendChild(row);
    const select = row.querySelector('select');
    select.value = language;
    select.addEventListener('change', () => apply(select.value));
    translateElement(row);
  }

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === 'characterData') translateTextNode(record.target);
      for (const node of record.addedNodes || []) translateElement(node);
    }
    ensureSelector();
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  window.HD_I18N = { get language() { return language; }, setLanguage: apply, translate: (text) => mapped(text, language) };
  apply(language);
  ensureSelector();
})();