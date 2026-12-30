/* Data for the Profile prototype. Levels, counts and progress are placeholders. */

/* id = Figma flag name (img/flags/<id>.png) · name · own name (used in "I speak") · script: has its own writing system (shows the Script tab) · alias: extra search terms */
const LANGS = [
  {id:'afr', name:'Afrikaans', own:'Afrikaans'},
  {id:'alb', name:'Albanian', own:'Shqip'},
  {id:'amh', name:'Amharic', own:'አማርኛ', script:1},
  {id:'ara', name:'Arabic', own:'العربية', script:1},
  {id:'hye', name:'Armenian', own:'Հայերեն', script:1},
  {id:'ben', name:'Bengali', own:'বাংলা', script:1, alias:'bangla'},
  {id:'bos', name:'Bosnian', own:'Bosanski'},
  {id:'bul', name:'Bulgarian', own:'Български', script:1},
  {id:'mya', name:'Burmese', own:'မြန်မာ', script:1, alias:'myanmar'},
  {id:'cat', name:'Catalan', own:'Català'},
  {id:'chi', name:'Chinese', own:'中文', script:1, alias:'mandarin'},
  {id:'hrv', name:'Croatian', own:'Hrvatski'},
  {id:'dan', name:'Danish', own:'Dansk'},
  {id:'nld', name:'Dutch', own:'Nederlands'},
  {id:'eng', name:'English', own:'English'},
  {id:'est', name:'Estonian', own:'Eesti'},
  {id:'fin', name:'Finnish', own:'Suomi'},
  {id:'fra', name:'French', own:'Français'},
  {id:'geo', name:'Georgian', own:'ქართული', script:1},
  {id:'ger', name:'German', own:'Deutsch'},
  {id:'ell', name:'Greek', own:'Ελληνικά', script:1},
  {id:'guj', name:'Gujarati', own:'ગુજરાતી', script:1},
  {id:'heb', name:'Hebrew', own:'עברית', script:1},
  {id:'hin', name:'Hindi', own:'हिन्दी', script:1},
  {id:'hun', name:'Hungarian', own:'Magyar'},
  {id:'ind', name:'Indonesian', own:'Bahasa Indonesia', alias:'bahasa'},
  {id:'gle', name:'Irish', own:'Gaeilge', alias:'gaelic'},
  {id:'ita', name:'Italian', own:'Italiano'},
  {id:'jpn', name:'Japanese', own:'日本語', script:1},
  {id:'khm', name:'Khmer', own:'ខ្មែរ', script:1, alias:'cambodian'},
  {id:'kor', name:'Korean', own:'한국어', script:1},
  {id:'lao', name:'Lao', own:'ລາວ', script:1},
  {id:'lav', name:'Latvian', own:'Latviešu'},
  {id:'lit', name:'Lithuanian', own:'Lietuvių'},
  {id:'may', name:'Malay', own:'Bahasa Melayu', alias:'bahasa'},
  {id:'mon', name:'Mongolian', own:'Монгол', script:1},
  {id:'nep', name:'Nepali', own:'नेपाली', script:1},
  {id:'nor', name:'Norwegian', own:'Norsk'},
  {id:'pus', name:'Pashto', own:'پښتو', script:1},
  {id:'fas', name:'Persian', own:'فارسی', script:1, alias:'farsi'},
  {id:'pol', name:'Polish', own:'Polski'},
  {id:'por', name:'Portuguese', own:'Português', alias:'brazilian'},
  {id:'ron', name:'Romanian', own:'Română'},
  {id:'rus', name:'Russian', own:'Русский', script:1},
  {id:'srp', name:'Serbian', own:'Srpski', script:1},
  {id:'slo', name:'Slovak', own:'Slovenčina'},
  {id:'slv', name:'Slovenian', own:'Slovenščina'},
  {id:'spa', name:'Spanish', own:'Español', alias:'castilian'},
  {id:'swa', name:'Swahili', own:'Kiswahili'},
  {id:'swe', name:'Swedish', own:'Svenska'},
  {id:'fil', name:'Tagalog', own:'Tagalog', alias:'filipino'},
  {id:'tel', name:'Telugu', own:'తెలుగు', script:1},
  {id:'tha', name:'Thai', own:'ภาษาไทย', script:1},
  {id:'tur', name:'Turkish', own:'Türkçe'},
  {id:'ukr', name:'Ukrainian', own:'Українська', script:1},
  {id:'urd', name:'Urdu', own:'اردو', script:1},
  {id:'vie', name:'Vietnamese', own:'Tiếng Việt'},
  {id:'yor', name:'Yoruba', own:'Yorùbá'},
];

