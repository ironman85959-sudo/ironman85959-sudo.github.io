(function(){
var mail='NeolabTechnologies1@gmail.com';
var QA=[
['What is Filtrom?','filtrom about app kya hai what','Filtrom is a social app by Neolab: posts, stories, reels, chat, calls and live video.'],
['How do I download it?','download install apk uptodown milega kaise playstore','Filtrom is coming to Uptodown. The link will appear on the Filtrom page once it is approved.'],
['Is it free?','free price paisa paise cost charge','Filtrom is free to use. It shows ads, and some extras can be bought in the app.'],
['How old must I be?','age umar umr child bachche years','You must be at least 10. Under 18 needs a parent or guardian’s permission.'],
['How do I sign in?','sign login signup register account banaye google email','You can sign in with Google or with your email and a password.'],
['I forgot my password','forgot password bhool reset','On the sign-in screen, choose “Forgot password?” and follow the email you receive. Check spam too.'],
['What are coins and diamonds?','coin coins diamond diamonds shop banner theme wallpaper','Coins and diamonds are in-app items used in the Shop for personalisation. They cannot be exchanged for money.'],
['How do I change language?','language bhasha hindi english hinglish','Open Profile, then Settings, then Language. Some screens are not translated yet.'],
['Can I share my screen?','screen share video call voice','Yes. Start a video call and tap Share.'],
['How do I report or block someone?','report block abuse gali harass safety','Use Report or Block from the person’s profile or content. For urgent danger, contact local police.'],
['How do I delete my account?','delete remove account data hatao','Open Profile, Settings, Delete Account. To erase posts and messages too, email us your username.'],
['Is my data safe?','privacy data safe security','Please read the privacy policy (link in the menu). We do not sell personal information.'],
['How can I contact you?','contact support help email problem issue bug madad','Email '+mail+' with your username and a short description. Never send your password or OTP.']];
var css=document.createElement('style');
css.textContent='#nb{position:fixed;right:16px;bottom:16px;z-index:9;border:0;border-radius:30px;padding:13px 20px;background:#0d1b36;color:#fff;font:700 15px system-ui;box-shadow:0 6px 20px #0003}#np{position:fixed;right:12px;bottom:76px;z-index:9;width:min(350px,calc(100vw - 24px));max-height:70vh;display:flex;flex-direction:column;background:#fff;color:#0d1b36;border:1px solid #d8e5ef;border-radius:16px;box-shadow:0 12px 40px #0003;font:14px/1.5 system-ui}#np[hidden]{display:none}#nl{overflow:auto;padding:12px;flex:1}#nl p{margin:6px 0;padding:9px 12px;border-radius:12px;background:#f1f7fb}#nl p.me{background:#1668c7;color:#fff;margin-left:40px}#nl button{margin:3px;border:1px solid #16bfae;background:#fff;color:#0d1b36;border-radius:20px;padding:6px 10px}#nf{display:flex;gap:6px;padding:10px;border-top:1px solid #e3ecf4}#nf input{flex:1;min-width:0;padding:10px;border:1px solid #c9d9e6;border-radius:10px;font-size:16px}#nf button{border:0;border-radius:10px;background:#0d1b36;color:#fff;padding:0 14px}';
document.head.appendChild(css);
var btn=document.createElement('button');btn.id='nb';btn.textContent='Ask us';btn.setAttribute('aria-expanded','false');
var box=document.createElement('div');box.id='np';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label','Filtrom help assistant');
box.innerHTML='<div id="nl" aria-live="polite"></div><form id="nf"><input aria-label="Your question" placeholder="Type your question"><button>Send</button></form>';
document.body.append(box,btn);
var log=box.querySelector('#nl'),form=box.querySelector('#nf'),input=form.querySelector('input');
function say(t,me){var p=document.createElement('p');p.textContent=t;if(me)p.className='me';log.appendChild(p);log.scrollTop=log.scrollHeight}
function answer(q){
  var skip=['kya','hai','kaise','how','what','mera','the','app','kare','karu'];var words=q.toLowerCase().split(/[^a-z0-9]+/).filter(function(w){return w.length>2&&skip.indexOf(w)<0});
  var best=null,top=0;
  QA.forEach(function(item){var keys=item[1].split(' ');var score=0;words.forEach(function(w){if(keys.indexOf(w)>-1)score+=['app','filtrom','how','account','kaise'].indexOf(w)>-1?1:3});if(score>top){top=score;best=item}});
  return best?best[2]:'I don’t know that one yet. Please email '+mail+'.';
}
function ask(q){say(q,true);say(answer(q))}
say('Hi! I’m the Filtrom help bot. I give ready-made answers. Pick a question or type one.');
QA.slice(0,6).forEach(function(item){var b=document.createElement('button');b.type='button';b.textContent=item[0];b.onclick=function(){say(item[0],true);say(item[2])};log.appendChild(b)});
btn.onclick=function(){box.hidden=!box.hidden;btn.setAttribute('aria-expanded',String(!box.hidden));btn.textContent=box.hidden?'Ask us':'Close'};
form.onsubmit=function(e){e.preventDefault();var q=input.value.trim();if(q){ask(q);input.value=''}};
})();
