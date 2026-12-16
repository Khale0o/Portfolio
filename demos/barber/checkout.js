'use strict';
const el = id=>document.getElementById(id);
const names=['عمر','يوسف','حسام'];
const services=[['قص شعر',120],['تحديد الذقن',60],['حلاقة أطفال',85],['غسيل شعر',35],['تصفيف',55],['تنظيف بشرة',150]];
const key='salon.web.receipts.v1';
const money=n=>new Intl.NumberFormat('ar-EG',{maximumFractionDigits:2}).format(n)+' ج.م';
let staff=0,cart=services.map(()=>0),receipts=[];
const sum=cart=>cart.reduce((a,n,i)=>a+n*services[i][1],0);
const quantity=items=>items.reduce((a,n)=>a+n,0);
const methods=Array.from(el('method').options,o=>o.value);
try{
 const data=JSON.parse(localStorage.getItem(key));
 if(Array.isArray(data))receipts=data.filter(r=>r&&Number.isInteger(r.staff)&&names[r.staff]&&Array.isArray(r.cart)&&r.cart.length===services.length&&r.cart.every(n=>Number.isInteger(n)&&n>=0)&&methods.includes(r.method)&&Number.isFinite(r.time)&&Number.isFinite(r.discount)&&Number.isFinite(r.total));
}catch{}
function save(){
 try{localStorage.setItem(key,JSON.stringify(receipts))}
 catch{el('notice').textContent='التخزين غير متاح. الفواتير الحالية مؤقتة.'}
}
function totals(){
 const amount=sum(cart),discount=el('discount').valueAsNumber;
 const valid=Number.isFinite(discount)&&discount>=0&&discount<=amount&&el('discount').validity.valid;
 el('subtotal').textContent=money(amount);
 el('total').textContent=valid?money(amount-discount):'—';
 el('error').textContent=valid?'':'اكتب خصمًا من صفر لحد قيمة الفاتورة، بحد أقصى رقمين بعد العلامة.';
 el('pay').disabled=!valid||amount===0;
 return valid&&amount>0?{discount,total:Math.round((amount-discount)*100)/100}:null;
}
function basket(){
 el('who').textContent=names[staff];
 el('staff').innerHTML=names.map((name,i)=>`<button data-staff="${i}" aria-pressed="${staff===i}">${name}</button>`).join('');
 el('basket').innerHTML=cart.map((n,i)=>n?`<div class="entry split"><span>${services[i][0]} × ${n}<br><small>${money(n*services[i][1])}</small></span><div class="row"><button data-remove="${i}" aria-label="تقليل ${services[i][0]}">−</button><button data-add="${i}" aria-label="زيادة ${services[i][0]}">+</button></div></div>`:'').join('')||'<p class="note">اختار خدمة علشان تبدأ فاتورة.</p>';
 totals();
}
function historyView(){
 const sales=rows=>money(rows.reduce((a,r)=>a+r.total,0));
 el('sales').textContent=sales(receipts);
 el('number').textContent=receipts.length;
 el('count').textContent=receipts.reduce((a,r)=>a+quantity(r.cart),0);
 el('summary').innerHTML=names.map((name,i)=>`<span>${name} · <b>${sales(receipts.filter(r=>r.staff===i))}</b></span>`).join('');
 el('list').innerHTML=receipts.map((r,i)=>`<div class="entry split"><span>رقم ${i+1} · ${names[r.staff]} · ${r.method}</span><b>${money(r.total)}</b><button data-view="${i}">عرض الإيصال</button></div>`).reverse().join('')||'<p class="note">لسه مفيش فواتير مسجّلة.</p>';
}
function showReceipt(i){
 const r=receipts[i];
 el('receipt').innerHTML=`<h2 id="heading">صالون برو</h2><p>إيصال تجريبي رقم ${i+1} · ${names[r.staff]}</p><small>${new Date(r.time).toLocaleString('ar-EG')}</small><hr>
 ${r.cart.map((n,j)=>n?`<p class="split">${services[j][0]} × ${n}<span>${money(n*services[j][1])}</span></p>`:'').join('')}
 <hr><p class="split">الخصم<span>${money(r.discount)}</span></p><p class="split">الإجمالي · ${r.method}<b>${money(r.total)}</b></p>`;
 document.querySelector('dialog').showModal();
}
function clearCart(){cart=services.map(()=>0);el('discount').value=0;basket()}
el('services').innerHTML=services.map(([name,price],i)=>`<button data-add="${i}">${name}<small>${money(price)}</small></button>`).join('');
document.addEventListener('click',event=>{
 const button=event.target.closest('button');
 if(!button)return;
 const d=button.dataset;
 if('add' in d){cart[d.add]++;basket()}
 if('remove' in d){cart[d.remove]--;basket()}
 if('staff' in d){staff=Number(d.staff);basket()}
 if('view' in d)showReceipt(Number(d.view));
});
el('discount').addEventListener('input',totals);
el('pay').onclick=()=>{
 const amount=totals();if(!amount)return;
 receipts.push({staff,cart:cart.slice(),...amount,method:el('method').value,time:Date.now()});
 save();historyView();clearCart();showReceipt(receipts.length-1);
};
el('reset').onclick=()=>{
 if(!confirm('تمسح كل الفواتير التجريبية من المتصفح؟'))return;
 staff=0;receipts=[];el('method').selectedIndex=0;save();clearCart();historyView();
};
el('print').onclick=()=>window.print();
el('close').onclick=()=>document.querySelector('dialog').close();
basket();historyView();
