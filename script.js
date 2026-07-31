/* ================= UTIL ================= */
const uid = () => Math.random().toString(36).slice(2,10);
const now = () => Date.now();
const pick = arr => arr[Math.floor(Math.random()*arr.length)];
const pickN = (arr,n) => { const c=[...arr]; const r=[]; while(r.length<n && c.length){ r.push(c.splice(Math.floor(Math.random()*c.length),1)[0]); } return r; };
const randInt=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
function esc(s){ return (s||'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function timeAgo(ts){
  const s = Math.floor((now()-ts)/1000);
  if(s<60) return 'همین الان';
  if(s<3600) return Math.floor(s/60)+' دقیقه پیش';
  if(s<86400) return Math.floor(s/3600)+' ساعت پیش';
  return Math.floor(s/86400)+' روز پیش';
}
function toast(msg){
  const t=document.getElementById('toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(window._toastT); window._toastT=setTimeout(()=>t.classList.remove('show'),2200);
}
function avatarUrl(seed){ return `https://picsum.photos/seed/${encodeURIComponent(seed)}/200/200`; }
function photoUrl(seed){ return `https://picsum.photos/seed/${encodeURIComponent(seed)}/700/875`; }

const SAMPLE_VIDEOS = [
  'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
  'https://storage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4'
];

const GRADIENTS = [
  'linear-gradient(135deg,#ff9a9e,#fad0c4)','linear-gradient(135deg,#a18cd1,#fbc2eb)',
  'linear-gradient(135deg,#fbc2eb,#a6c1ee)','linear-gradient(135deg,#84fab0,#8fd3f4)',
  'linear-gradient(135deg,#f6d365,#fda085)','linear-gradient(135deg,#96fbc4,#f9f586)',
  'linear-gradient(135deg,#4facfe,#00f2fe)','linear-gradient(135deg,#43e97b,#38f9d7)',
  'linear-gradient(135deg,#fa709a,#fee140)','linear-gradient(135deg,#30cfd0,#330867)',
  'linear-gradient(135deg,#a8edea,#fed6e3)','linear-gradient(135deg,#ff9a8b,#ff6a88)'
];

const FIRST_NAMES = ['نگین','آرش','سارا','مانی','هستی','پارسا','ترانه','کیان','یگانه','بردیا','رها','آیدا','شایان','مهرسا','آرمین','دیبا','رادین','ثنا','پویا','لیلا','امیرحسین','نیکا','آراد','ویدا','بهراد','یاسمن','کاوه','رزا','سپهر','النا','ماهان','رومینا','دانیال','آوا','آرتین','ملیکا','سینا','پرنیا','بنیامین','مهتاب','کامیار','ستایش','رایان','گلنوش','آیناز','فرهاد','رونیکا','سام','الینا','یاشار','آرمیتا','بابک','ترنم','حسام','دلارام','رستا','زهرا','ژینا','سروش','شیدا','عرفان','غزل','فاطیما','کوروش','مهیار','نازلی','هومن','یلدا'];
const HANDLE_WORDS = ['sunny','urban','wild','cozy','retro','pixel','nova','echo','lush','drift','glow','zen','spark','vivid','frost','mellow','indigo','cedar','opal','amber','lumen','quartz','breeze','nimbus','ember','clover','saffron','onyx','marble','willow','crimson','maple','fable','orbit','tidal','solace','rune','ashen','coral','ivy'];

const CATEGORIES = {
  travel:{tags:['#سفر','#گردش','#wanderlust','#travel_diary'],caps:[
    'یه روز فوق‌العاده تو دل طبیعت 🌍','دلم برای این منظره تنگ می‌شه','سفر بعدی رو کجا بریم؟ پیشنهاد بدید!','گم شدن تو جاده‌های ناشناس بهترین حسه','هوای این شهر آدمو عاشق می‌کنه','یه نقشه، یه کوله، و کلی اتفاق جدید']},
  food:{tags:['#فودی','#آشپزی','#foodporn','#خوشمزه'],caps:[
    'امشب یه چیز خاص درست کردم 😋','دستور پخت این یکی رو تو استوری میذارم','عاشق این ترکیب طعم شدم','یه میز کامل برای دورهمی امشب','این کیک رو خودم پختم، نظرتون چیه؟','آشپزی بهترین درمان یه روز خسته‌کننده‌ست']},
  fitness:{tags:['#فیتنس','#تمرین','#gymlife','#سلامتی'],caps:[
    'یه جلسه تمرین سنگین ولی می‌ارزید 💪','هدف امروز: یه قدم جلوتر از دیروز','بدون انگیزه شروع کردم، با انرژی تموم کردم','روتین صبحگاهی که زندگیمو عوض کرد','استراحت هم بخشی از تمرینه','۳۰ روز پشت‌سرهم، همچنان ادامه‌دار']},
  art:{tags:['#هنر','#نقاشی','#art','#خلاقیت'],caps:[
    'این اثر رو سه روز طول کشید تا کامل بشه','وقتی رنگ‌ها حرف می‌زنن 🎨','یه کار جدید از استودیوی شخصی','ایده‌ش از یه خواب عجیب اومد','هنوز کامل نشده ولی دوستش دارم','هنر یعنی گفتن چیزی که کلمه کم میاره']},
  tech:{tags:['#تکنولوژی','#گجت','#tech','#کدنویسی'],caps:[
    'این ابزار جدید کارمو راحت‌تر کرد','یه پروژه‌ی کوچیک که تمومش کردم','ستاپ جدید میز کارم آماده شد','تست یه گجت تازه از راه رسیده','کدنویسی نصف شب، بهترین زمانشه','باگ امروز بعد از ۴ ساعت حل شد 🎉']},
  pet:{tags:['#حیوان_خانگی','#pet','#بامزه'],caps:[
    'امروز خیلی بازیگوش بود 🐾','این چشم‌ها رو نگاه کن!','یه خواب راحت بعد از یه روز پرانرژی','دوستِ چهارپای من','هر روز باهاش عاشق‌ترم می‌شم','رفیق همیشگی خونه']},
  fashion:{tags:['#فشن','#استایل','#مد','#ootd'],caps:[
    'استایل امروز، ساده و شیک','یه ترکیب رنگی که خیلی دوست داشتم','از فروشگاه محلی پیدا کردم','گاهی راحتی مهم‌تر از همه چیزه','نظرتون درباره این ست چیه؟','مینیمال ولی متفاوت']},
  music:{tags:['#موسیقی','#music','#کنسرت'],caps:[
    'این آهنگ این هفته تو پلی‌لیستمه','یه شب فراموش‌نشدنی تو کنسرت','تمرین امروز با ساز جدید','موسیقی بهترین درمانه','این ملودی از سرم بیرون نمی‌ره','صدای گیتار امشب متفاوت بود']},
  nature:{tags:['#طبیعت','#nature','#آرامش'],caps:[
    'سکوت طبیعت، بهترین موسیقیه','یه غروب که ارزش دیدن داشت','هوای پاک، حس بهتر','این مسیر رو امروز کشف کردم','گاهی باید فقط نگاه کرد و ساکت موند','رنگ‌های پاییز امسال خاص‌تره']},
  gaming:{tags:['#گیم','#gaming','#بازی'],caps:[
    'امشب یه رکورد جدید زدم 🎮','این بازی جدید واقعا سرگرم‌کننده‌ست','استریم امشب رو از دست ندید','ساعت‌ها پای این بازی بودم','تیم امشب عالی بود!','باس فایت امشب رو بالاخره بردیم']},
  books:{tags:['#کتاب','#مطالعه','#books'],caps:[
    'این کتاب رو تموم کردم، پیشنهادش می‌کنم','یه بعدازظهر آروم با یه فنجون چای و کتاب','جمله‌ای که امروز نشونم داد چقدر درسته','کتابخونه‌ی شخصیم داره بزرگ‌تر می‌شه','دنبال پیشنهاد کتاب بعدی هستم','فصل آخر همیشه سخت‌ترینه']},
  coffee:{tags:['#قهوه','#coffee','#کافه'],caps:[
    'شروع روز با یه قهوه‌ی خوب ☕','این کافه رو تازه کشف کردم','لاته‌آرت امروز رو ببینید','قهوه‌ی خونگی امروز صبح','بدون قهوه روز شروع نمی‌شه','بوی قهوه‌ی تازه‌دم همه‌چیزو بهتر می‌کنه']},
  car:{tags:['#ماشین','#car','#جاده'],caps:[
    'یه دور زدن تو جاده‌های خلوت','این ماشین عشقمه واقعا','سرویس امروز انجام شد، آماده‌ی جاده‌ایم','غروب و یه جاده‌ی خالی','صدای موتور، بهترین موسیقی','یه سفر جاده‌ای دیگه در راهه']},
  photography:{tags:['#عکاسی','#photography','#لحظه'],caps:[
    'این نور رو نمی‌شد از دست داد','یه لحظه‌ی ناب که ثبت شد','تنظیمات دوربین امروز کامل بود','عکاسی خیابونی امروز','این قاب رو خیلی دوست دارم','گاهی یه عکس، هزار حرفه']},
  comedy:{tags:['#طنز','#خنده','#funny'],caps:[
    'امروز اینو دیدم و از خنده ترکیدم 😂','یه خاطره‌ی خنده‌دار از دیروز','این موقعیت غیرقابل پیش‌بینی بود','گاهی باید به زندگی خندید','این ویدیو حسابی خندوندم','خنده بهترین دارو، جدی میگم']},
  sport:{tags:['#ورزش','#sport','#فوتبال'],caps:[
    'بازی امروز نفس‌گیر بود','تمرین تیمی امروز عالی پیش رفت','این گل رو باید هزار بار ببینید','آماده‌ی مسابقه‌ی آخر هفته‌ایم','ورزش یعنی نظم و پشتکار','رکورد شخصیمو امروز شکستم']},
  movie:{tags:['#فیلم','#سینما','#movie'],caps:[
    'این فیلم رو دیشب تموم کردم، عالی بود','یه شب سینمایی با دوستان','صحنه‌ی آخرش هنوز تو ذهنمه','پیشنهاد فیلم برای این هفته می‌خواید؟','موسیقی متنش فوق‌العاده بود','دوباره این فیلمو دیدم و بازم گریه کردم']},
  business:{tags:['#کسب_و_کار','#business','#استارتاپ'],caps:[
    'امروز یه قدم بزرگ برای تیم برداشتیم','جلسه‌ی امروز نتیجه‌ی خوبی داشت','یه ایده‌ی جدید داریم روش کار می‌کنیم','رشد این ماه واقعا خوب بود','پشت هر موفقیت، کلی تلاش پنهانه','مشتری اول ما امروز رضایتشو اعلام کرد']},
  garden:{tags:['#باغبانی','#garden','#گیاه'],caps:[
    'این گلدون بالاخره جوونه زد 🌱','باغچه‌ی کوچیک من هر روز بزرگ‌تر می‌شه','صبح زود آب دادن به گیاه‌ها آرامش خاصی داره','این گل رو از بذر خودم کاشتم','طبیعت همیشه یاد میده صبور باش','برداشت اولین سبزی خونگی امسال']},
  beauty:{tags:['#زیبایی','#beauty','#skincare'],caps:[
    'روتین امشب پوستم رو امتحان کردم','این محصول واقعا نتیجه داد','یه میکاپ ساده برای امروز','مراقبت از پوست، سرمایه‌گذاری روی خودته','رنگ رژ امروز رو دوست دارید؟','خودمراقبتی هفتگی یادتون نره']}
};
const CAT_KEYS = Object.keys(CATEGORIES);
const CAT_LABELS = {travel:'سفر',food:'غذا',fitness:'فیتنس',art:'هنر',tech:'تکنولوژی',pet:'حیوانات',fashion:'فشن',music:'موسیقی',nature:'طبیعت',gaming:'گیم',books:'کتاب',coffee:'قهوه',car:'ماشین',photography:'عکاسی',comedy:'طنز',sport:'ورزش',movie:'فیلم',business:'کسب‌وکار',garden:'باغبانی',beauty:'زیبایی'};
const COMMENTS_BANK = ['عالیه😍','چه عکس قشنگی','خیلی خفنه🔥','دقیقا همینو میخواستم ببینم','وای چقدر باحاله','دمت گرم👏','این بهترین پستته تا الان','کاش منم اونجا بودم','چقدر خوشگل شده','مرسی که به اشتراک گذاشتی','فوق‌العادس مرسی','این ایده رو عاشقشم','چجوری اینقدر خلاقی؟','بی‌نظیره واقعا','هزار بار میبینمش بازم قشنگه','😍😍😍','این دقیقا انرژی‌ای بود که امروز لازم داشتم','چه ترکیب رنگی قشنگی','واقعا الهام‌بخشه','عالی شده، آفرین','بهترین پست امروز رو دیدم😂','یه لایک از من قبوله؟','این حس ناب رو کجا می‌تونم پیدا کنم','خیلی وقته دنبال همچین چیزی می‌گشتم','ادامه بده لطفا بیشتر از این می‌خوایم'];
const DM_REPLIES = ['سلام😊 خوبی؟','ممنون که پیام دادی!','آره دقیقا همینطوره','باشه حتما، خبرت می‌کنم','چه خبرا؟ 😄','فعلا یکم سرم شلوغه، بعد باهات حرف می‌زنم','😂😂😂 دقیقا','واقعا؟ جدی میگی؟','عالیه پس!','منتظر بمون یه چیزی برات میفرستم','وای چقدر خوشحال شدم شنیدم','بریم یه روز با هم قرار بذاریم','دمت گرم که یادمی','چه پیشنهاد خوبی!','هنوز تصمیم نگرفتم ولی حتما بهت میگم','الان یکم درگیرم، شب جواب میدم مفصل','مرسی که وقت گذاشتی برام بنویسی','😊 خیلی خوشحالم کردی'];

function buildBots(n){
  const bots=[]; const usedNames=new Set();
  for(let i=0;i<n;i++){
    let name;
    do{ name = pick(FIRST_NAMES) + ' ' + pick(['','رضایی','محمدی','کریمی','یوسفی','صادقی','نوری','عزیزی','حیدری','قاسمی']).trim(); }while(usedNames.has(name)&&usedNames.size<n);
    usedNames.add(name);
    const cat = pick(CAT_KEYS);
    const handle = pick(HANDLE_WORDS)+randInt(10,999);
    bots.push({
      id:'bot_'+uid(), name: name || pick(FIRST_NAMES), handle:'@'+handle, category: cat,
      avatarSeed: handle+'-av-'+i,
      bio: pick(['عاشق '+(CATEGORIES[cat].tags[0]||'زندگی')+' 🌟','هر روز یه چیز جدید ✨','دنیای کوچیک من اینجاست 📍','به اشتراک گذاشتن لحظه‌ها 💫','همیشه در حال یادگیری 🌱']),
      followers: randInt(120, 89000)
    });
  }
  return bots;
}
const BOTS = buildBots(100);
function botById(id){ return BOTS.find(b=>b.id===id); }

function genCaption(cat){
  const c = CATEGORIES[cat]; const cap = pick(c.caps);
  const tags = pickN(c.tags, randInt(1,2)).join(' ');
  return cap + '\\n' + tags;
}
function genPost(bot, seedExtra){
  const type = pick(['photo','photo','photo','video','video','note']);
  const post = { id:'p_'+uid(), authorId:bot.id, ts: now()-randInt(0,3600*1000), type, caption: genCaption(bot.category), comments:[], likeCount: randInt(20,4200) };
  if(type==='note'){ post.gradient = pick(GRADIENTS); }
  else if(type==='video'){ post.videoSrc = pick(SAMPLE_VIDEOS); }
  else {
    const n = Math.random()<0.35 ? randInt(2,4) : 1;
    post.images = Array.from({length:n}, (_,i)=>photoUrl(bot.id+'-'+seedExtra+'-'+i+'-'+uid()));
  }
  const nc = randInt(0,4);
  for(let i=0;i<nc;i++){ const cbot = pick(BOTS); post.comments.push({id:uid(), authorId:cbot.id, text:pick(COMMENTS_BANK), ts: post.ts+randInt(1000,900000)}); }
  return post;
}
function genStoryItem(bot){ return {id:'s_'+uid(), authorId:bot.id, ts:now()-randInt(0,7200*1000), img: photoUrl(bot.id+'-story-'+uid())}; }

/* ================= STORAGE ================= */
async function loadWorld(){ try{ const r = await window.storage.get('world', true); return r? JSON.parse(r.value): null; }catch(e){ return null; } }
async function saveWorld(w){ try{ await window.storage.set('world', JSON.stringify(w), true); }catch(e){ console.error('save world failed', e); } }
async function loadMe(){ try{ const r = await window.storage.get('me', false); return r? JSON.parse(r.value): null; }catch(e){ return null; } }
async function saveMe(m){ try{ await window.storage.set('me', JSON.stringify(m), false); }catch(e){ console.error('save me failed', e); } }

const sessionId = uid();
async function loadPresence(){ try{ const r = await window.storage.get('presence', true); return r? JSON.parse(r.value): {}; }catch(e){ return {}; } }
async function savePresence(p){ try{ await window.storage.set('presence', JSON.stringify(p), true); }catch(e){ console.error('presence save failed', e); } }
async function updatePresence(){
  let p = await loadPresence();
  const cutoff = now()-45000;
  Object.keys(p).forEach(k=>{ if(p[k] < cutoff) delete p[k]; });
  p[sessionId] = now();
  await savePresence(p);
  const count = Object.keys(p).length;
  const lbl = document.getElementById('onlineCountLbl');
  if(lbl) lbl.textContent = count+' '+(count===1?'کاربر آنلاین (شما)':'کاربر آنلاین');
}
function isVerified(b){ return !!b && b.followers > 50000; }
function verifiedBadge(b){ return isVerified(b) ? `<svg class="verified" width="14" height="14" viewBox="0 0 24 24" fill="var(--ig-blue)"><path d="M12 2 14.5 4.5 18 4l.5 3.5L22 9l-1.5 3L22 15l-3.5 1.5L18 20l-3.5-.5L12 22l-2.5-2.5L6 20l-.5-3.5L2 15l1.5-3L2 9l3.5-1.5L6 4l3.5.5L12 2Z"/><path d="M9 12l2 2 4-4" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>` : ''; }

let WORLD = null, ME = null, currentView='home', currentOpenChatBot=null, worldSignature='';

function defaultWorld(){
  const posts=[]; const storiesByBot={};
  BOTS.forEach(b=>{
    const npost = randInt(0,2);
    for(let i=0;i<npost;i++) posts.push(genPost(b,i));
    if(Math.random()<0.6){ const n=randInt(1,3); storiesByBot[b.id]=Array.from({length:n},()=>genStoryItem(b)); }
  });
  posts.sort((a,b)=>b.ts-a.ts);
  const liveBots = pickN(BOTS, randInt(2,4)).map(b=>b.id);
  return {posts, storiesByBot, liveBots, lastTick: now()};
}
function defaultMe(){
  return {
    name:'کاربر من', handle:'@my_account', bio:'به نگین‌گرام خوش اومدید ✨',
    avatarSeed:'me-'+uid(), following: pickN(BOTS, 10).map(b=>b.id),
    myPosts: [], savedPosts: [], likedPosts: [], dm:{}, dmUnread:{}, seenStories:[],
    activity: [], activityUnread:0, darkMode:false
  };
}
function pushActivity(text, avatarSeed){
  ME.activity.unshift({text, ts:now(), avatarSeed}); ME.activity = ME.activity.slice(0,80);
  ME.activityUnread = (ME.activityUnread||0)+1;
}
function worldSig(w){ return (w.posts.length)+'_'+(w.posts[0]?w.posts[0].id:'')+'_'+(w.liveBots||[]).join(',')+'_'+Object.keys(w.storiesByBot||{}).length; }

/* ================= INIT ================= */
async function init(){
  WORLD = await loadWorld();
  if(!WORLD){ WORLD = defaultWorld(); await saveWorld(WORLD); }
  ME = await loadMe();
  if(!ME){ ME = defaultMe(); await saveMe(ME); }
  if(ME.darkMode) document.body.classList.add('dark');
  document.getElementById('navAvatar').src = avatarUrl(ME.avatarSeed);
  worldSignature = worldSig(WORLD);
  renderAll();
  setInterval(tick, 18000);
  setInterval(syncPoll, 5000);
  setInterval(updatePresence, 7000);
  updatePresence();
  tick(true);
}
function renderAll(){
  renderStories(); renderLiveStrip(); renderSuggested(); renderFeed(); renderExplore(); renderReels(); renderDirect(); renderProfile(); renderActivity(); updateBadges();
}
function updateBadges(){
  document.getElementById('dmBellBtn').setAttribute('data-count', String(Object.values(ME.dmUnread||{}).reduce((a,b)=>a+b,0)));
  const nb = document.getElementById('activityNavBadge');
  if(ME.activityUnread>0){ nb.style.display='block'; nb.textContent = ME.activityUnread>99?'99+':ME.activityUnread; } else { nb.style.display='none'; }
}

/* ================= REAL-TIME SYNC (lightweight, read-only) ================= */
async function syncPoll(){
  const fresh = await loadWorld();
  if(!fresh) return;
  const sig = worldSig(fresh);
  if(sig !== worldSignature){
    worldSignature = sig;
    WORLD = fresh;
    renderStories(); renderLiveStrip(); renderSuggested(); renderFeed(); renderExplore(); renderReels(); renderDirect();
  }
}

/* ================= SIMULATION TICK (writes new bot activity) ================= */
async function tick(silent){
  const fresh = await loadWorld(); if(fresh) WORLD = fresh;
  let notif=null;
  const roll = Math.random();
  if(roll<0.32){
    const b = pick(BOTS); const p = genPost(b, uid()); p.ts = now();
    WORLD.posts.unshift(p); WORLD.posts = WORLD.posts.slice(0,500);
    if(ME.following.includes(b.id) && !silent) notif = b.name+' یک پست جدید گذاشت';
  } else if(roll<0.5){
    const b = pick(BOTS);
    if(!WORLD.storiesByBot) WORLD.storiesByBot={};
    const arr = (WORLD.storiesByBot[b.id]||[]).filter(s=>now()-s.ts < 24*3600*1000);
    arr.unshift(genStoryItem(b));
    WORLD.storiesByBot[b.id] = arr.slice(0,4);
  } else if(roll<0.65){
    WORLD.liveBots = Math.random()<0.5 ? pickN(BOTS, randInt(1,3)).map(b=>b.id) : [];
  } else if(roll<0.82 && WORLD.posts.length){
    const p = pick(WORLD.posts.slice(0,25));
    const cbot = pick(BOTS);
    p.comments.push({id:uid(), authorId:cbot.id, text:pick(COMMENTS_BANK), ts:now()});
    p.comments = p.comments.slice(-50);
    if(p.authorId==='me' && !silent) notif = cbot.name+' روی پست شما کامنت گذاشت';
  } else {
    if(ME.myPosts.length && Math.random()<0.5){
      const wp = WORLD.posts.find(x=>x.id===pick(ME.myPosts));
      if(wp){ wp.likeCount += randInt(1,15); const cbot=pick(BOTS); if(!notif) notif = cbot.name+' پست شما را لایک کرد'; }
    } else if(!notif && Math.random()<0.3){ notif = pick(BOTS).name+' شما را دنبال کرد'; }
  }
  if(notif){ pushActivity(notif, pick(BOTS).avatarSeed); await saveMe(ME); if(!silent) toast(notif); updateBadges(); }
  await saveWorld(WORLD);
  worldSignature = worldSig(WORLD);
  renderAll();
}

/* ================= VIEW SWITCH ================= */
function showView(name){
  currentView = name;
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+name).classList.add('active');
  if(name==='direct') renderDirect();
  if(name==='profile') renderProfile();
  if(name==='activity'){ ME.activityUnread=0; saveMe(ME); updateBadges(); renderActivity(); }
  if(name==='explore') renderExplore();
  if(name==='reels') renderReels();
}

/* ================= STORIES (multi-item with progress) ================= */
function renderStories(){
  const el = document.getElementById('storiesRow');
  const map = WORLD.storiesByBot || {};
  let html = `<div class="story-item" onclick="openMyStory()">
      <div class="story-ring seen"><img src="${avatarUrl(ME.avatarSeed)}"></div>
      <div class="story-name">استوری شما</div></div>`;
  Object.keys(map).forEach(bid=>{
    const b = botById(bid); if(!b || !map[bid].length) return;
    const allSeen = map[bid].every(s=>(ME.seenStories||[]).includes(s.id));
    html += `<div class="story-item" onclick="openStory('${bid}')">
      <div class="story-ring ${allSeen?'seen':''}"><img src="${avatarUrl(b.avatarSeed)}"></div>
      <div class="story-name">${esc(b.name)}</div></div>`;
  });
  el.innerHTML = html;
}
function openMyStory(){
  showModal(`<div class="sheet-head"><h3>استوری شما</h3><button class="close-x" onclick="closeModal()">✕</button></div>
  <div style="padding:16px;text-align:center;color:var(--ig-gray);">هنوز استوری‌ای نذاشتید. از دکمه‌ی + برای ساخت پست یا استوری استفاده کنید.</div>`);
}
let storyState=null;
function openStory(bid){
  const items = (WORLD.storiesByBot||{})[bid]||[];
  if(!items.length) return;
  const b = botById(bid);
  storyState = {bid, idx:0, items, timer:null};
  renderStoryFrame();
}
function renderStoryFrame(){
  const {bid, idx, items} = storyState;
  const b = botById(bid);
  const s = items[idx];
  if(!ME.seenStories.includes(s.id)){ ME.seenStories.push(s.id); saveMe(ME); }
  const bars = items.map((it,i)=>`<div style="flex:1;height:2.5px;background:rgba(255,255,255,.4);border-radius:2px;overflow:hidden;"><div id="storybar${i}" style="height:100%;width:${i<idx?'100':'0'}%;background:#fff;"></div></div>`).join('');
  document.getElementById('modalRoot').innerHTML = `
  <div class="modal-overlay center" onclick="if(event.target===this)closeStory()">
    <div style="width:100%;max-width:430px;background:#000;border-radius:10px;overflow:hidden;position:relative;">
      <div style="display:flex;gap:4px;padding:8px 10px 0;">${bars}</div>
      <div style="padding:10px;display:flex;align-items:center;gap:8px;">
        <img src="${avatarUrl(b.avatarSeed)}" style="width:30px;height:30px;border-radius:50%;">
        <span style="color:#fff;font-size:13px;font-weight:600;">${esc(b.name)}</span>
        <span style="color:#ccc;font-size:11px;">${timeAgo(s.ts)}</span>
        <button onclick="closeStory()" style="margin-right:auto;background:none;border:none;color:#fff;font-size:18px;">✕</button>
      </div>
      <img src="${s.img}" style="width:100%;display:block;max-height:65vh;object-fit:cover;">
      <div style="position:absolute;inset:0;top:40px;display:flex;">
        <div style="flex:1;" onclick="storyPrev()"></div>
        <div style="flex:1;" onclick="storyNext()"></div>
      </div>
    </div>
  </div>`;
  clearInterval(storyState.timer);
  const bar = document.getElementById('storybar'+idx);
  let p=0;
  storyState.timer = setInterval(()=>{
    p+=2; if(bar) bar.style.width=p+'%';
    if(p>=100){ storyNext(); }
  },90);
  renderStories();
}
function storyNext(){
  if(storyState.idx < storyState.items.length-1){ storyState.idx++; renderStoryFrame(); }
  else { closeStory(); }
}
function storyPrev(){
  if(storyState.idx>0){ storyState.idx--; renderStoryFrame(); }
  else { closeStory(); }
}
function closeStory(){ if(storyState) clearInterval(storyState.timer); storyState=null; document.getElementById('modalRoot').innerHTML=''; renderStories(); }

/* ================= LIVE STRIP / LIST ================= */
function renderLiveStrip(){
  const el = document.getElementById('liveStrip'); const bell = document.getElementById('liveBellBtn');
  if(!WORLD.liveBots.length){ el.style.display='none'; bell.setAttribute('data-count','0'); return; }
  el.style.display='flex'; bell.setAttribute('data-count', String(WORLD.liveBots.length));
  el.innerHTML = WORLD.liveBots.map(bid=>{
    const b = botById(bid); if(!b) return '';
    return `<div class="lchip" onclick="watchLive('${bid}')"><img src="${avatarUrl(b.avatarSeed)}"><div class="lbl">LIVE</div><div class="lname">${esc(b.name)}</div></div>`;
  }).join('');
}
function openLiveList(){
  if(!WORLD.liveBots.length){ toast('در حال حاضر کسی لایو نیست'); return; }
  showModal(`<div class="sheet-head"><h3>در حال پخش زنده</h3><button class="close-x" onclick="closeModal()">✕</button></div>
  ${WORLD.liveBots.map(bid=>{const b=botById(bid); return `<div class="act-row" style="cursor:pointer" onclick="closeModal();watchLive('${bid}')">
    <img src="${avatarUrl(b.avatarSeed)}"><div><div class="atext"><b>${esc(b.name)}</b> در حال پخش زنده است</div><div class="atime">${randInt(30,4000)} بیننده</div></div></div>`}).join('')}`);
}

/* ================= FEED ================= */
function isFollowing(botId){ return ME.following.includes(botId); }
async function toggleFollow(botId){
  if(isFollowing(botId)){ ME.following = ME.following.filter(x=>x!==botId); }
  else { ME.following.push(botId); pushActivity('شما '+botById(botId).name+' را دنبال کردید', botById(botId).avatarSeed); updateBadges(); }
  await saveMe(ME); renderAll();
}
function allFeedPosts(){
  return [...WORLD.posts].filter(p=> p.authorId==='me' || isFollowing(p.authorId) || Math.random()<0.15).sort((a,b)=>b.ts-a.ts).slice(0,80);
}
function renderSuggested(){
  const el = document.getElementById('suggestedRow');
  const candidates = BOTS.filter(b=>!isFollowing(b.id));
  if(!candidates.length){ el.style.display='none'; return; }
  const picks = pickN(candidates, Math.min(8, candidates.length));
  el.style.display='flex';
  el.innerHTML = picks.map(b=>`
    <div class="sugg-card">
      <img src="${avatarUrl(b.avatarSeed)}" onclick="openBotProfile('${b.id}')">
      <div class="sname">${esc(b.name)}${verifiedBadge(b)}</div>
      <div class="scat">${CAT_LABELS[b.category]}</div>
      <button class="btn primary" style="padding:5px;font-size:11.5px;" onclick="toggleFollow('${b.id}')">دنبال کردن</button>
    </div>`).join('');
}
function postAuthor(p){
  if(p.authorId==='me') return {name:ME.name, avatarSeed:ME.avatarSeed, id:'me'};
  const b = botById(p.authorId); return b || {name:'کاربر', avatarSeed:'x', id:p.authorId};
}
function isLiked(p){ return ME.likedPosts.includes(p.id); }
function isSaved(p){ return ME.savedPosts.includes(p.id); }

function mediaHTML(p){
  if(p.type==='note') return `<div class="note-card" style="background:${p.gradient}">${esc(p.caption.split('\\n')[0])}</div>`;
  if(p.type==='video') return `<div class="media-wrap"><video src="${p.videoSrc}" muted loop playsinline preload="metadata" onclick="this.paused?this.play():this.pause()"></video><div class="play-badge"><svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></div></div>`;
  const imgs = p.images||[];
  if(imgs.length<=1) return `<div class="media-wrap"><img src="${imgs[0]}" loading="lazy"></div>`;
  return `<div class="media-wrap" id="car_${p.id}" data-idx="0">
    <img src="${imgs[0]}" loading="lazy">
    <div class="counter-badge">۱/${imgs.length}</div>
    <div class="carousel-nav left" onclick="carouselNav('${p.id}',-1)"></div>
    <div class="carousel-nav right" onclick="carouselNav('${p.id}',1)"></div>
    <div class="dots">${imgs.map((_,i)=>`<span class="${i===0?'on':''}"></span>`).join('')}</div>
  </div>`;
}
function carouselNav(pid, dir){
  const p = WORLD.posts.find(x=>x.id===pid) || (WORLD.posts.find(x=>x.id===pid));
  if(!p || !p.images) return;
  const wrap = document.getElementById('car_'+pid);
  let idx = parseInt(wrap.getAttribute('data-idx'))+dir;
  if(idx<0) idx=0; if(idx>p.images.length-1) idx=p.images.length-1;
  wrap.setAttribute('data-idx', idx);
  wrap.querySelector('img').src = p.images[idx];
  wrap.querySelector('.counter-badge').textContent = (idx+1)+'/'+p.images.length;
  wrap.querySelectorAll('.dots span').forEach((d,i)=>d.classList.toggle('on', i===idx));
}
function postHTML(p){
  const a = postAuthor(p); const liked = isLiked(p); const saved = isSaved(p);
  const isLive = WORLD.liveBots.includes(p.authorId);
  const capLines = p.caption.split('\\n');
  return `<div class="post" data-pid="${p.id}">
    <div class="post-head">
      <div class="post-user" onclick="openBotProfile('${a.id}')" style="cursor:pointer">
        <img src="${avatarUrl(a.avatarSeed)}"><span class="uname">${esc(a.name)}${a.id!=='me'?verifiedBadge(botById(a.id)):''}</span>${isLive?'<span class="live-tag">LIVE</span>':''}
      </div>
      <div style="display:flex;align-items:center;gap:6px;">
      ${a.id!=='me' ? `<button class="btn" style="flex:none;padding:4px 12px;font-size:12px;${isFollowing(a.id)?'':'background:var(--ig-blue);color:#fff;border:none;'}" onclick="toggleFollow('${a.id}')">${isFollowing(a.id)?'دنبال می‌کنید':'دنبال کردن'}</button>`:''}
      <button class="icon-btn" onclick="openPostMenu('${p.id}')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke-width="2"><circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg></button>
      </div>
    </div>
    ${mediaHTML(p)}
    <div class="post-actions">
      <div class="post-actions-left">
        <button class="icon-btn" onclick="toggleLike('${p.id}')"><svg width="24" height="24" viewBox="0 0 24 24" class="${liked?'heart-fill':''}" fill="none" stroke-width="2"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2 5 5.5 5 8 5 10 6.7 12 9c2-2.3 4-4 6.5-4C22 5 23.6 8.4 22 11.7 19.5 16.4 12 21 12 21Z"/></svg></button>
        <button class="icon-btn" onclick="openComments('${p.id}')"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M21 11.5a8.4 8.4 0 0 1-8.9 8.4 8.7 8.7 0 0 1-3.8-.9L3 21l1.9-4.7A8.4 8.4 0 0 1 3.5 11.5 8.4 8.4 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z"/></svg></button>
        <button class="icon-btn" onclick="sharePost('${p.id}')"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-width="2"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/></svg></button>
      </div>
      <button class="icon-btn" onclick="toggleSave('${p.id}')"><svg width="24" height="24" viewBox="0 0 24 24" class="${saved?'save-fill':''}" fill="none" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4V3Z"/></svg></button>
    </div>
    <div class="post-likes">${p.likeCount.toLocaleString('fa-IR')} لایک</div>
    <div class="post-caption"><b>${esc(a.name)}</b>${esc(capLines[0])}</div>
    ${capLines[1]?`<div class="post-caption" style="color:var(--ig-blue)">${esc(capLines[1])}</div>`:''}
    ${p.comments.length? `<div class="post-comments-link" onclick="openComments('${p.id}')">مشاهده همه‌ی ${p.comments.length} کامنت</div>`:''}
    <div class="post-time">${timeAgo(p.ts)}</div>
  </div>`;
}
function renderFeed(){
  const posts = allFeedPosts();
  document.getElementById('feed').innerHTML = posts.length? posts.map(postHTML).join('') : `<div class="empty">هنوز پستی برای نمایش نیست.<br>افراد بیشتری را دنبال کنید!</div>`;
}
async function toggleLike(pid){
  const p = WORLD.posts.find(x=>x.id===pid); if(!p) return;
  if(ME.likedPosts.includes(pid)){ ME.likedPosts = ME.likedPosts.filter(x=>x!==pid); p.likeCount--; }
  else { ME.likedPosts.push(pid); p.likeCount++; }
  await saveMe(ME); await saveWorld(WORLD); worldSignature=worldSig(WORLD);
  renderFeed(); renderExplore();
}
async function toggleSave(pid){
  if(ME.savedPosts.includes(pid)){ ME.savedPosts = ME.savedPosts.filter(x=>x!==pid); toast('از ذخیره‌شده‌ها حذف شد'); }
  else { ME.savedPosts.push(pid); toast('پست ذخیره شد'); }
  await saveMe(ME); renderFeed(); renderProfile();
}
function sharePost(pid){
  try{ navigator.clipboard.writeText('https://negingram.app/post/'+pid); }catch(e){}
  toast('لینک پست کپی شد 🔗');
}
function openPostMenu(pid){
  const p = WORLD.posts.find(x=>x.id===pid); if(!p) return;
  const mine = p.authorId==='me';
  let items = `<div class="menu-item" onclick="closeModal();sharePost('${pid}')">کپی لینک</div>`;
  if(mine){ items += `<div class="menu-item danger" onclick="deletePost('${pid}')">حذف پست</div>`; }
  else { items += `<div class="menu-item" onclick="closeModal();toggleFollow('${p.authorId}')">${isFollowing(p.authorId)?'لغو دنبال کردن':'دنبال کردن'}</div>
    <div class="menu-item danger" onclick="closeModal();toast('گزارش شما ثبت شد')">گزارش تخلف</div>`; }
  items += `<div class="menu-item" onclick="closeModal()">انصراف</div>`;
  showModal(items);
}
async function deletePost(pid){
  WORLD.posts = WORLD.posts.filter(x=>x.id!==pid);
  ME.myPosts = ME.myPosts.filter(x=>x!==pid);
  ME.savedPosts = ME.savedPosts.filter(x=>x!==pid);
  ME.likedPosts = ME.likedPosts.filter(x=>x!==pid);
  await saveWorld(WORLD); await saveMe(ME); worldSignature=worldSig(WORLD);
  closeModal(); renderAll(); toast('پست حذف شد');
}

/* double tap like */
document.addEventListener('dblclick', (e)=>{
  const media = e.target.closest('.media-wrap, .note-card');
  if(media){ const postEl = e.target.closest('.post'); if(postEl){ const pid = postEl.getAttribute('data-pid'); if(!ME.likedPosts.includes(pid)) toggleLike(pid); } }
});

/* ================= COMMENTS ================= */
function openComments(pid){
  const p = WORLD.posts.find(x=>x.id===pid); if(!p) return;
  const html = `<div class="sheet-head"><h3>کامنت‌ها</h3><button class="close-x" onclick="closeModal()">✕</button></div>
  <div id="commentsBody">${p.comments.length? p.comments.map(c=>{
    const cb = c.authorId==='me'? {name:ME.name, avatarSeed:ME.avatarSeed} : botById(c.authorId);
    return `<div class="comment-row"><img src="${avatarUrl(cb.avatarSeed)}"><div class="ctext"><b>${esc(cb.name)}</b><br>${esc(c.text)}</div></div>`;
  }).join(''): '<div class="empty">هنوز کامنتی نیست، اولین نفر باشید!</div>'}</div>
  <div class="comment-input-bar">
    <input id="commentInput" placeholder="کامنت بگذارید..." onkeydown="if(event.key==='Enter')submitComment('${pid}')">
    <button onclick="submitComment('${pid}')">ارسال</button>
  </div>`;
  showModal(html);
}
async function submitComment(pid){
  const inp = document.getElementById('commentInput'); const text = inp.value.trim(); if(!text) return;
  const p = WORLD.posts.find(x=>x.id===pid);
  p.comments.push({id:uid(), authorId:'me', text, ts:now()});
  await saveWorld(WORLD); worldSignature=worldSig(WORLD);
  inp.value=''; openComments(pid); renderFeed();
  setTimeout(async ()=>{
    const fresh = await loadWorld(); if(fresh) WORLD = fresh;
    const pp = WORLD.posts.find(x=>x.id===pid);
    if(pp){
      const replier = pp.authorId==='me' ? pick(BOTS).id : pp.authorId;
      pp.comments.push({id:uid(), authorId: replier, text: pick(COMMENTS_BANK), ts:now()});
      await saveWorld(WORLD); worldSignature=worldSig(WORLD);
      if(document.getElementById('commentsBody')) openComments(pid);
      renderFeed();
    }
  }, 2500+Math.random()*2500);
}

/* ================= EXPLORE ================= */
let exploreCat='all';
function renderExplore(){
  const chipsEl = document.getElementById('exploreChips');
  chipsEl.innerHTML = `<div class="chip ${exploreCat==='all'?'sel':''}" onclick="setExploreCat('all')">همه</div>` +
    CAT_KEYS.map(k=>`<div class="chip ${exploreCat===k?'sel':''}" onclick="setExploreCat('${k}')">${CAT_LABELS[k]}</div>`).join('');
  const q = (document.getElementById('exploreSearch')?.value || '').trim().toLowerCase();
  let posts = [...WORLD.posts].sort((a,b)=>b.ts-a.ts);
  if(exploreCat!=='all'){ posts = posts.filter(p=>{ const b=botById(p.authorId); return b && b.category===exploreCat; }); }
  if(q){ posts = posts.filter(p=>{ const a = postAuthor(p); return a.name.toLowerCase().includes(q) || p.caption.toLowerCase().includes(q) || (a.handle||'').toLowerCase().includes(q); }); }
  posts = posts.slice(0,120);
  document.getElementById('exploreGrid').innerHTML = posts.map(p=>{
    let thumb;
    if(p.type==='note') thumb = `<div style="width:100%;height:100%;background:${p.gradient};display:flex;align-items:center;justify-content:center;color:#fff;font-size:11px;padding:6px;text-align:center;">${esc(p.caption.split('\\n')[0]).slice(0,40)}</div>`;
    else if(p.type==='video') thumb = `<video src="${p.videoSrc}" muted preload="metadata"></video>`;
    else thumb = `<img src="${p.images[0]}" loading="lazy">`;
    return `<div class="grid-item" onclick="openComments('${p.id}')">${thumb}
      ${p.type==='video'?`<span class="gtype"><svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg></span>`:''}
      ${p.type==='photo' && p.images && p.images.length>1?`<span class="gtype" style="left:auto;right:6px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><rect x="3" y="3" width="13" height="13" rx="2"/><rect x="8" y="8" width="13" height="13" rx="2" fill="#fff" stroke="#000" stroke-width="1"/></svg></span>`:''}
    </div>`;
  }).join('') || `<div class="empty">چیزی پیدا نشد</div>`;
}
function setExploreCat(k){ exploreCat=k; renderExplore(); }

/* ================= REELS ================= */
let reelsObserver=null;
function renderReels(){
  const wrap = document.getElementById('reelsWrap');
  const vids = WORLD.posts.filter(p=>p.type==='video').sort((a,b)=>b.ts-a.ts).slice(0,40);
  wrap.innerHTML = vids.map(p=>{
    const a = postAuthor(p); const liked = isLiked(p); const saved = isSaved(p);
    const capLines = p.caption.split('\\n');
    return `<div class="reel" data-pid="${p.id}">
      <video src="${p.videoSrc}" muted loop playsinline></video>
      <div class="reel-mute" onclick="toggleReelMute(this)">🔇</div>
      <div class="reel-actions">
        <div class="icon-btn" onclick="toggleLike('${p.id}');renderReels()"><svg width="28" height="28" viewBox="0 0 24 24" class="${liked?'heart-fill':''}" fill="none" stroke="#fff" stroke-width="2"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2 5 5.5 5 8 5 10 6.7 12 9c2-2.3 4-4 6.5-4C22 5 23.6 8.4 22 11.7 19.5 16.4 12 21 12 21Z"/></svg></div><span>${p.likeCount}</span>
        <div class="icon-btn" onclick="openComments('${p.id}')"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M21 11.5a8.4 8.4 0 0 1-8.9 8.4 8.7 8.7 0 0 1-3.8-.9L3 21l1.9-4.7A8.4 8.4 0 0 1 3.5 11.5 8.4 8.4 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z"/></svg></div><span>${p.comments.length}</span>
        <div class="icon-btn" onclick="toggleSave('${p.id}');renderReels()"><svg width="26" height="26" viewBox="0 0 24 24" class="${saved?'save-fill':''}" fill="none" stroke="#fff" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4V3Z"/></svg></div>
      </div>
      <div class="reel-overlay">
        <div class="ruser"><img src="${avatarUrl(a.avatarSeed)}"><b>${esc(a.name)}</b>
          ${a.id!=='me'?`<button class="btn" style="flex:none;padding:3px 10px;font-size:11px;background:transparent;border:1px solid #fff;color:#fff;" onclick="toggleFollow('${a.id}')">${isFollowing(a.id)?'دنبال می‌شود':'دنبال کردن'}</button>`:''}
        </div>
        <div style="font-size:12.5px;">${esc(capLines[0])}</div>
      </div>
    </div>`;
  }).join('') || `<div class="empty" style="color:#fff;">هنوز ریلزی نیست</div>`;

  if(reelsObserver) reelsObserver.disconnect();
  reelsObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      const v = entry.target.querySelector('video');
      if(!v) return;
      if(entry.isIntersecting){ v.play().catch(()=>{}); } else { v.pause(); }
    });
  }, {threshold:0.6, root: wrap});
  wrap.querySelectorAll('.reel').forEach(r=>reelsObserver.observe(r));
}
function toggleReelMute(el){
  const video = el.parentElement.querySelector('video');
  video.muted = !video.muted;
  el.textContent = video.muted ? '🔇' : '🔊';
}

/* ================= DIRECT ================= */
function renderDirect(){
  const ids = Object.keys(ME.dm);
  const list = ids.length? ids : pickN(BOTS,8).map(b=>b.id);
  const uniq = [...new Set(list)];
  document.getElementById('dmList').innerHTML = uniq.map(bid=>{
    const b = botById(bid); if(!b) return '';
    const thread = ME.dm[bid] || [];
    const last = thread.length? thread[thread.length-1].text : 'شروع گفتگو';
    const live = WORLD.liveBots.includes(bid);
    const unread = (ME.dmUnread||{})[bid]||0;
    return `<div class="dm-item" onclick="openChat('${bid}')">
      <img src="${avatarUrl(b.avatarSeed)}">
      <div style="flex:1"><div class="dname">${esc(b.name)} ${live?'<span class="dm-live-dot"></span>':''}</div>
      <div class="dlast ${unread?'unread':''}">${esc(last).slice(0,40)}</div></div>
      ${unread?`<div class="dm-unread-dot"></div>`:''}
    </div>`;
  }).join('');
  updateBadges();
}
function openChat(bid){
  currentOpenChatBot = bid;
  ME.dmUnread[bid]=0; saveMe(ME); updateBadges();
  const b = botById(bid); const thread = ME.dm[bid] || [];
  const html = `<div class="sheet-head"><h3>${esc(b.name)}</h3><button class="close-x" onclick="closeChatModal()">✕</button></div>
  <div class="chat-body" id="chatBody">${thread.map(m=>`<div class="msg ${m.from}">${esc(m.text)}</div>`).join('') || `<div class="empty">پیامی ارسال نشده، سلام کنید!</div>`}</div>
  <div id="typingArea"></div>
  <div class="chat-input-bar">
    <input id="chatInput" placeholder="پیام..." onkeydown="if(event.key==='Enter')sendChat('${bid}')">
    <button class="icon-btn" onclick="sendChat('${bid}')"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--ig-blue)" stroke-width="2"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/></svg></button>
  </div>`;
  showModal(html, true);
  const cb = document.getElementById('chatBody'); if(cb) cb.scrollTop = cb.scrollHeight;
}
function closeChatModal(){ currentOpenChatBot=null; closeModal(); }
async function sendChat(bid){
  const inp = document.getElementById('chatInput'); const text = inp.value.trim(); if(!text) return;
  if(!ME.dm[bid]) ME.dm[bid]=[];
  ME.dm[bid].push({from:'me', text, ts:now()});
  await saveMe(ME); inp.value=''; openChat(bid); renderDirect();
  const typingArea = document.getElementById('typingArea');
  if(typingArea) typingArea.innerHTML = `<div class="typing">${esc(botById(bid).name)} در حال تایپ...</div>`;
  setTimeout(async ()=>{
    if(!ME.dm[bid]) ME.dm[bid]=[];
    ME.dm[bid].push({from:'bot', text:pick(DM_REPLIES), ts:now()});
    if(currentOpenChatBot!==bid){ ME.dmUnread[bid]=(ME.dmUnread[bid]||0)+1; }
    await saveMe(ME); updateBadges();
    if(document.getElementById('chatBody') && currentOpenChatBot===bid) openChat(bid);
    renderDirect();
  }, 1200+Math.random()*1800);
}

/* ================= PROFILE ================= */
let profileTab='posts';
function openBotProfile(botId){
  if(botId==='me'){ showView('profile'); return; }
  const b = botById(botId);
  const posts = WORLD.posts.filter(p=>p.authorId===botId).sort((a,b)=>b.ts-a.ts);
  const html = `
  <div class="sheet-head"><h3>${esc(b.name)}</h3><button class="close-x" onclick="closeModal()">✕</button></div>
  <div class="profile-head">
    <div class="profile-top"><img src="${avatarUrl(b.avatarSeed)}">
      <div class="stats"><div class="stat"><b>${posts.length}</b><span>پست</span></div>
        <div class="stat" style="cursor:pointer" onclick="openFollowersList('${botId}')"><b>${b.followers.toLocaleString('fa-IR')}</b><span>دنبال‌کننده</span></div>
        <div class="stat"><b>${randInt(80,900)}</b><span>دنبال‌شونده</span></div></div>
    </div>
    <div class="bio"><b>${esc(b.name)}${verifiedBadge(b)}</b>${esc(b.handle)} · ${CAT_LABELS[b.category]}<br>${esc(b.bio)}</div>
    <div class="profile-actions">
      <button class="btn ${isFollowing(botId)?'following':'primary'}" onclick="toggleFollow('${botId}');closeModal();openBotProfile('${botId}')">${isFollowing(botId)?'در حال دنبال کردن':'دنبال کردن'}</button>
      <button class="btn" onclick="closeModal();openChat('${botId}')">پیام</button>
    </div>
  </div>
  <div class="grid">${posts.map(p=>{
    let thumb;
    if(p.type==='note') thumb=`<div style="width:100%;height:100%;background:${p.gradient}"></div>`;
    else if(p.type==='video') thumb=`<video src="${p.videoSrc}" muted preload="metadata"></video>`;
    else thumb=`<img src="${p.images[0]}">`;
    return `<div class="grid-item" onclick="openComments('${p.id}')">${thumb}${p.type==='video'?'<span class="gtype">▶</span>':''}</div>`;
  }).join('') || `<div class="empty" style="grid-column:1/-1">هنوز پستی نیست</div>`}</div>`;
  showModal(html);
}
function renderProfile(){
  document.getElementById('profileTitle').textContent = ME.name;
  const myposts = WORLD.posts.filter(p=>ME.myPosts.includes(p.id)).sort((a,b)=>b.ts-a.ts);
  const savedposts = WORLD.posts.filter(p=>ME.savedPosts.includes(p.id)).sort((a,b)=>b.ts-a.ts);
  const list = profileTab==='posts'? myposts : savedposts;
  const gridHTML = list.map(p=>{
    let thumb;
    if(p.type==='note') thumb=`<div style="width:100%;height:100%;background:${p.gradient}"></div>`;
    else if(p.type==='video') thumb=`<video src="${p.videoSrc}" muted preload="metadata"></video>`;
    else thumb=`<img src="${p.images[0]}">`;
    return `<div class="grid-item" onclick="openComments('${p.id}')">${thumb}${p.type==='video'?'<span class="gtype">▶</span>':''}</div>`;
  }).join('') || `<div class="empty" style="grid-column:1/-1">${profileTab==='posts'?'هنوز پستی نگذاشته‌اید':'چیزی ذخیره نکرده‌اید'}</div>`;
  const highlightSeeds = [ME.avatarSeed+'-h1', ME.avatarSeed+'-h2', ME.avatarSeed+'-h3'];
  document.getElementById('profileContent').innerHTML = `
  <div class="profile-head">
    <div class="profile-top"><img src="${avatarUrl(ME.avatarSeed)}">
      <div class="stats"><div class="stat"><b>${myposts.length}</b><span>پست</span></div>
        <div class="stat"><b>${ME.following.length + 40}</b><span>دنبال‌کننده</span></div>
        <div class="stat" style="cursor:pointer" onclick="openFollowingList()"><b>${ME.following.length}</b><span>دنبال‌شونده</span></div></div>
    </div>
    <div class="bio"><b>${esc(ME.name)}</b>${esc(ME.handle)}<br>${esc(ME.bio)}</div>
    <div class="profile-actions">
      <button class="btn" onclick="openEditProfile()">ویرایش پروفایل</button>
      <button class="btn" onclick="openCreatePost()">پست جدید</button>
      <button class="btn" style="background:var(--ig-red);color:#fff;border:none;" onclick="goLive()">🔴 لایو</button>
    </div>
  </div>
  <div class="highlights">${highlightSeeds.map((s,i)=>`<div class="hl-item"><div class="circ"><img src="${photoUrl(s)}"></div><span>${['خاطرات','سفرها','دوستان'][i]}</span></div>`).join('')}</div>
  <div class="tabbar">
    <div class="${profileTab==='posts'?'active':''}" onclick="profileTab='posts';renderProfile()">پست‌ها</div>
    <div class="${profileTab==='saved'?'active':''}" onclick="profileTab='saved';renderProfile()">ذخیره‌شده</div>
  </div>
  <div class="grid">${gridHTML}</div>`;
  document.getElementById('navAvatar').src = avatarUrl(ME.avatarSeed);
}
function openFollowingList(){
  const rows = ME.following.map(bid=>{
    const b = botById(bid); if(!b) return '';
    return `<div class="list-row"><img src="${avatarUrl(b.avatarSeed)}">
      <div style="flex:1"><div class="lname">${esc(b.name)}${verifiedBadge(b)}</div><div class="lsub">${esc(b.handle)}</div></div>
      <button class="btn following" style="flex:none;padding:6px 12px;font-size:12px;" onclick="toggleFollow('${bid}');closeModal();openFollowingList()">دنبال می‌شود</button>
    </div>`;
  }).join('') || `<div class="empty">هنوز کسی را دنبال نکرده‌اید</div>`;
  showModal(`<div class="sheet-head"><h3>دنبال‌شونده‌ها</h3><button class="close-x" onclick="closeModal()">✕</button></div>${rows}`);
}
function openFollowersList(botId){
  const b = botById(botId);
  const mockNames = pickN(BOTS.filter(x=>x.id!==botId), Math.min(30, BOTS.length-1));
  const rows = mockNames.map(mb=>`<div class="list-row"><img src="${avatarUrl(mb.avatarSeed)}">
      <div style="flex:1"><div class="lname">${esc(mb.name)}${verifiedBadge(mb)}</div><div class="lsub">${esc(mb.handle)}</div></div></div>`).join('');
  showModal(`<div class="sheet-head"><h3>دنبال‌کننده‌های ${esc(b.name)}</h3><button class="close-x" onclick="closeModal()">✕</button></div>${rows}`);
}
function openEditProfile(){
  showModal(`<div class="sheet-head"><h3>ویرایش پروفایل</h3><button class="close-x" onclick="closeModal()">✕</button></div>
  <div style="padding:16px;">
    <label style="font-size:12px;color:var(--ig-gray);">نام</label>
    <input id="editName" value="${esc(ME.name)}" style="width:100%;padding:9px;border:1px solid var(--ig-border);border-radius:8px;margin:6px 0 14px;font-size:14px;background:var(--ig-card);color:var(--ig-text);">
    <label style="font-size:12px;color:var(--ig-gray);">نام کاربری</label>
    <input id="editHandle" value="${esc(ME.handle)}" style="width:100%;padding:9px;border:1px solid var(--ig-border);border-radius:8px;margin:6px 0 14px;font-size:14px;background:var(--ig-card);color:var(--ig-text);">
    <label style="font-size:12px;color:var(--ig-gray);">بیوگرافی</label>
    <textarea id="editBio" class="cap-input">${esc(ME.bio)}</textarea>
    <button class="btn primary" style="margin-top:14px;width:100%" onclick="saveProfile()">ذخیره</button>
  </div>`);
}
async function saveProfile(){
  ME.name = document.getElementById('editName').value.trim() || ME.name;
  ME.handle = document.getElementById('editHandle').value.trim() || ME.handle;
  ME.bio = document.getElementById('editBio').value.trim();
  await saveMe(ME); closeModal(); renderProfile(); renderFeed(); toast('پروفایل به‌روزرسانی شد');
}

/* ================= SETTINGS ================= */
function openSettings(){
  showModal(`<div class="sheet-head"><h3>تنظیمات</h3><button class="close-x" onclick="closeModal()">✕</button></div>
  <div class="settings-row"><span>حالت تاریک</span><div class="switch ${ME.darkMode?'on':''}" id="darkSwitch" onclick="toggleDark()"><div class="knob"></div></div></div>
  <div class="settings-row"><span>تعداد دنبال‌شونده‌ها</span><span>${ME.following.length}</span></div>
  <div class="settings-row"><span>پست‌های شما</span><span>${ME.myPosts.length}</span></div>
  <div style="padding:16px;color:var(--ig-gray);font-size:12.5px;line-height:1.8;">
    این یک شبکه‌ی اجتماعی شبیه‌سازی‌شده است. پست‌ها و فعالیت‌ها در یک فضای ذخیره‌سازی مشترک نگهداری می‌شوند، پس اگر این صفحه توسط چند نفر باز شود، همه یک دنیای مشترک را می‌بینند. پخش زنده‌ی واقعی تصویر بین افراد پشتیبانی نمی‌شود.
  </div>`);
}
async function toggleDark(){
  ME.darkMode = !ME.darkMode;
  document.body.classList.toggle('dark', ME.darkMode);
  document.getElementById('darkSwitch').classList.toggle('on', ME.darkMode);
  await saveMe(ME);
}

/* ================= ACTIVITY ================= */
function renderActivity(){
  const el = document.getElementById('activityList');
  el.innerHTML = ME.activity.length ? ME.activity.map(a=>`
    <div class="act-row"><img src="${avatarUrl(a.avatarSeed)}">
      <div><div class="atext">${esc(a.text)}</div><div class="atime">${timeAgo(a.ts)}</div></div>
    </div>`).join('') : `<div class="empty">هنوز فعالیتی ثبت نشده</div>`;
}

/* ================= CREATE POST ================= */
let createType='photo'; let createImgData=null; let createImages=[];
function openCreatePost(forceType){
  createType=forceType||'photo'; createImgData=null; createImages=[];
  showModal(`<div class="sheet-head"><h3>پست جدید</h3><button class="close-x" onclick="closeModal()">✕</button></div>
  <div class="create-opts">
    <button id="opt-photo" onclick="setCreateType('photo')">عکس</button>
    <button id="opt-video" onclick="setCreateType('video')">ویدیو</button>
    <button id="opt-note" onclick="setCreateType('note')">یادداشت</button>
  </div>
  <div id="createBody"></div>
  <div style="padding:0 14px;">
    <textarea class="cap-input" id="capInput" placeholder="یک توضیح بنویسید..."></textarea>
    <button class="btn primary" style="width:100%;margin:12px 0 20px;" onclick="submitPost()">انتشار</button>
  </div>`, true);
  setCreateType(createType);
}
function setCreateType(t){
  createType=t;
  ['photo','video','note'].forEach(x=>{ const el=document.getElementById('opt-'+x); if(el) el.classList.toggle('sel', x===t); });
  renderCreateBody();
}
function renderCreateBody(){
  const el = document.getElementById('createBody');
  if(createType==='note'){ el.innerHTML = `<div style="padding:0 14px;color:var(--ig-gray);font-size:13px;">یادداشت به‌صورت کارت رنگی نمایش داده می‌شود.</div>`; return; }
  if(createType==='video'){
    el.innerHTML = `<div style="padding:0 14px;font-size:12px;color:var(--ig-gray);">یک ویدیوی نمونه انتخاب کنید:</div>
    <div style="padding:8px 14px;"><button class="btn" onclick="randomizeVideo()">🎲 ویدیوی تصادفی جدید</button></div>
    <div id="previewWrap"></div>`;
    randomizeVideo(); return;
  }
  el.innerHTML = `
  <label class="file-lbl" for="fileInput">📷 انتخاب عکس از گالری</label>
  <input type="file" id="fileInput" accept="image/*" style="display:none" onchange="handleFile(event)">
  <div id="previewWrap"></div>
  <div style="padding:0 14px;font-size:12px;color:var(--ig-gray);">یا از یک عکس تصادفی متنوع استفاده کنید:</div>
  <div style="padding:8px 14px;"><button class="btn" onclick="randomizeImg()">🎲 عکس تصادفی جدید</button></div>`;
  randomizeImg();
}
function randomizeImg(){
  createImgData = photoUrl('user-'+uid()); createImages=[createImgData];
  document.getElementById('previewWrap').innerHTML = `<div class="preview-box"><img src="${createImgData}"></div>`;
}
function randomizeVideo(){
  createImgData = pick(SAMPLE_VIDEOS);
  document.getElementById('previewWrap').innerHTML = `<div class="preview-box"><video src="${createImgData}" muted autoplay loop playsinline></video></div>`;
}
function handleFile(ev){
  const f = ev.target.files[0]; if(!f) return;
  const reader = new FileReader();
  reader.onload = e=>{ createImgData = e.target.result; createImages=[createImgData];
    document.getElementById('previewWrap').innerHTML = `<div class="preview-box"><img src="${createImgData}"></div>`; };
  reader.readAsDataURL(f);
}
async function submitPost(){
  const cap = document.getElementById('capInput').value.trim() || 'بدون توضیح';
  const post = {id:'p_'+uid(), authorId:'me', ts:now(), type:createType, caption:cap, comments:[], likeCount:0};
  if(createType==='note') post.gradient = pick(GRADIENTS);
  else if(createType==='video') post.videoSrc = createImgData || pick(SAMPLE_VIDEOS);
  else post.images = createImages.length? createImages : [photoUrl('user-'+uid())];
  WORLD.posts.unshift(post); ME.myPosts.unshift(post.id);
  await saveWorld(WORLD); await saveMe(ME); worldSignature=worldSig(WORLD);
  closeModal(); renderAll(); toast('پست منتشر شد ✅');
  setTimeout(async ()=>{
    const cbot = pick(BOTS); const fresh = await loadWorld(); if(fresh) WORLD = fresh;
    const wp = WORLD.posts.find(x=>x.id===post.id);
    if(wp){ wp.comments.push({id:uid(), authorId:cbot.id, text:pick(COMMENTS_BANK), ts:now()}); wp.likeCount += randInt(1,20);
      await saveWorld(WORLD); worldSignature=worldSig(WORLD);
      pushActivity(cbot.name+' پست شما را لایک کرد', cbot.avatarSeed); await saveMe(ME); updateBadges(); renderAll(); }
  }, 4000+Math.random()*4000);
}

/* ================= LIVE ================= */
let liveInterval=null;
function watchLive(bid){
  const b = botById(bid); let viewers = randInt(80,5000); const chatMsgs=[];
  function renderLiveChat(){ document.getElementById('liveChatBox').innerHTML = chatMsgs.slice(-12).reverse().map(m=>`<div class="lmsg"><b>${esc(m.who)}:</b> ${esc(m.text)}</div>`).join(''); }
  document.getElementById('modalRoot').innerHTML = `
  <div class="live-screen">
    <div class="live-bg"><div class="grad-bg" style="background:${pick(GRADIENTS)};position:absolute;inset:0;"></div>
      <div class="live-top">
        <div class="live-user"><img src="${avatarUrl(b.avatarSeed)}"><span style="font-size:13px;font-weight:600;">${esc(b.name)}</span><span class="live-dotpulse"></span></div>
        <div class="live-viewers">👁 <span id="viewerCount">${viewers.toLocaleString('fa-IR')}</span></div>
      </div>
      <div class="live-chat" id="liveChatBox"></div>
    </div>
    <div class="live-bottom">
      <input id="liveMsgInput" placeholder="یک نظر بنویسید..." onkeydown="if(event.key==='Enter')sendLiveMsg()">
      <button class="end-live-btn" onclick="closeLive()">خروج</button>
    </div>
  </div>`;
  window._liveChatMsgs = chatMsgs; window._liveRenderChat = renderLiveChat;
  liveInterval = setInterval(()=>{
    viewers += randInt(-15,40); if(viewers<10) viewers=10;
    const vc=document.getElementById('viewerCount'); if(vc) vc.textContent = viewers.toLocaleString('fa-IR');
    chatMsgs.push({who:pick(BOTS).name, text:pick(COMMENTS_BANK)}); renderLiveChat();
  }, 1800);
}
function sendLiveMsg(){
  const inp = document.getElementById('liveMsgInput'); const t = inp.value.trim(); if(!t) return;
  window._liveChatMsgs.push({who:'شما', text:t}); window._liveRenderChat(); inp.value='';
}
function closeLive(){ clearInterval(liveInterval); document.getElementById('modalRoot').innerHTML=''; }

let userLiveInterval=null;
function goLive(){
  let viewers = randInt(5,60); const chatMsgs=[];
  document.getElementById('modalRoot').innerHTML = `
  <div class="live-screen">
    <div class="live-bg"><div class="grad-bg" style="background:${pick(GRADIENTS)};position:absolute;inset:0;"></div>
      <div class="live-top">
        <div class="live-user"><img src="${avatarUrl(ME.avatarSeed)}"><span style="font-size:13px;font-weight:600;">شما (لایو)</span><span class="live-dotpulse"></span></div>
        <div class="live-viewers">👁 <span id="myViewerCount">${viewers}</span></div>
      </div>
      <div class="live-chat" id="myLiveChatBox"></div>
    </div>
    <div class="live-bottom">
      <input id="myLiveMsgInput" placeholder="پاسخ بدهید..." onkeydown="if(event.key==='Enter')sendMyLiveMsg()">
      <button class="end-live-btn" onclick="endMyLive()">پایان لایو</button>
    </div>
  </div>`;
  window._myLiveChat = chatMsgs;
  function render(){ document.getElementById('myLiveChatBox').innerHTML = chatMsgs.slice(-12).reverse().map(m=>`<div class="lmsg"><b>${esc(m.who)}:</b> ${esc(m.text)}</div>`).join(''); }
  window._myLiveRender = render;
  userLiveInterval = setInterval(()=>{
    viewers += randInt(-3,10); if(viewers<3) viewers=3;
    const vc = document.getElementById('myViewerCount'); if(vc) vc.textContent = viewers;
    chatMsgs.push({who:pick(BOTS).name, text:pick(COMMENTS_BANK)}); render();
  }, 2200);
  toast('لایو شما شروع شد 🔴');
}
function sendMyLiveMsg(){
  const inp = document.getElementById('myLiveMsgInput'); const t = inp.value.trim(); if(!t) return;
  window._myLiveChat.push({who:'شما', text:t}); window._myLiveRender(); inp.value='';
}
function endMyLive(){ clearInterval(userLiveInterval); document.getElementById('modalRoot').innerHTML=''; toast('لایو پایان یافت'); }

/* ================= MODAL HELPERS ================= */
function showModal(innerHTML){ document.getElementById('modalRoot').innerHTML = `<div class="modal-overlay" onclick="if(event.target===this)closeModal()"><div class="sheet">${innerHTML}</div></div>`; }
function closeModal(){ currentOpenChatBot=null; document.getElementById('modalRoot').innerHTML=''; }

init();