/* Free language pairs today: English from Ukrainian and English from Russian */
const FREE = ['eng<ukr', 'eng<rus'];

/* Courses in progress, last opened first. words = [mastered, learning, new] */
const COURSES = () => [
  {to:'tha', from:'eng', level:4, crowns:10, progress:40, words:[320, 290, 190], topics:['daily', 'sweet', 'inlaws']},
  {to:'spa', from:'eng', level:1, crowns:3, progress:4, words:[6, 14, 12], topics:['restaurant', 'around']},
  {to:'est', from:'eng', level:2, crowns:7, progress:9, words:[21, 38, 19], topics:[]},
  {to:'ger', from:'tha', level:3, crowns:9, progress:16, words:[64, 71, 33], topics:['office', 'interview', 'smalltalk', 'paying']},
  {to:'eng', from:'ukr', level:2, crowns:6, progress:8, words:[18, 41, 25], topics:['greetings']},
];

/* CEFR bands. from = first Ling level of the band. PLACEHOLDER numbers: only "Level 10 = A2" comes from Mike's brief. */
const BANDS = [
  {id:'A1', name:'Beginner', from:1, can:'Introduce yourself and handle simple, everyday phrases.'},
  {id:'A2', name:'Elementary', from:10, can:'Talk about family, shopping and daily routines.'},
  {id:'B1', name:'Intermediate', from:20, can:'Manage most situations while travelling and share opinions.'},
  {id:'B2', name:'Upper intermediate', from:30, can:'Chat with native speakers without strain.'},
];
const MAX_LEVEL = 40;

/* Topics and sub-topics from the team's onboarding prototype */
const THEMES = [
  {id:"food", name:"Food and drinks", subs:[["restaurant","Ordering at a restaurant"], ["street","Street food"], ["drinks","Drinks and coffee"], ["cooking","Cooking at home"], ["allergies","Allergies and preferences"]]},
  {id:"travel", name:"Travel", subs:[["airport","At the airport"], ["around","Getting around"], ["hotel","Hotel check-in"], ["directions","Asking for directions"], ["beach","Beach and islands"]]},
  {id:"people", name:"Meeting people", subs:[["greetings","Greetings and introductions"], ["smalltalk","Small talk"], ["plans","Making plans"], ["hobbies","Hobbies"], ["goodbye","Saying goodbye"]]},
  {id:"dating", name:"Dating and partner", subs:[["firstdate","First date"], ["sweet","Sweet words"], ["daily","Daily life together"], ["inlaws","Meeting the family"], ["makeup","Arguments and making up"]]},
  {id:"family", name:"Family", subs:[["members","Family members"], ["home","At home"], ["children","Children"], ["celebrations","Celebrations"], ["visiting","Visiting relatives"]]},
  {id:"work", name:"Work and career", subs:[["office","In the office"], ["meetings","Meetings"], ["interview","Job interview"], ["emailphone","Email and phone"], ["lunch","Colleagues and lunch"]]},
  {id:"shopping", name:"Shopping and money", subs:[["market","At the market"], ["clothes","Clothes"], ["paying","Paying and prices"], ["bargaining","Bargaining"], ["online","Online shopping"]]},
  {id:"health", name:"Health", subs:[["pharmacy","At the pharmacy"], ["doctor","Seeing a doctor"], ["body","Body parts"], ["unwell","Feeling unwell"], ["fitness","Fitness and exercise"]]},
];
/* Same step order as the onboarding prototype: each topic builds on the ones before it */
const STEP = {
  greetings:1, smalltalk:1, goodbye:1, members:1, paying:1,
  restaurant:2, street:2, drinks:2, around:2, directions:2, airport:2, hotel:2, market:2, clothes:2, home:2, hobbies:2, plans:2, body:2, pharmacy:2,
  firstdate:3, sweet:3, daily:3, celebrations:3, visiting:3, children:3, cooking:3, allergies:3, beach:3, unwell:3, doctor:3, fitness:3, bargaining:3, online:3, lunch:3, office:3,
  inlaws:4, makeup:4, meetings:4, interview:4, emailphone:4,
};
const STEP_NAME = {1:'First words', 2:'Everyday', 3:'Conversations', 4:'Specialised'};
/* Words learned out of 10 per topic (placeholder) */
const TOPIC_DONE = {daily:7, sweet:3, restaurant:4, smalltalk:10, paying:6, office:1, greetings:5};

