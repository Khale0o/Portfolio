'use strict';
const game = document.querySelector('#game');
const key = 'qaid.lastSeen.web.v1', count = stations.length;
let done = 0, position = 0;
try { const n = Number(localStorage.getItem(key)); if(Number.isInteger(n) && n >= 0 && n <= count) done=n; } catch {}
function save(n) {
  done=n;
  try { localStorage.setItem(key,String(n)); } catch {}
}
const paragraphs = lines => lines.map(line=>'<p>'+line+'</p>').join('');
function home(){
  game.innerHTML = `<section class="cover"><div><div class="eyebrow">ملف ٠١ &nbsp; / &nbsp; شركة رِواق، القاهرة</div>
    <h1>آخر ظهور</h1><small>٢٠ نوفمبر ٢٠٢٦ &nbsp; • &nbsp; قضية خيالية</small>
    <p>عربية مالك لسه قدام شركة رِواق. تليفونه مقفول، وأخوه بيقول إنه ما رجعش. الأمن شاف حد خارج بالجاكت بتاعه. تقدر تثبت مين اللي خرج؟</p>
    <button class="primary" data-open="${done}">${done===count?'عرض خلاصة التحقيق':done?'كمّل التحقيق':'افتح البلاغ'} ←</button>
    <p class="muted">نسخة الويب التجريبية · أول ٦ محطات من اللعبة</p></div>
    <div class="file portrait"><bdi>CASE 01 / 20.11.26</bdi><img src="malek.webp" alt="صورة مالك في ملف البلاغ"><span class="stamp">مفقود</span><strong>مالك حمدي محمود</strong></div></section>`;
}
function attachment(a){
  const type = a.url.endsWith('.mp3') ? 'audio':'video';
  return `<figure><figcaption>${a.title}</figcaption><${type} src="${a.url}" controls playsinline preload="metadata"></${type}><details><summary>قراءة وصف المرفق</summary><p>${a.caption}</p></details></figure>`;
}
function render(i){
  position=i;
  let content='';
  if(i===count){
    content=`<section class="file"><h2>انتهت معاينة «آخر ظهور»</h2><p>قدرت تفرّق بين اللي شافه الشهود واللي افترضوه. بس لسه فيه فجوة بين الكاميرات. مين يقدر يثبت مكانه في الوقت ده؟</p><p>التحقيق بيكمل في نسخة أندرويد. دي خلاصة الأدلة اللي جمعتها لحد دلوقتي.</p><ol>${stations.map(s=>'<li>'+s.discovery+'</li>').join('')}</ol></section>`;
  }else{
    const s=stations[i],portrait=({0:'karim',2:'karim',4:'gaber'})[i];
    const form=`<form><h3>${s.prompt}</h3>${s.questions.map((q,j)=>`<fieldset><legend>${q.label}</legend>${q.options.map((option,k)=>`<label><input type="radio" required name="q${j}" value="${k}">${option}</label>`).join('')}</fieldset>`).join('')}
      <p id="feedback" role="alert"></p><button type="submit" class="primary">تأكيد الاستنتاج</button>
      <details><summary>محتاج تلميح؟</summary>${s.hint}</details></form>`;
    const result=`<div class="success"><h2>خيط جديد</h2>${paragraphs(s.after)}<p>${s.discovery}</p>
      <button class="primary" data-open="${i+1}">${i===count-1?'خلاصة التحقيق':'المحطة التالية'} ←</button></div>`;
    content=`<div class="work"><div><article class="file">${portrait?'<img class="face" src="'+portrait+'.webp" alt="">':''}<h2>${s.title}</h2>${paragraphs(s.body)}</article>${s.media.map(attachment).join('')}</div>
      <section class="query">${done>i?result:form}</section></div>`;
  }
  game.innerHTML=`<nav aria-label="محطات القضية">${stations.map((s,j)=>`<button title="${j<=done?s.title:'مقفلة'}" data-open="${j}" class="${i===j?'active':''}" ${j>done?'disabled':''}>${j+1}${j<done?' ✓':''}</button>`).join('')}</nav>
    <div class="line"><div style="width:${100*done/count}%"></div></div>${content}
    <footer class="row"><span class="muted">آخر ظهور · ${done} من ${count} محطات مكتملة</span><button id="reset">إعادة التحقيق</button></footer>`;
  window.scrollTo(0,0);
}
game.addEventListener('click',event=>{
  const btn=event.target.closest('button');
  if(!btn)return;
  if(btn.id==='reset' && confirm('تبدأ من الأول وتمسح التقدم المحفوظ في المتصفح؟')){save(0);home();window.scrollTo(0,0);}
  if(btn.dataset.open!==undefined && Number(btn.dataset.open)<=done)render(Number(btn.dataset.open));
});
game.addEventListener('submit',event=>{
  event.preventDefault();
  const values=new FormData(event.target),s=stations[position];
  if(!s.questions.every((q,j)=>values.get('q'+j)===String(q.answer))){
    document.getElementById('feedback').textContent='الدليل مش كفاية للاستنتاج ده. '+s.hint;
    return;
  }
  save(position+1);
  render(position);
  document.querySelector('.success').scrollIntoView({block:'center'});
});
home();
