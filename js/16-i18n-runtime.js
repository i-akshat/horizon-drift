// Hindi and English game UI translations. The observer covers menus and story panels
// that are rendered later by the legacy engine without modifying its simulation loop.
(() => {
  'use strict';

  const hi = {
    'DISPLAY RECOVERY':'डिस्प्ले सुधार',
    'RELOAD GAME':'गेम फिर से लोड करें',
    'DISMISS':'बंद करें',
    'GRAPHICS CONTEXT INTERRUPTED':'ग्राफ़िक्स बाधित',
    'The graphics device stopped responding. Reload to restore the race, or dismiss this notice and wait for the device to recover.':'ग्राफ़िक्स डिवाइस ने जवाब देना बंद कर दिया। रेस बहाल करने के लिए गेम फिर से लोड करें, या सूचना बंद करके डिवाइस के बहाल होने की प्रतीक्षा करें।',
    'HORIZON GT STUDIO · DRAG TO INSPECT · SCROLL TO ZOOM':'होराइज़न जीटी स्टूडियो · देखने के लिए खींचें · ज़ूम के लिए स्क्रोल करें',
    'CLOSE':'बंद करें',
    'PADDOCK LIVE · RIDGE CIRCUIT':'पैडॉक लाइव · रिज सर्किट',
    'PADDOCK LIVE · RESERVOIR LOOP':'पैडॉक लाइव · जलाशय लूप',
    'PADDOCK LIVE · MONSOON ASCENT':'पैडॉक लाइव · मानसून चढ़ाई',
    'CIRCUIT READY · 46 MACHINES':'सर्किट तैयार · 46 कारें',
    'RIDGE CIRCUIT · CIRCUIT READY':'रिज सर्किट · सर्किट तैयार',
    'RESERVOIR LOOP · CIRCUIT READY':'जलाशय लूप · सर्किट तैयार',
    'MONSOON ASCENT · CIRCUIT READY':'मानसून चढ़ाई · सर्किट तैयार',
    'NOTEBOOK':'नोटबुक',
    'SETTINGS':'सेटिंग्स',
    'CREDITS':'श्रेय',
    'EXIT':'बाहर जाएँ',
    'RACE CONTROL · RIDGE CIRCUIT':'रेस कंट्रोल · रिज सर्किट',
    'RACE CONTROL · RESERVOIR LOOP':'रेस कंट्रोल · जलाशय लूप',
    'RACE CONTROL · MONSOON ASCENT':'रेस कंट्रोल · मानसून चढ़ाई',
    'Select a race discipline, continue the Waterline campaign, or inspect all 46 machines in the live 3D garage.':'रेस चुनें, वॉटरलाइन अभियान जारी रखें या 3D गैराज में 46 कारें देखें।',
    'STORY MODE · WATERLINE':'कहानी मोड · वॉटरलाइन',
    'NEXT':'आगे',
    'EPILOGUE':'उपसंहार',
    'LOCKED CORNER NOTE':'बंद मोड़ का नोट',
    'DRIVE':'चलाएँ',
    'RACE':'रेस',
    'REPLAY':'फिर खेलें',
    'COMPLETE':'पूरा',
    'STORY MODE':'कहानी मोड',
    'RACE COURSE':'रेस मार्ग',
    'RIDGE CIRCUIT':'रिज सर्किट',
    'RESERVOIR LOOP':'जलाशय लूप',
    'MONSOON ASCENT':'मानसून चढ़ाई',
    'RACE COURSE · RIDGE CIRCUIT':'रेस मार्ग · रिज सर्किट',
    'RACE COURSE · RESERVOIR LOOP':'रेस मार्ग · जलाशय लूप',
    'RACE COURSE · MONSOON ASCENT':'रेस मार्ग · मानसून चढ़ाई',
    'Changing course rebuilds the world; campaign progress is saved.':'मार्ग बदलने पर दुनिया फिर बनेगी; अभियान की प्रगति सुरक्षित रहेगी।',
    'Fast ridge straights linked by a balanced sequence of bends.':'रिज की तेज़ सीधी राहें और संतुलित मोड़ों का क्रम।',
    'A balanced highland circuit with long ridge straights and flowing linked bends.':'लंबी रिज सीधी राहों और बहते जुड़े मोड़ों वाला संतुलित पहाड़ी सर्किट।',
    'A tighter waterline route with close-spaced bends, a ferry quay, and a spillway crossing.':'करीब-करीब तीखे मोड़ों, फेरी घाट और जलनिकास बाँध वाला संकरा जलमार्ग।',
    'A climbing mountain route with sharper elevation changes, a cut-through tunnel, and a ridge weather station.':'तेज़ चढ़ाई-उतराई, आर-पार सुरंग और रिज मौसम केंद्र वाला पर्वतीय मार्ग।',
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
    'CONTROLS: WASD / ARROWS DRIVE · SPACE DRIFT · SHIFT BOOST · C CAMERA · K GHOST · Q GARAGE · P PAUSE':'कंट्रोल: WASD / तीर चलाएँ · Space ड्रिफ्ट · Shift बूस्ट · C कैमरा · K घोस्ट · Q गैराज · P रोकें',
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
    'TELEMETRY SUSPENDED · RIDGE CIRCUIT':'टेलीमेट्री रुकी · रिज सर्किट',
    'TELEMETRY SUSPENDED · RESERVOIR LOOP':'टेलीमेट्री रुकी · जलाशय लूप',
    'TELEMETRY SUSPENDED · MONSOON ASCENT':'टेलीमेट्री रुकी · मानसून चढ़ाई',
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
    'Ghost lap':'घोस्ट लैप',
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
    'Slow at three low-road survey points with Prakash to check workshop access, power continuity, and water exposure.':'प्रकाश के साथ नीची सड़क के तीन सर्वेक्षण बिंदुओं पर धीमे होकर वर्कशॉप का प्रवेश, बिजली और पानी का असर जाँचें।',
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

    'Sulochana’s Goats after the quarry—there were nine. Slow down for them anyway.':'खदान के बाद सुलोचना की बकरियाँ हैं—नौ थीं। फिर भी रफ़्तार कम रखना।',
    'Forty-one households haven’t signed. The placement meeting is Friday.':'इकतालीस परिवारों ने अभी दस्तख़त नहीं किए। पुनर्वास की बैठक शुक्रवार को है।',
    'Show me clean angle, not wasted rubber. Let’s see who set your alignment.':'साफ़ ड्रिफ्ट दिखाओ, टायर बर्बाद मत करो। देखते हैं तुम्हारी अलाइनमेंट किसने की।',
    'The bottom three steps are already under. Keep left past the old rope.':'नीचे की तीन सीढ़ियाँ डूब चुकी हैं। पुरानी रस्सी के आगे बाएँ रहना।',
    'Lalita’s Washing—tightens late after the culvert. Trust the landmark, not the glare.':'ललिता का कपड़ा—पुलिया के बाद मोड़ आखिर में कसता है। चमक नहीं, निशान पर भरोसा करो।',
    'I know what the bend does in the rain. I can’t get the name. You call it.':'बारिश में यह मोड़ कैसा है, मुझे पता है। नाम याद नहीं आ रहा। अब तुम बताओ।',
    'Easy on the pedal down the slate cut. Save the fronts for the hairpin.':'पत्थर वाली ढलान पर ब्रेक धीरे दबाना। हेयरपिन के लिए आगे के ब्रेक बचाकर रखना।',
    'Standing water on the inside! Hold your line—I’m backing out.':'अंदर पानी जमा है! अपनी लाइन पकड़े रहो—मैं पीछे हट रही हूँ।',
    'Check the turn-in, the old power line, and where the water reaches after rain. I need the whole picture.':'मुड़कर आने की जगह, पुरानी बिजली की लाइन और बारिश के बाद पानी कहाँ तक आता है—सब देखना होगा।',
    'Sulochana’s Goats. Nine. I was listening, Bala.':'सुलोचना की बकरियाँ। नौ। मैं सुन रही थी, बाला।',
    'Are we parked? Which bend is this—the one after the quarry? That’s Sulochana’s Goats. There were nine. Slow down for them.':'गाड़ी रुकी है? यह कौन-सा मोड़ है—खदान के बाद वाला? सुलोचना की बकरियाँ। नौ थीं। उनके लिए धीरे चलना।',
    'Doing fifty, Bala. The prize is enough to start the city training—not to run away.':'पचास पर चला रही हूँ, बाला। इनाम शहर में ट्रेनिंग शुरू करने के लिए काफ़ी है—भाग जाने के लिए नहीं।',
    'Front left’s low. Nothing’s wrong with these tyres if you’re going to the hospital. Bring them back.':'आगे बायाँ टायर कम है। अस्पताल जाना हो तो इन टायरों में कोई ख़राबी नहीं। इन्हें वापस ले आना।',
    'Forty-one households haven’t signed. The placement meeting is Friday. There is time, Prakash—there isn’t endless time.':'इकतालीस परिवारों ने दस्तख़त नहीं किए। पुनर्वास बैठक शुक्रवार को है। समय है, प्रकाश—पर हमेशा नहीं।',
    'You can promise a lot of things, Bhosale. Not the same street or workshop access.':'तुम बहुत कुछ वादा कर सकते हो, बोसले। वही सड़क और वर्कशॉप तक पहुँच नहीं।',
    'Look at the ferry steps. Next monsoon that whole landing is underwater. Your father sets your tyres—would he do mine?':'फ़ेरी की सीढ़ियाँ देखो। अगली बारिश में पूरा घाट पानी में होगा। तुम्हारे पिता तुम्हारे टायर ठीक करते हैं—क्या मेरे भी करेंगे?',
    'He’ll complain. But he’ll set them straight.':'वह शिकायत करेंगे। पर टायर ठीक कर देंगे।',
    'I know this bend. I know what it does in the rain and where the bus leans. I just can’t get the name.':'यह मोड़ मुझे पता है। बारिश में इसका हाल और बस कहाँ झुकती है, सब पता है। बस नाम याद नहीं आ रहा।',
    'We can come back to it, Bala.':'हम बाद में याद कर लेंगे, बाला।',
    'No. You can call it. Take the notebook and learn.':'नहीं। अब तुम इसका नाम बताओ। नोटबुक लो और सीखो।',
    'Your mother planted that jackfruit tree the year the shop opened. You pinched the tube twice right under its shade.':'दुकान खुलने के साल तुम्हारी माँ ने यह कटहल लगाया था। इसकी छाँव में तुमने दो बार ट्यूब पंचर की थी।',
    'I’m making a list for the new place—wide door, steady power, somewhere a customer can wait out of the road.':'नई जगह के लिए सूची बना रही हूँ—चौड़ा दरवाज़ा, लगातार बिजली, और सड़क से हटकर ग्राहक के इंतज़ार की जगह।',
    'Which bend, Tara? How many?':'कौन-सा मोड़, तारा? कितने?',
    'Sulochana’s Goats. Nine. Good road, Bala.':'सुलोचना की बकरियाँ। नौ। सड़क ठीक है, बाला।',
    'Your father signed the workshop transfer this morning. The city assessment slot is yours whenever you’re ready.':'तुम्हारे पिता ने आज सुबह वर्कशॉप स्थानांतरण पर दस्तख़त किए। जब तैयार हो, शहर की जाँच का समय तुम्हारा है।',
    "Sulochana's Goats":'सुलोचना की बकरियाँ',
    "Kamble's Chair":'कांबले की कुर्सी',
    "Lalita's Washing":'ललिता का कपड़ा',
    "Aji's Jackfruit":'आजी का कटहल',
    "Bhosale's Gate":'बोसले का फाटक',
    'Quarry exit right-hander. Blind crest; Sulochana used to herd nine goats across at dusk.':'खदान से निकलते दाएँ मोड़ पर अंधी चढ़ाई है। सुलोचना शाम को नौ बकरियाँ यहीं से ले जाती थीं।',
    'Market Road hairpin. Old watchmaker’s bench marks the exact turn-in point.':'बाज़ार रोड का हेयरपिन। पुराने घड़ीसाज़ की बेंच ठीक मुड़ने की जगह बताती है।',
    'Cloud Bends third apex. Tightens late after the stone culvert in fog.':'बादल मोड़ का तीसरा एपेक्स। धुंध में पत्थर की पुलिया के बाद मोड़ अचानक कसता है।',
    'Quarry Descent slate cut. Brake early in rain; front-left loads heavily.':'खदान ढलान की पत्थर वाली कटिंग। बारिश में जल्दी ब्रेक लगाएँ; आगे बायाँ ब्रेक ज़्यादा दबता है।',
    'Prakash’s workshop shade tree. Planted by Asha the year the shop opened.':'प्रकाश की वर्कशॉप का छायादार पेड़। दुकान खुलने के साल आशा ने लगाया था।',
    'Low Road barrier before the reservoir line. The last landmark before the climb.':'जलाशय की सीमा से पहले नीची सड़क का बैरियर। चढ़ाई से पहले का आख़िरी निशान।',
    'The Open Door':'खुला दरवाज़ा',
    'The First Lesson':'पहला सबक',
    'The Long Route':'लंबा रास्ता',
    'Tara qualifies cleanly for the city training programme on the agreed date; Prakash signs a workable workshop relocation plan.':'तारा तय दिन पर बिना गलती शहर के प्रशिक्षण कार्यक्रम के लिए क्वालिफ़ाई करती है। प्रकाश वर्कशॉप स्थानांतरण की व्यावहारिक योजना पर दस्तख़त करते हैं।',
    'Tara delays departure briefly to help set up Prakash’s new workshop, then begins city training and teaching.':'तारा प्रकाश की नई वर्कशॉप शुरू कराने के लिए कुछ समय रुकती है, फिर शहर में ट्रेनिंग और पढ़ाना शुरू करती है।',
    'Tara takes a later city assessment slot, stays temporarily in Kharwadi, and begins local road-safety lessons with Bala’s notebook.':'तारा शहर की बाद वाली जाँच चुनती है, कुछ समय खरवाड़ी में रहती है और बाला की नोटबुक से सड़क-सुरक्षा के पाठ शुरू करती है।',
    'Bala taps his watch by the market gate: "What did the timing sheet give us?"':'बाला बाज़ार के फाटक पर घड़ी थपथपाते हैं: “समय-पत्रक में क्या आया?”',
    'Prakash sets two chipped tea cups on the tyre balancer.':'प्रकाश टायर बैलेंसर पर चाय के दो टूटे कप रखते हैं।',
    'Zoya inspects your front tread after Temple Bend: "Your tyres. Who sets them?"':'मंदिर वाले मोड़ के बाद ज़ोया आगे के टायर देखती है: “तुम्हारे टायर कौन ठीक करता है?”',
    'In the mist above Cloud Bends, Bala pauses with the notebook open.':'बादल मोड़ के ऊपर धुंध में बाला खुली नोटबुक लेकर रुकते हैं।',
    'At the bottom of Quarry Descent, Zoya pulls alongside in the rain.':'खदान ढलान के नीचे बारिश में ज़ोया साथ आकर रुकती है।',
    '"My father sets them."':'“मेरे पिता ठीक करते हैं।”',
    '"Someone good."':'“कोई अच्छा कारीगर।”',
    '"Clean call backing out at the water."':'“पानी देखकर पीछे हटने का अच्छा फ़ैसला था।”',
    '"Next lap I’m braking ten metres later."':'“अगले लैप में दस मीटर बाद ब्रेक लगाऊँगी।”',
    'LOW':'कम',
    'NIGHT LEGS':'रात की दौड़',
    'SHUTTERS':'बंद होते शटर',
    'THE TEMPLE BEND':'मंदिर वाला मोड़',
    'STEPS UNDER':'पानी में सीढ़ियाँ',
    'CLOUD COVER':'बादलों की ओट',
    'NAMES ON THE RADIO':'रेडियो पर नाम',
    'THE LONG FORGIVENESS':'लंबी ढलान की सीख',
    'QUARRY LIGHT':'खदान की रोशनी',
    'THE LAST INSPECTION':'आख़िरी जाँच',
    'LOW ROAD':'नीची सड़क',
    'MARKET ROAD':'बाज़ार रोड',
    'FERRY BANK':'फेरी किनारा',
    'CLOUD BENDS':'बादल मोड़',
    'QUARRY DESCENT':'खदान ढलान',
    'THE LOW ROAD':'नीची सड़क',
    'THE OPEN DOOR':'खुला दरवाज़ा',
    'THE FIRST LESSON':'पहला सबक',
    'THE LONG ROUTE':'लंबा रास्ता',
    'Drift':'ड्रिफ्ट',
    'Brake':'ब्रेक',
    'Gas':'एक्सेलरेटर',
    'Left':'बाएँ',
    'Right':'दाएँ',
    'Time':'समय',
    'HUD':'HUD',
    'AUDIO ON':'आवाज़ चालू',
    'AUDIO OFF':'आवाज़ बंद',
    'MUSIC ON':'संगीत चालू',
    'MUSIC OFF':'संगीत बंद',
    'ENTER PADDOCK →':'पैडॉक में जाएँ →',
    '46-CAR GARAGE · Q':'46-कार गैराज · Q',
    'ATMOSPHERE':'माहौल',
    'LIVE 3D WORLD':'लाइव 3D दुनिया',
    'DECCAN RIDGE · PROVING CIRCUIT':'दक्कन रिज · परीक्षण सर्किट',
    'WATERLINE CAMPAIGN · CIRCUIT · TIME ATTACK · DRIFT':'वॉटरलाइन अभियान · सर्किट · टाइम अटैक · ड्रिफ्ट',
    '46 MACHINES':'46 कारें',
    'CAMPAIGN':'अभियान',
    '10 MISSIONS · 5 SECTORS':'10 मिशन · 5 सेक्टर',
    'PHYSICS':'भौतिकी',
    '4-WHEEL BRAKE THERMAL':'चारों पहियों के ब्रेक का तापमान',
    'RENDERER':'रेंडर इंजन',
    'GLSL SKY · WATER · RAIN':'GLSL आकाश · पानी · बारिश',
    'ROADSTER':'रोडस्टर',
    '12 CYL':'12 सिलेंडर',
    'NO RECORD':'कोई रिकॉर्ड नहीं',
    '46 READY':'46 कारें तैयार',
    'Forty-six machines across three distinct Deccan Ridge circuits. Dynamic monsoon weather, day-to-night lighting, and 4-wheel brake thermal telemetry.':'दक्कन रिज के तीन अलग पहाड़ी सर्किट पर 46 कारें। बदलता मानसूनी मौसम, दिन-रात की रोशनी और चारों पहियों के ब्रेक तापमान की जानकारी।',
    'INSPECTION RUN · 1 LAP':'जाँच दौड़ · 1 लैप',
    'FINAL DRIVE · 1 LAP':'आख़िरी दौड़ · 1 लैप',
    'CALL & RESPONSE · 1 LAP':'बातचीत और जवाब · 1 लैप',
    'BRAKE PRECISION · 1 LAP':'ब्रेक नियंत्रण · 1 लैप',
    'TIME ATTACK · 1 LAP':'टाइम अटैक · 1 लैप',
    'CIRCUIT · 2 LAPS':'सर्किट · 2 लैप',
    'DRIFT TEST · 1 LAP':'ड्रिफ्ट टेस्ट · 1 लैप',
    'HIDE CONTROLS':'कंट्रोल छिपाएँ',
    'SHOW CONTROLS':'कंट्रोल दिखाएँ',
    'WASD / ARROWS':'WASD / तीर',
    'AUDIO & GRAPHICS SETTINGS':'ऑडियो और ग्राफ़िक्स सेटिंग्स',
    'CREDITS & ARCHITECTURE':'श्रेय और तकनीक',
    'CREATIVE & CODE':'रचना और कोड',
    'RENDER ENGINE':'रेंडर इंजन',
    'ANIMATION':'एनीमेशन',
    'AUDIO & SCORE':'ऑडियो और संगीत',
    'DEPLOYMENT':'डिप्लॉयमेंट',
    'CLOSE CREDITS':'श्रेय बंद करें',
    'EXIT HORIZON DRIFT':'Horizon Drift से बाहर जाएँ',
    'CONFIRMATION':'पुष्टि',
    'CANCEL':'रद्द करें',
    'CONFIRM EXIT':'बाहर जाने की पुष्टि करें',
    'DISPLAY RECOVERY':'डिस्प्ले पुनर्प्राप्ति',
    'RELOAD GAME':'गेम फिर लोड करें',
    'DISMISS':'बंद करें',
    'GRAPHICS CONTEXT INTERRUPTED':'ग्राफ़िक्स रुक गए',
    'HORIZON DRIFT':'Horizon Drift',
    'Drive':'चलाएँ',
    'B TV cameras · G town · T time jump · J timelapse · U HUD':'B टीवी कैमरे · G शहर · T समय बदलें · J समय-चक्र · U HUD',
    'F wet road · X reflections':'F गीली सड़क · X प्रतिबिंब',
    'Drag to look · scroll to zoom':'देखने के लिए खींचें · ज़ूम के लिए स्क्रोल करें',
    'Night Shift':'रात की शिफ़्ट',
    'Forty-One Houses':'इकतालीस घर',
    'The Steps':'सीढ़ियाँ',
    'A Name Missing':'एक नाम भूला',
    'The Tree':'पेड़',
    'The Last Pass':'आख़िरी दौड़',
    'Mentor':'मार्गदर्शक',
    'Driver':'चालक',
    'Father · Tyre Shop':'पिता · टायर की दुकान',
    'Liaison':'समन्वयक',
    'Rival':'प्रतिद्वंद्वी',
    'City Co-op':'शहर सहकारी समिति',
    'BALA':'बाला',
    'TARA':'तारा',
    'PRAKASH':'प्रकाश',
    'ZOYA':'ज़ोया',
    'BHOSALE':'बोसले',
    'MEENA':'मीना',
    'BALA: "Honest clock. Good. Now get some sleep before the shutters open."':'बाला: “समय सही बताया। अच्छा। अब शटर खुलने से पहले सो जाओ।”',
    'BALA: "Still stubborn at midnight. You’ll survive the city."':'बाला: “आधी रात में भी ज़िद्दी हो। शहर में टिक जाओगी।”',
    'PRAKASH: "Don’t spill it on the ledger. Bhosale’s waiting till Friday."':'प्रकाश: “इसे हिसाब की किताब पर मत गिराना। बोसले शुक्रवार तक इंतज़ार कर रहा है।”',
    'PRAKASH: "Always the car first. Drink it before it goes cold."':'प्रकाश: “पहले हमेशा कार। ठंडी होने से पहले चाय पी लो।”',
    'ZOYA: "Good. I like knowing the price before I ask him."':'ज़ोया: “अच्छा। पूछने से पहले कीमत जान लेना पसंद है।”',
    'ZOYA: "Does someone good still have a shop next month?"':'ज़ोया: “क्या अगले महीने भी उस अच्छे कारीगर की दुकान होगी?”',
    'BALA: "You don’t remember tarmac, Tara. You remember who stood there."':'बाला: “तारा, तुम्हें डामर याद नहीं रहता। वहाँ कौन खड़ा था, वह याद रहता है।”',
    'BALA: "Good. Listen to the road before you name it."':'बाला: “अच्छा। सड़क को नाम देने से पहले उसकी बात सुनो।”',
    'ZOYA: "Neither of us can afford a bent subframe before finals."':'ज़ोया: “फ़ाइनल से पहले हममें से कोई मुड़ा हुआ सबफ़्रेम नहीं झेल सकता।”',
    'ZOYA: "Try it on dry slate, not in monsoon runoff."':'ज़ोया: “यह सूखे पत्थर पर करना, मानसून के बहाव में नहीं।”',
    'Three checks, no gaps. I can put a real workshop plan in front of the co-op now.':'तीनों जाँच पूरी हैं। अब सहकारी समिति के सामने असली कार्यशाला योजना रख सकता हूँ।',
    'Two checks hold. We’ll verify the last site before I promise a workshop there.':'दो जाँच ठीक हैं। वहाँ कार्यशाला का वादा करने से पहले आख़िरी जगह देखेंगे।',
    'We still need clear access, power, and flood marks before I can sign a workshop plan.':'कार्यशाला योजना पर दस्तख़त से पहले पहुँच, बिजली और बाढ़ के निशान साफ़ देखने होंगे।',
    'HIGH':'उच्च',
    'MEDIUM':'मध्यम',
    'LOW':'कम',
    'POSITION':'स्थान',
    'TOTAL TIME':'कुल समय',
    'DRIFT SCORE':'ड्रिफ्ट स्कोर',
    'RACE AGAIN':'फिर से दौड़ें',
    'SOLO':'अकेले',
    'GRID →':'ग्रिड →',
    'PRAKASH sets two chipped tea cups on the tyre balancer.':'प्रकाश टायर बैलेंसर पर चाय के दो टूटे कप रखते हैं।',
    'Bala taps his watch by the market gate: "What did the timing sheet give us?"':'बाला बाज़ार के फाटक पर घड़ी थपथपाते हैं: “समय-पत्रक में क्या आया?”',
    'Prakash sets two chipped tea cups on the tyre balancer.':'प्रकाश टायर बैलेंसर पर चाय के दो टूटे कप रखते हैं।',
    'Zoya inspects your front tread after Temple Bend: "Your tyres. Who sets them?"':'मंदिर वाले मोड़ के बाद ज़ोया आगे के टायर देखती है: “तुम्हारे टायर कौन ठीक करता है?”',
    'In the mist above Cloud Bends, Bala pauses with the notebook open.':'बादल मोड़ के ऊपर धुंध में बाला खुली नोटबुक लेकर रुकते हैं।',
    'At the bottom of Quarry Descent, Zoya pulls alongside in the rain.':'खदान ढलान के नीचे बारिश में ज़ोया साथ आकर रुकती है।',
    'PRAKASH: "Don’t spill it on the ledger. Bhosale’s waiting till Friday."':'प्रकाश: “इसे हिसाब की किताब पर मत गिराना। बोसले शुक्रवार तक इंतज़ार कर रहा है।”',
    'PRAKASH: "Always the car first. Drink it before it goes cold."':'प्रकाश: “पहले हमेशा कार। ठंडी होने से पहले चाय पी लो।”',
    'ZOYA: "Good. I like knowing the price before I ask him."':'ज़ोया: “अच्छा। पूछने से पहले कीमत जान लेना पसंद है।”',
    'ZOYA: "Does someone good still have a shop next month?"':'ज़ोया: “क्या अगले महीने भी उस अच्छे कारीगर की दुकान होगी?”',
    'Give him the exact time':'उसे सही समय बताएँ',
    'Make him ask again':'उसे दोबारा पूछने दें',
    'Take the chipped cup':'टूटा कप लें',
    'Check the front-left pressure instead':'पहले बाएँ टायर का दबाव जाँचें',
    'Ask Bala how he remembers every bend':'बाला से पूछें कि उन्हें हर मोड़ कैसे याद है',
    'Stay quiet and watch the fog lift':'चुप रहें और धुंध छँटते देखें',
    '“My father sets them.”':'“मेरे पिता ठीक करते हैं।”',
    '“Someone good.”':'“कोई अच्छा कारीगर।”',
    'BALA: "You don’t remember tarmac, Tara. You remember who stood there."':'बाला: “तारा, तुम्हें डामर याद नहीं रहता। वहाँ कौन खड़ा था, वह याद रहता है।”',
    'BALA: "Good. Listen to the road before you name it."':'बाला: “अच्छा। सड़क को नाम देने से पहले उसकी बात सुनो।”',
    '“Clean call backing out at the water.”':'“पानी देखकर पीछे हटने का अच्छा फ़ैसला था।”',
    '“Next lap I’m braking ten metres later.”':'“अगले लैप में दस मीटर बाद ब्रेक लगाऊँगी।”',
    'ZOYA: "Neither of us can afford a bent subframe before finals."':'ज़ोया: “फ़ाइनल से पहले हममें से कोई मुड़ा हुआ सबफ़्रेम नहीं झेल सकता।”',
    'ZOYA: "Try it on dry slate, not in monsoon runoff."':'ज़ोया: “यह सूखे पत्थर पर करना, मानसून के बहाव में नहीं।”',
    'PAINT FINISH':'पेंट फ़िनिश',
    'FACTORY PAINT':'फ़ैक्टरी पेंट',
    'FACTORY TEAL':'फ़ैक्टरी टील',
    'SIGNAL RED':'सिग्नल लाल',
    'STEALTH GRAPHITE':'स्टेल्थ ग्रेफ़ाइट',
    'SOLAR AMBER':'सोलर अंबर',
    'ALPINE WHITE':'एल्पाइन व्हाइट',
    'COBALT BLUE':'कोबाल्ट ब्लू',
    'RECORDS':'रिकॉर्ड',
    'COURSE RECORDS':'मार्ग रिकॉर्ड',
    'PERSONAL BEST · GHOST LAPS':'व्यक्तिगत सर्वश्रेष्ठ · घोस्ट लैप',
    'Best lap times, drift scores and saved ghost laps for each Deccan Ridge course are stored on this device.':'दक्कन रिज के हर मार्ग के सर्वश्रेष्ठ लैप समय, ड्रिफ्ट स्कोर और सहेजे गए घोस्ट लैप इस डिवाइस पर रहते हैं।',
    'CURRENT COURSE':'वर्तमान मार्ग',
    'BEST DRIFT':'सर्वश्रेष्ठ ड्रिफ्ट',
    'GHOST LAP':'घोस्ट लैप',
    'NO GHOST':'कोई घोस्ट नहीं',
    'SAVED':'सहेजा गया',
    'NONE':'नहीं',
    'MACHINE':'कार',
    'GHOST':'घोस्ट',
    'GHOST ON':'घोस्ट चालू',
    'GHOST OFF':'घोस्ट बंद',
    'GHOST SAVED':'घोस्ट सहेजा गया',
    'KEEP RECORDS':'रिकॉर्ड रखें',
    'CLEAR EVERYTHING':'सब कुछ साफ़ करें',
    'CLEAR ALL RECORDS':'सभी रिकॉर्ड साफ़ करें',
    'CLOSE RECORDS':'रिकॉर्ड बंद करें',
    'EXPORT GHOST':'घोस्ट निर्यात करें',
    'IMPORT GHOST':'घोस्ट आयात करें',
    'LOAD GHOST':'घोस्ट लोड करें',
    'PASTE GHOST JSON':'घोस्ट JSON पेस्ट करें',
    'GHOST JSON COPIED':'घोस्ट JSON कॉपी हो गया',
    'GHOST JSON READY':'घोस्ट JSON तैयार',
    'GHOST IMPORTED':'घोस्ट आयात हो गया',
    'INVALID GHOST DATA':'अमान्य घोस्ट डेटा',
    'NO GHOST AVAILABLE':'कोई घोस्ट उपलब्ध नहीं',
    'CONDITIONS':'मौसम व रोशनी',
    'CANCEL':'रद्द करें',
    'RENDER SCALE':'रेंडर स्केल',
    'ROAD REFLECTIONS':'सड़क प्रतिबिंब',
    'NEAR MISS · +18% NITRO':'नज़दीकी चूक · +18% नाइट्रो',
    'ALL COURSE RECORDS CLEARED':'सभी मार्ग रिकॉर्ड साफ़ हो गए',
    'Clearing removes every best lap, drift score and ghost lap on this device. This cannot be undone.':'साफ़ करने पर इस डिवाइस से हर सर्वश्रेष्ठ लैप, ड्रिफ्ट स्कोर और घोस्ट लैप हट जाएगा। इसे वापस नहीं लाया जा सकता।',
    'NEW BEST':'नया सर्वश्रेष्ठ',
    'NEW BEST LAP':'नया सर्वश्रेष्ठ लैप',
    'NEW BEST DRIFT':'नया सर्वश्रेष्ठ ड्रिफ्ट',
    'PERSONAL BEST':'व्यक्तिगत सर्वश्रेष्ठ',
    'BEST MULTIPLIER':'सर्वश्रेष्ठ गुणक',
    'Your course records and garage selection stay saved.':'आपके मार्ग रिकॉर्ड और गैराज चयन सुरक्षित रहेंगे।'
  };
  const originalText = new WeakMap();
  const writtenText = new WeakMap();
  const originalAttrs = new WeakMap();
  const writtenAttrs = new WeakMap();
  const valid = new Set(['en', 'hi']);
  let language = (() => {
    try { return valid.has(localStorage.getItem('hd-language')) ? localStorage.getItem('hd-language') : 'en'; }
    catch (_) { return 'en'; }
  })();

  function mapped(value, target) {
    const leading = value.match(/^\s*/)?.[0] || '';
    const trailing = value.match(/\s*$/)?.[0] || '';
    const core = value.slice(leading.length, value.length - trailing.length || undefined);
    if (target !== 'hi') return value;
    let result = hi[core];
    if (!result) {
      let match = core.match(/^DECCAN RIDGE · (\d+) FPS · (\d+) DRAWS$/);
      if (match) result = `दक्कन रिज · ${match[1]} FPS · ${match[2]} ड्रॉ`;
      match = core.match(/^(RIDGE CIRCUIT|RESERVOIR LOOP|MONSOON ASCENT) · (\d+) FPS · (\d+) DRAWS$/);
      if (!result && match) {
        const trackNames = { 'RIDGE CIRCUIT': 'रिज सर्किट', 'RESERVOIR LOOP': 'जलाशय लूप', 'MONSOON ASCENT': 'मानसून चढ़ाई' };
        result = `${trackNames[match[1]]} · ${match[2]} FPS · ${match[3]} ड्रॉ`;
      }
      match = core.match(/^CONTINUE (M\d{2}|NEXT) \((\d+)\/10\)(?: →)?$/);
      if (!result && match) result = `जारी रखें ${match[1] === 'NEXT' ? 'अगला' : match[1]} (${match[2]}/10)`;
      match = core.match(/^COMPLETE · ENDING ([ABC]) · REPLAY$/);
      if (!result && match) result = `पूरा · अंत ${match[1]} · फिर खेलें`;
      match = core.match(/^(\d+) \/ 10 MISSIONS$/);
      if (!result && match) result = `${match[1]} / 10 मिशन`;
      match = core.match(/^AFTER (M\d{2})$/);
      if (!result && match) result = `${match[1]} के बाद`;
    }
    return result ? leading + result + trailing : value;
  }

  function translateTextNode(node) {
    if (node.nodeType !== Node.TEXT_NODE || !node.nodeValue) return;
    const current = node.nodeValue;
    if (!originalText.has(node) || current !== writtenText.get(node)) originalText.set(node, current);
    const next = language === 'hi' ? mapped(originalText.get(node), 'hi') : originalText.get(node);
    writtenText.set(node, next);
    if (next !== current) node.nodeValue = next;
  }

  function translateAttributes(el) {
    for (const attr of ['aria-label', 'title', 'placeholder']) {
      if (!el.hasAttribute(attr)) continue;
      const current = el.getAttribute(attr);
      let originals = originalAttrs.get(el), written = writtenAttrs.get(el);
      if (!originals) { originals = new Map(); originalAttrs.set(el, originals); }
      if (!written) { written = new Map(); writtenAttrs.set(el, written); }
      if (!originals.has(attr) || current !== written.get(attr)) originals.set(attr, current);
      const next = language === 'hi' ? mapped(originals.get(attr), 'hi') : originals.get(attr);
      written.set(attr, next);
      if (next !== current) el.setAttribute(attr, next);
    }
  }
  function translateElement(el) {
    if (el.nodeType === Node.TEXT_NODE) { translateTextNode(el); return; }
    if (el.nodeType !== Node.ELEMENT_NODE) return;
    translateAttributes(el);
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
      else translateAttributes(node);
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

