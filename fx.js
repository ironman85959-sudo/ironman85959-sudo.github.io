(function(){
var d=document,root=d.documentElement;
function svg(p){return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'}
var SUN=svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
MOON=svg('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>'),
GLOBE=svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>');
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var css=d.createElement('style');
css.textContent=`
.fx-bar{position:fixed;left:12px;bottom:12px;z-index:20;display:flex;gap:8px}
.fx-bar button[hidden]{display:none}
.fx-bar button{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-width:44px;min-height:42px;font:700 14px system-ui,sans-serif;padding:10px 14px;border-radius:30px;border:1px solid #16bfae;background:#0d1b36;color:#fff;cursor:pointer}
html.dark body{background:#0b1222;color:#e8eefc}
html.dark header{background:#0b1222f2;border-color:#23304d}
html.dark .ice,html.dark .note{background:#121c33}
html.dark .btn{background:#1668c7;color:#fff}
html.dark .btn.line{background:none;color:#fff;border-color:#e8eefc}
html.dark .product{background:#101d3d}
html.dark footer,html.dark ol li,html.dark .banner{border-color:#23304d}
html.dark main a:not(.btn){color:#6db6ff}
html.dark input{background:#0b1222;color:#fff}
.shots{perspective:900px}
.fx-hide{opacity:0;transform:translateY(40px) rotateY(-25deg) scale(.9)}
.shots img{transition:opacity .7s,transform .7s}
.shots img:hover{transform:scale(1.04)}
@media (prefers-reduced-motion:reduce){.shots img{transition:none}}`;
d.head.appendChild(css);
var hi={"Common questions": "आम सवाल", "When will the apps launch?": "ऐप्स कब लॉन्च होंगे?", "Both apps are in development. Leave your email above and we will tell you.": "दोनों ऐप अभी बन रहे हैं। ऊपर अपनी ईमेल दें, हम बता देंगे।", "Can I download them now?": "क्या अभी डाउनलोड कर सकते हैं?", "Not yet. There is no download link at the moment.": "अभी नहीं। फ़िलहाल कोई डाउनलोड लिंक नहीं है।", "Who can use Filtrom?": "Filtrom कौन इस्तेमाल कर सकता है?", "You must be at least 10 years old. If you are under 18, you need a parent or guardian’s permission.": "उम्र कम से कम 10 साल हो। 18 से कम वालों को माता-पिता की अनुमति चाहिए।", "How can I get help?": "मदद कैसे मिलेगी?", "Email us at NeolabTechnologies1@gmail.com.": "NeolabTechnologies1@gmail.com पर ईमेल करें।","Meet the founders":"हमारे फ़ाउंडर","Neolab Technologies was started by two co-founders.":"Neolab Technologies को दो को-फ़ाउंडर्स ने शुरू किया।","Co-founder":"को-फ़ाउंडर","Leads Filtrom, our social app for real friends.":"Filtrom संभालते हैं, असली दोस्तों का हमारा सोशल ऐप।","Leads Festrock, a platform for creators.":"Festrock संभालते हैं, क्रिएटर्स का प्लेटफ़ॉर्म।","What we do":"हम क्या करते हैं","Apps":"ऐप्स","About":"परिचय","Contact":"संपर्क","Mobile apps that":"ऐसे मोबाइल ऐप्स जो","help people connect":"लोगों को जोड़ते हैं",
"Meet Filtrom, a social app for real friends, and Festrock, a creator platform by our co-founder Ayush. Both are in development.":"मिलिए Filtrom से, असली दोस्तों का सोशल ऐप, और Festrock से, हमारे को-फ़ाउंडर Ayush का क्रिएटर प्लेटफ़ॉर्म। दोनों अभी बन रहे हैं।",
"See our apps":"हमारे ऐप्स देखें","Contact us":"संपर्क करें","Android apps":"Android ऐप्स","Native apps written in Kotlin with Jetpack Compose.":"Kotlin और Jetpack Compose से बने नेटिव ऐप्स।","Cloud backends":"क्लाउड बैकएंड","Sign-in, live data, storage and security rules on Firebase.":"Firebase पर साइन-इन, लाइव डेटा, स्टोरेज और सुरक्षा नियम।","Web pages":"वेब पेज","Fast, mobile-first sites for products and organisations.":"प्रोडक्ट और संस्थाओं के लिए तेज़, मोबाइल-फ़र्स्ट साइट।","App design":"ऐप डिज़ाइन","Clear screens, themes and language choices for people in different places.":"साफ़ स्क्रीन, थीम और अलग-अलग जगह के लोगों के लिए भाषा के विकल्प।",
"Our social app for real friends: share moments, chat and call in one place.":"असली दोस्तों का हमारा सोशल ऐप: पल शेयर करें, चैट और कॉल, सब एक जगह।","Posts and stories":"पोस्ट और स्टोरी","Reels with an editing studio":"एडिटिंग स्टूडियो के साथ रील्स","Chat and groups":"चैट और ग्रुप","Video calls with screen sharing":"स्क्रीन शेयरिंग के साथ वीडियो कॉल","Live streaming":"लाइव स्ट्रीमिंग","Themes and profile banners":"थीम और प्रोफ़ाइल बैनर","In development":"अभी बन रहा है","About the app":"ऐप के बारे में",
"Create, share, connect and play. An all-in-one creator platform by our co-founder Ayush.":"बनाएँ, शेयर करें, जुड़ें और खेलें। हमारे को-फ़ाउंडर Ayush का ऑल-इन-वन क्रिएटर प्लेटफ़ॉर्म।","Short videos and posts":"छोटे वीडियो और पोस्ट","Your own channel":"आपका अपना चैनल","Avatar and channel banners":"अवतार और चैनल बैनर","Premium Banner Store":"प्रीमियम बैनर स्टोर","Likes, comments and subscribers":"लाइक, कमेंट और सब्सक्राइबर","Gaming zone":"गेमिंग ज़ोन",
"How an app gets built":"ऐप कैसे बनता है","We agree on the problem and the first version.":"पहले समस्या और पहला वर्ज़न तय करते हैं।","We sketch the screens before writing code.":"कोड लिखने से पहले स्क्रीन बनाते हैं।","We build in small parts and test each one.":"छोटे हिस्सों में बनाते और हर हिस्सा जाँचते हैं।","We release, listen to users and keep improving.":"रिलीज़ करते हैं, यूज़र की सुनते हैं और सुधारते रहते हैं।",
"About Neolab":"Neolab के बारे में","Neolab Technologies is a mobile app publisher focused on useful, friendly products. We prefer small, steady releases and features that people ask for.":"Neolab Technologies उपयोगी और आसान ऐप बनाने वाली टीम है। हम छोटे, लगातार अपडेट और लोगों के माँगे फ़ीचर पर ध्यान देते हैं।",
"Updates":"नई ख़बरें","Festrock has a new look":"Festrock का नया रूप","December 2026: a new name and logo.":"दिसंबर 2026: नया नाम और लोगो।","Apps in development":"ऐप्स पर काम जारी","December 2026: we are working on Filtrom and Festrock.":"दिसंबर 2026: हम Filtrom और Festrock पर काम कर रहे हैं।",
"Tell me when it launches":"लॉन्च होने पर बताएँ","Notify me":"मुझे बताएँ","Your email":"आपकी ईमेल","Your email is sent to us through FormSubmit and used only for launch news. If you are under 18, ask a parent first.":"आपकी ईमेल FormSubmit के ज़रिए हमें मिलती है और सिर्फ़ लॉन्च की ख़बर के लिए इस्तेमाल होगी। 18 से कम हैं तो पहले माता-पिता से पूछें।","Team":"टीम","Have a question or a project idea? Email us.":"कोई सवाल या आइडिया? हमें ईमेल करें।","Privacy policy":"प्राइवेसी पॉलिसी","Privacy":"प्राइवेसी",
"A social app for real friends: posts, reels, chat, calls and live video.":"असली दोस्तों का सोशल ऐप: पोस्ट, रील्स, चैट, कॉल और लाइव वीडियो।","A creator platform by Ayush: videos, channels, community and games.":"Ayush का क्रिएटर प्लेटफ़ॉर्म: वीडियो, चैनल, कम्युनिटी और गेम।","A social app for real friends, made by Neolab Technologies.":"Neolab Technologies का बनाया असली दोस्तों का सोशल ऐप।","What you can do":"आप क्या कर सकते हैं","Share posts, stories and reels":"पोस्ट, स्टोरी और रील्स शेयर करें","Chat one to one or in groups":"अकेले या ग्रुप में चैट करें","Make voice and video calls, with screen sharing":"स्क्रीन शेयरिंग के साथ वॉइस और वीडियो कॉल","Go live":"लाइव जाएँ","Personalise your profile with themes and banners":"थीम और बैनर से प्रोफ़ाइल सजाएँ","Screenshots":"स्क्रीनशॉट","Get the app":"ऐप पाएँ","Support":"मदद","Email":"ईमेल करें","Before you join":"जुड़ने से पहले","You must be at least 10 years old. If you are under 18, use Filtrom with a parent or guardian’s permission. Read our":"आपकी उम्र कम से कम 10 साल होनी चाहिए। 18 से कम हैं तो माता-पिता की अनुमति से Filtrom इस्तेमाल करें। पढ़ें हमारी","privacy policy":"प्राइवेसी पॉलिसी",
"An all-in-one creator platform by our co-founder Ayush. Create, share, connect and play.":"हमारे को-फ़ाउंडर Ayush का ऑल-इन-वन क्रिएटर प्लेटफ़ॉर्म। बनाएँ, शेयर करें, जुड़ें और खेलें।","Upload short videos and publish posts":"छोटे वीडियो अपलोड करें और पोस्ट डालें","Set your avatar and channel banner":"अपना अवतार और चैनल बैनर लगाएँ","Buy premium banners from the Banner Store":"बैनर स्टोर से प्रीमियम बैनर खरीदें","Like, comment, share and subscribe":"लाइक, कमेंट, शेयर और सब्सक्राइब करें","Play games inside the app":"ऐप के अंदर गेम खेलें","Thank you":"धन्यवाद","We have received your email.":"हमें आपकी ईमेल मिल गई।","Back to home":"होम पर वापस"};
var nodes=[],w=d.createTreeWalker(d.body,4),n;
while((n=w.nextNode())){var k=n.nodeValue.replace(/\s+/g,' ').trim();if(hi[k]&&!/SCRIPT|STYLE/.test(n.parentNode.nodeName)&&!/privacy\.html/.test(location.pathname))nodes.push([n,n.nodeValue,k])}
var bar=d.createElement('div');bar.className='fx-bar';
var th=d.createElement('button'),ln=d.createElement('button');bar.append(th,ln);d.body.appendChild(bar);
function theme(dark){root.classList.toggle('dark',dark);th.innerHTML=dark?SUN:MOON;th.setAttribute('aria-label',dark?'Light mode':'Dark mode')}
function lang(h){root.lang=h?'hi':'en';ln.innerHTML=GLOBE+'<span>'+(h?'English':'हिन्दी')+'</span>';nodes.forEach(function(x){x[0].nodeValue=h?' '+hi[x[2]]+' ':x[1]});var i=d.querySelector('input[type=email]');if(i)i.placeholder=h?hi['Your email']:'Your email'}
var t=get('theme');theme(t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
lang(get('lang')==='hi');
if(!nodes.length)ln.hidden=true;
th.onclick=function(){var v=!root.classList.contains('dark');set('theme',v?'dark':'light');theme(v)};
ln.onclick=function(){var v=root.lang!=='hi';set('lang',v?'hi':'en');lang(v)};
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('fx-hide');io.unobserve(e.target)}})},{threshold:.15});
d.querySelectorAll('.shots img').forEach(function(i,x){i.classList.add('fx-hide');i.style.transitionDelay=(x%4)*.12+'s';i.addEventListener('transitionend',function(){i.style.transitionDelay='0s'});io.observe(i)})}
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(function(){});
})();
(function(){
var d=document,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var css=d.createElement('style');
css.textContent=`
.fx-intro{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:#0d1b36;color:#fff;font:700 1.3rem Sora,system-ui,sans-serif;animation:fxOut .45s ease 1.5s forwards}
.fx-intro i{display:flex;width:112px;height:112px;border-radius:28px;background:#fff;align-items:center;justify-content:center;animation:fxPop .8s cubic-bezier(.2,1.5,.4,1) both}
.fx-intro img{width:84px;height:84px;object-fit:contain}
.fx-intro span{animation:fxUp .6s ease .5s both}
.fx-intro b{width:150px;height:4px;border-radius:4px;background:linear-gradient(90deg,#2ee59d,#1668c7);animation:fxLine 1s ease .5s both}
@keyframes fxPop{from{transform:scale(.3) rotate(-20deg);opacity:0}}
@keyframes fxUp{from{transform:translateY(20px);opacity:0}}
@keyframes fxLine{from{transform:scaleX(0)}}
@keyframes fxOut{to{opacity:0;visibility:hidden}}
.fx-glow{position:relative;isolation:isolate;transition:transform .2s ease}
.fx-glow::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(220px circle at var(--x,50%) var(--y,50%),rgba(46,229,157,.28),transparent 70%)}
.fx-glow.on::after{opacity:1}`;
d.head.appendChild(css);
var seen;try{seen=sessionStorage.getItem('intro');sessionStorage.setItem('intro','1')}catch(e){}
if(!seen&&!calm){var o=d.createElement('div');o.className='fx-intro';o.setAttribute('aria-hidden','true');o.innerHTML='<i><img src="mark.png" alt=""></i><span>Neolab Technologies</span><b></b>';d.body.appendChild(o);var end=function(){o.remove()};o.onclick=end;setTimeout(end,2000)}
d.querySelectorAll('.cols div,.founder,.product .wrap,.note').forEach(function(c){
c.classList.add('fx-glow');
if(c.parentNode.classList.contains('cols')){c.style.padding='14px 12px';c.style.borderRadius='12px'}
function move(e){var r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');c.classList.add('on');
if(!calm&&e.pointerType==='mouse'&&c.parentNode.classList.contains('cols'))c.style.transform='translate('+(x/r.width-.5)*8+'px,'+(y/r.height-.5)*8+'px)'}
function off(){c.classList.remove('on');c.style.transform=''}
c.addEventListener('pointermove',move);c.addEventListener('pointerdown',move);
['pointerleave','pointerup','pointercancel'].forEach(function(n){c.addEventListener(n,off)})});
})();
(function(){
var d=document,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var css=d.createElement('style');
css.textContent=`
.fx-progress{position:fixed;left:0;top:0;height:3px;width:100%;z-index:50;transform-origin:left;transform:scaleX(0);background:linear-gradient(90deg,#2ee59d,#1668c7)}
.hero{background:radial-gradient(60% 55% at 90% 10%,rgba(22,191,174,.18),transparent),radial-gradient(50% 45% at 0% 70%,rgba(22,104,199,.14),transparent)}
.fx-rv{opacity:0;translate:0 28px}
.fx-anim{transition:opacity .6s ease,translate .6s ease,transform .2s ease,box-shadow .2s ease}
.btn{transition:transform .15s ease,background .2s}.btn:active{transform:scale(.95)}
.founder:hover,.appcard:hover{box-shadow:0 12px 30px rgba(22,104,199,.18)}
.banner{box-shadow:0 18px 40px rgba(13,27,54,.18)}`;
d.head.appendChild(css);
var bar=d.createElement('div');bar.className='fx-progress';d.body.appendChild(bar);
function sc(){var m=d.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?scrollY/m:0)+')'}
addEventListener('scroll',sc,{passive:true});sc();
if(calm||!('IntersectionObserver' in window))return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('fx-rv');io.unobserve(e.target)}})},{threshold:.1});
d.querySelectorAll('section h2,.cols>div,.founder,.appcard,.product ul,ol li,.banner').forEach(function(el){
if(el.getBoundingClientRect().top<innerHeight)return;el.classList.add('fx-rv','fx-anim');io.observe(el)});
})();
(function(){
var d=document,shots=d.querySelectorAll('.shots img');if(!shots.length||!window.HTMLDialogElement)return;
var css=d.createElement('style');css.textContent='.fx-zoom{margin:auto;border:0;padding:0;background:transparent;max-width:94vw;max-height:94vh}.fx-zoom::backdrop{background:#000d}.fx-zoom img{display:block;max-width:94vw;max-height:90vh;border-radius:14px}.shots img{cursor:zoom-in}';d.head.appendChild(css);
var box=d.createElement('dialog');box.className='fx-zoom';var big=d.createElement('img');box.appendChild(big);d.body.appendChild(box);box.onclick=function(){box.close()};
shots.forEach(function(i){i.tabIndex=0;function open(){big.src=i.src;big.alt=i.alt;box.showModal()}i.onclick=open;i.onkeydown=function(e){if(e.key==='Enter')open()}});
})();
