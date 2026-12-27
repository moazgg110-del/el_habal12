const puzzles=[
{w:0,e:"🧩",q:"أي شهر فيه 28 يوم؟",i:"فكّر كويس قبل ما تختار",a:["فبراير بس","كل الشهور","يناير وديسمبر","ولا شهر"],c:1,h:"مش بس الشهر الأقصر!"},
{w:0,e:"🐟",q:"عندك 5 سمكات، غرق منهم 2. فاضل كام؟",a:["3","2","5","صفر"],c:2,h:"السمك بيعرف يعيش في الميه!"},
{w:0,e:"🕯️",q:"في أوضة 3 شمعات، طفيت واحدة. كام شمعة موجودة؟",a:["2","1","3","0"],c:2,h:"السؤال عن الموجود مش المولّع."},
{w:0,e:"🚪",q:"إيه الحاجة اللي ليها مفاتيح ومابتفتحش أبواب؟",a:["الباب","البيانو","القفل","الخزنة"],c:1,h:"ممكن تعزف عليها."},
{w:0,e:"🌧️",q:"إيه اللي بيزيد كل ما تاخد منه؟",a:["الفلوس","الحفرة","الوقت","المية"],c:1,h:"فكر في الأرض."},
{w:0,e:"🦆",q:"بطة ماشية ورا بطة، وبطة قدام بطة، وبطة في النص. كام بطة؟",a:["2","3","4","5"],c:1,h:"رتبهم في صف واحد."},
{w:0,e:"📦",q:"إيه اللي تقدر تكسره من غير ما تلمسه؟",a:["الزجاج","الوعد","الحجر","القلم"],c:1,h:"حاجة بتقولها."},
{w:0,e:"🌙",q:"إيه اللي بيظهر بالليل ويختفي الصبح من غير ما يتحرك؟",a:["القمر","النجوم","الظل","المصباح"],c:1,h:"بص للسما."},
{w:1,e:"👀",q:"لو بصيت في المراية وغمزت بعينك اليمين، عينك في المراية هتعمل إيه؟",a:["تغمز يمين","تغمز شمال","الاتنين","مش هتغمز"],c:1,h:"المراية بتعكس الاتجاه."},
{w:1,e:"🔢",q:"معاك رقم 6، إزاي تخليه 9 من غير ما تزود رقم؟",a:["اقلبه","اضربه في 2","امسح خط","مستحيل"],c:0,h:"لف الورقة أو الشاشة."},
{w:1,e:"🧤",q:"إيه اللي له صوابع ومش إيد؟",a:["القدم","القفاز","الساعة","الكرسي"],c:1,h:"بتلبسه في إيدك."},
{w:1,e:"🥚",q:"إيه الأول: البيضة ولا الفرخة؟",a:["الفرخة","البيضة","الاتنين سوا","مفيش إجابة"],c:1,h:"فكر في التطور والحيوانات القديمة."},
{w:1,e:"📅",q:"قبل أمس كان الأحد، بكرة هيكون إيه؟",a:["الثلاثاء","الأربعاء","الخميس","الجمعة"],c:1,h:"النهارده الثلاثاء."},
{w:1,e:"🪑",q:"إيه اللي له رجلين ومابيتمشيش؟",a:["الإنسان","الكرسي","الحصان","القطة"],c:1,h:"موجود في البيت."},
{w:1,e:"🧊",q:"إيه اللي لو حطيته في التلاجة مش هيبرد؟",a:["المية","الفلفل","الشطة","الثلج"],c:2,h:"اسمه مرتبط بالسخونية."},
{w:2,e:"🐘",q:"إزاي تدخل فيل في التلاجة في 3 خطوات؟",a:["تفتح، تدخل الفيل، تقفل","تجيب ونش","مستحيل","تفضي التلاجة"],c:0,h:"اللغز مش محتاج تفاصيل كتير."},
{w:2,e:"🦒",q:"طيب تدخل زرافة في التلاجة في 4 خطوات؟",a:["تفتح وتدخلها","تطلع الفيل، تدخل الزرافة، تقفل","تجيب تلاجة أكبر","مستحيل"],c:1,h:"افتكر السؤال اللي قبله."},
{w:2,e:"🦁",q:"ملك الغابة عامل اجتماع، مين الحيوان اللي مش هيحضر؟",a:["الأسد","الفيل","الزرافة","القرد"],c:2,h:"مين لسه جوه التلاجة؟"},
{w:2,e:"🌊",q:"واحد عدى نهر مليان تماسيح من غير ما يتأذى. ليه؟",a:["بيعرف يطير","التماسيح في الاجتماع","النهر فاضي","كان لابس درع"],c:1,h:"ارجع للغز اجتماع ملك الغابة."},
{w:2,e:"🍎",q:"أخدت تفاحتين من 3 تفاحات. بقى معاك كام؟",a:["1","2","3","5"],c:1,h:"السؤال عن اللي أخدته."},
{w:2,e:"🧑‍🍳",q:"طباخ وقع منه الملح في الشوربة، إزاي ينقذها؟",a:["يزود مية أو مكونات","يزود ملح","يرمي الحلة","يحط سكر كتير"],c:0,h:"خفّف تركيز الملح."},
{w:2,e:"🕳️",q:"لو حفرت حفرة طولها متر وعرضها متر وعمقها متر، فيها تراب قد إيه؟",a:["طن","نص طن","مفيهاش تراب","متر مكعب"],c:2,h:"أنت شلت التراب منها."},
{w:3,e:"🎈",q:"بالونة طارت لفوق، إيه اللي بيشدها لتحت؟",a:["الهواء","الخيط لو مربوط","الشمس","الغيوم"],c:1,h:"لو متعلقة في حاجة."},
{w:3,e:"📱",q:"موبايل رنّ في أوضة فاضية، مين رد؟",a:["صاحبه","الرد الآلي","محدش","الحيطة"],c:2,h:"مفيش حد في الأوضة."},
{w:3,e:"🧼",q:"إيه اللي كل ما ينشف يبلّ؟",a:["المنشفة","الصابون","الرمل","الورق"],c:0,h:"بتستخدمه بعد الاستحمام."},
{w:3,e:"🛏️",q:"إيه اللي بتعمله قبل ما تنام ومش بتقدر تعمله وإنت نايم؟",a:["تحلم","تغمض عينك","تنام","تقرر تنام"],c:3,h:"قرار واعي قبل النوم."},
{w:3,e:"🔤",q:"حرف موجود في كلمة (ليل) مرتين وفي كلمة (نهار) مرة؟",a:["ل","ي","ن","ر"],c:0,h:"بص لحروف كلمة ليل."},
{w:3,e:"🚗",q:"عربية ماشية من غير سواق، إزاي؟",a:["لعبة ريموت","عربية حقيقية","مستحيل","بتتزحلق"],c:0,h:"ممكن تتحكم فيها من بعيد."},
{w:3,e:"🧠",q:"إيه اللي كل الناس بتملكه، لكن غيرهم بيستخدمه أكتر منهم؟",a:["الاسم","العقل","البيت","التليفون"],c:0,h:"الناس بتناديك بيه."},
{w:3,e:"🎂",q:"أب عنده 4 بنات، وكل بنت ليها أخ واحد. عنده كام طفل؟",a:["5","8","4","9"],c:0,h:"الأخ نفسه لكل البنات."}
];
const worlds=[["🌈 عالم التفكير","🕵️ عالم الملاحظة","🌀 عالم الخدع","🎉 عالم الأسئلة المجنونة"]];
let order=[],index=0,score=0,lives=3,answered=false,soundOn=true,audioCtx=null;
const $=id=>document.getElementById(id);
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));$(id).classList.add('active')}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function tone(freq=540,duration=.09){if(!soundOn)return;try{audioCtx=audioCtx||new(window.AudioContext||window.webkitAudioContext)();let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.frequency.value=freq;g.gain.setValueAtTime(.07,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.start();o.stop(audioCtx.currentTime+duration)}catch(e){}}
function start(){order=shuffle(puzzles.map((_,i)=>i));index=0;score=0;lives=3;show('game');render()}
function render(){answered=false;let p=puzzles[order[index]];$('qEmoji').textContent=p.e;$('question').textContent=p.q;$('instruction').textContent=p.i||'اختار الإجابة الصح';$('worldTag').textContent=worlds[0][p.w];$('progressLabel').textContent=`السؤال ${index+1} من ${puzzles.length}`;$('progressFill').style.width=`${(index/puzzles.length)*100}%`;$('hearts').textContent='❤️'.repeat(lives)+'🖤'.repeat(3-lives);$('scoreText').textContent=`⭐ ${score} نقطة`;$('feedback').textContent='';$('feedback').className='feedback';$('nextBtn').disabled=true;$('nextBtn').textContent=index===puzzles.length-1?'عرض النتيجة 🏆':'السؤال التالي ←';$('answerArea').innerHTML='';p.a.forEach((ans,n)=>{let b=document.createElement('button');b.className='answer';b.textContent=ans;b.onclick=()=>choose(n,b);$('answerArea').appendChild(b)})}
function choose(n,btn){if(answered)return;answered=true;let p=puzzles[order[index]],buttons=[...document.querySelectorAll('.answer')];buttons.forEach(b=>b.disabled=true);if(n===p.c){btn.classList.add('correct');score+=10;$('feedback').textContent='إجابة صحيحة! دماغك شغالة 🥳';$('feedback').classList.add('good');tone(740)}else{btn.classList.add('wrong');buttons[p.c].classList.add('correct');lives=Math.max(0,lives-1);$('feedback').textContent='أوبس! مش دي الإجابة 😅';$('feedback').classList.add('bad');tone(180)}$('hearts').textContent='❤️'.repeat(lives)+'🖤'.repeat(3-lives);$('scoreText').textContent=`⭐ ${score} نقطة`;$('nextBtn').disabled=false}
function next(){if(!answered)return;index++;if(index>=puzzles.length||lives===0){finish();return}render()}
function finish(){show('result');$('progressFill').style.width='100%';$('finalScore').textContent=score;let pct=score/(puzzles.length*10);$('resultTitle').textContent=pct>.8?'عبقري الهبل! 🤯':pct>.5?'شاطِر يا بطل! 😎':'محتاج تفكر برا الصندوق! 😜';$('resultMessage').textContent=`جاوبت صح على ${score/10} من ${puzzles.length} سؤال. جرّب تاني وحسّن نتيجتك!`}
$('playBtn').onclick=start;$('aboutPlayBtn').onclick=start;$('againBtn').onclick=start;$('nextBtn').onclick=next;$('homeBtn').onclick=()=>show('home');$('resultHomeBtn').onclick=()=>show('home');$('aboutBtn').onclick=()=>show('about');$('aboutHomeBtn').onclick=()=>show('home');$('soundBtn').onclick=()=>{soundOn=!soundOn;$('soundBtn').textContent=soundOn?'🔊':'🔇';if(soundOn)tone()};
$('hintBtn').onclick=()=>{let p=puzzles[order[index]];$('feedback').textContent='💡 '+p.h;$('feedback').className='feedback';tone(430)};