/* Sample words: [word, romanisation, meaning, topic, status 0 new / 1 learning / 2 mastered].
   Thai comes from the team's onboarding prototype, where it is marked DRAFT, UNCHECKED. The other languages are drafts too. */
const WORDS = {
  tha:[
    ["ฉันรักคุณ","chan rak khun","I love you","sweet",2],
    ["ที่รัก","thi rak","darling","sweet",2],
    ["คิดถึง","khit thueng","to miss","sweet",1],
    ["หัวใจ","hua jai","heart","sweet",2],
    ["กอด","kot","hug","sweet",0],
    ["จูบ","jup","kiss","sweet",1],
    ["เสมอ","sa-moe","always","sweet",2],
    ["มีความสุข","mi khwam suk","happy","sweet",1],
    ["ด้วยกัน","duai kan","together","sweet",0],
    ["ห่วง","huang","to care about","sweet",1],
    ["ตื่น","tuen","to wake up","daily",2],
    ["นอน","non","to sleep","daily",2],
    ["อาบน้ำ","ap nam","to shower","daily",1],
    ["ทำความสะอาด","tham khwam sa-at","to clean","daily",2],
    ["ล้างจาน","lang jaan","to wash dishes","daily",0],
    ["ไปทำงาน","pai tham ngan","to go to work","daily",1],
    ["กลับบ้าน","klap ban","to come home","daily",2],
    ["เหนื่อย","nueai","tired","daily",1],
    ["หิว","hio","hungry","daily",0],
    ["ช่วย","chuai","to help","daily",1],
    ["พ่อแม่","pho mae","parents","inlaws",2],
    ["แม่","mae","mother","inlaws",2],
    ["พ่อ","pho","father","inlaws",1],
    ["สุภาพ","su-phap","polite","inlaws",2],
    ["ของขวัญ","khong khwan","gift","inlaws",0],
    ["เคารพ","khao-rop","to respect","inlaws",1],
    ["ไหว้","wai","to greet with a wai","inlaws",2],
    ["พี่","phi","older sibling","inlaws",1],
    ["น้อง","nong","younger sibling","inlaws",0],
    ["ยินดีต้อนรับ","yin-di ton-rap","welcome","inlaws",1],
    ["สวัสดี","sa-wat-di","hello","greetings",2],
    ["ฉันชื่อ","chan chue","my name is","greetings",2],
    ["ยินดีที่ได้รู้จัก","yin-di thi dai ru-jak","nice to meet you","greetings",1],
    ["สบายดีไหม","sa-bai di mai","how are you?","greetings",2],
    ["สบายดี","sa-bai di","I'm fine","greetings",0],
    ["ขอบคุณ","khop khun","thank you","greetings",1],
    ["ขอโทษ","kho thot","sorry","greetings",2],
    ["ใช่","chai","yes","greetings",1],
    ["ไม่","mai","no","greetings",0],
    ["เพื่อน","phuean","friend","greetings",1],
    ["กาแฟ","ka-fae","coffee","drinks",2],
    ["ชา","cha","tea","drinks",2],
    ["เย็น","yen","iced","drinks",1],
    ["ร้อน","ron","hot","drinks",2],
    ["นม","nom","milk","drinks",0],
    ["น้ำตาล","nam-tan","sugar","drinks",1],
    ["ไม่ใส่น้ำตาล","mai sai nam-tan","no sugar","drinks",2],
    ["น้ำผลไม้","nam phon-la-mai","juice","drinks",1],
    ["เบียร์","bia","beer","drinks",0],
    ["แก้ว","kaeo","glass","drinks",1],
  ],
  spa:[["hola","","hello","greetings",2],["gracias","","thank you","greetings",2],["la cuenta","","the bill","restaurant",1],["el agua","","water","drinks",1],["la mesa","","table","restaurant",1],["la calle","","street","around",0],["el tren","","train","around",0]],
  est:[["tere","","hello","greetings",2],["aitäh","","thank you","greetings",2],["jah","","yes","greetings",1],["ei","","no","greetings",1],["vesi","","water","drinks",1],["leib","","bread","restaurant",0]],
  ger:[["Hallo","","hello","greetings",2],["danke","","thank you","greetings",2],["das Büro","","office","office",1],["die Arbeit","","work","office",1],["der Preis","","price","paying",1],["bezahlen","","to pay","paying",0],["der Termin","","appointment","interview",0]],
  eng:[["hello","","привіт","greetings",2],["thank you","","дякую","greetings",2],["name","","ім’я","greetings",1],["water","","вода","drinks",1],["friend","","друг","greetings",0]],
};
