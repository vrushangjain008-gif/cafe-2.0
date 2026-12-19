if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(function(){document.querySelectorAll('.bq').forEach(function(b){if(b.matches(':hover,:focus'))return;b.scrollTo({left:b.scrollLeft<(b.scrollWidth-b.clientWidth)/2?b.scrollWidth:0,behavior:'smooth'})})},3500)
;

(function(){
var s=document.getElementById('site');
function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var money=function(n){return '\u20b9'+Number(n).toLocaleString('en-IN')};

/* ---------- scroll reveal ---------- */
var els=document.querySelectorAll('#home .sec h2,#home .lead,#home .chips,#home .cards>div,#home .contact>div,#home .times');
els.forEach(function(e){e.classList.add('rv')});
if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')})}
else{
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
els.forEach(function(e,i){e.style.transitionDelay=(i%3)*90+'ms';io.observe(e)});
}

/* ---------- room data ---------- */
var R={
standard:{name:'Standard Room',price:2000,max:2,eye:'Garden view',
desc:'A calm, well-lit room with warm wooden finishes, a king-size bed and a work desk. Ideal for solo travellers, couples and short stays.',
facts:[['Room size','28 m\u00b2'],['Bed','King bed'],['Guests','2 adults + 1 child, or 3 adults'],['View','Garden view']],
groups:[['Room & Comfort',['King-size bed with premium linen','Air conditioning','Wall-mounted smart TV','Work desk with ergonomic chair','Warm ambient lighting','Curtains with blackout lining','Wardrobe and in-room safe']],
['Bathroom',['Rain shower','Complimentary toiletries','Hair dryer','Fresh towels daily']],
['Services',['Free high-speed Wi-Fi','24\u00d77 room service','Daily housekeeping','Access to the swimming pool']]]},
deluxe:{name:'Deluxe Room',price:3500,max:3,eye:'Balcony & green view',
desc:'More space and a private balcony. Open the sliding doors to soft light and green views, with comfortable seating to unwind in the evening.',
facts:[['Room size','38 m\u00b2'],['Bed','King bed'],['Guests','3 adults + up to 2 children, or 4 adults'],['View','Private balcony']],
groups:[['Room & Comfort',['King-size bed with plush bedding','Private balcony with seating','Floor-to-ceiling sliding glass door','Air conditioning and ceiling fan','Smart TV','Reading lamps and soft rug','Spacious wardrobe']],
['Bathroom',['Rain shower','Premium toiletries','Bathrobes and slippers','Hair dryer']],
['Services',['Free high-speed Wi-Fi','In-room tea and coffee','Mini bar','24\u00d77 room service','Daily housekeeping','Access to the swimming pool and spa']]]},
suite:{name:'Luxury Suite',price:6000,max:4,eye:'Garden-facing glass wall',
desc:'Our most spacious stay: a super king bed, a separate lounge and a glass wall that opens the room to the garden. Private sun loungers and a freestanding bathtub make it a retreat of its own.',
facts:[['Room size','65 m\u00b2'],['Bed','Super king bed + lounge'],['Guests','2 adults + 2 children'],['View','Private garden']],
groups:[['Suite Living',['Super king bed with premium linen','Separate lounge area','Floor-to-ceiling glass walls','Private outdoor sun loungers','Designer lamps and ambient lighting','Smart TV and sound system','Climate control']],
['Bathroom',['Freestanding bathtub','Rain shower','Luxury bath amenities','Bathrobes and slippers']],
['Services',['Free high-speed Wi-Fi','Welcome drink and mini bar','Priority check-in','24\u00d77 room service','Daily housekeeping and turndown','Access to the swimming pool and spa','Airport pick-up on request']]]}
};
function img(k){var i=document.querySelector('.cards [data-room="'+k+'"] img');return i?i.src:''}

function renderRoom(k){var r=R[k];
var im=$('rpImg');im.src=img(k);im.alt=r.name;
$('rpEye').textContent=r.eye;$('rpTitle').textContent=r.name;$('rpPrice').textContent=money(r.price);$('rpDesc').textContent=r.desc;
var f=$('rpFacts');f.textContent='';
r.facts.forEach(function(x){var d=el('div');d.appendChild(el('small',null,x[0]));d.appendChild(el('strong',null,x[1]));f.appendChild(d)});
var g=$('rpGroups');g.textContent='';
r.groups.forEach(function(x){var d=el('div','rp-group');d.appendChild(el('h3',null,x[0]));var u=el('ul');x[1].forEach(function(t){u.appendChild(el('li',null,t))});d.appendChild(u);g.appendChild(d)});
$('sbPrice').textContent=money(r.price);$('sbBook').href='#book-'+k;
}

/* ---------- booking ---------- */
var bk=null;
function ymd(d){var m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(x<10?'0':'')+x}
function addDays(d,n){var x=new Date(d.getTime());x.setDate(x.getDate()+n);return x}
function pd(v){var p=v.split('-');return new Date(+p[0],+p[1]-1,+p[2])}
function fd(v){return pd(v).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})}
var minRooms=1;
// har deluxe room: 3 adults + 2 children, ya 4 adults
function deluxe(a,k){var n=1;while(Math.max(0,a-3*n)>n-Math.ceil(k/2))n++;return n}
function need(){
var a=+$('bkGuests').value,c=+$('bkKids').value;
var k=Math.max(0,c-1); // ek extra bachcha kisi bhi room mein adjust
var n=bk==='standard'?Math.ceil((a+k)/3):bk==='deluxe'?deluxe(a,k):Math.max(Math.ceil(a/2),Math.ceil(k/2));
var sel=+$('bkRooms').value;
$('bkNeed').textContent=sel<n?'Please select at least '+n+' rooms to continue.':'';
$('bkNeed').hidden=sel>=n;
minRooms=n;
return sel;
}
var free=0;
function fillRooms(){
var t={standard:'Standard',deluxe:'Deluxe',suite:'Suite'}[bk],total={standard:20,deluxe:15,suite:10}[bk];
free=typeof freeRooms==='function'?freeRooms(t,$('bkIn').value,$('bkOut').value):total;
var rm=$('bkRooms'),old=+rm.value||1;rm.textContent='';
for(var q=1;q<=free;q++){var o=el('option',null,q+(q>1?' rooms':' room'));o.value=q;rm.appendChild(o)}
if(!free){var z=el('option',null,'Sold out for these dates');z.value=0;rm.appendChild(z)}
rm.value=Math.min(old,free);
}
window.addEventListener('load',function(){if(bk)calc()});
function calc(){
fillRooms();
var rooms=need();
var a=$('bkIn').value,b=$('bkOut').value;
if(!a||!b){$('bkNights').textContent='-';$('bkTotal').textContent='-';return null}
var n=Math.round((pd(b)-pd(a))/864e5);
if(!(n>=1)){$('bkNights').textContent='-';$('bkTotal').textContent='-';return null}
var t=n*R[bk].price*rooms;
$('bkNights').textContent=n+(n>1?' nights':' night');$('bkTotal').textContent=money(t);
return {nights:n,total:t,rooms:rooms};
}
function renderBook(k){
bk=k;var r=R[k];
$('bkBack').href='#room-'+k;$('bkImg').src=img(k);$('bkImg').alt=r.name;
$('bkRoom').textContent=r.name;$('bkRate').textContent=money(r.price)+' / night';
$('bookForm').reset();$('bkErr').textContent='';
$('bkGrid').hidden=false;$('bkH').hidden=false;$('bkDone').hidden=true;
var g=$('bkGuests');g.textContent='';
for(var i=1;i<=10;i++){var o=el('option',null,i+(i>1?' adults':' adult'));o.value=i;g.appendChild(o)}
$('bkRooms').textContent='';
var kd=$('bkKids');kd.textContent='';
for(var j=0;j<=10;j++){var c=el('option',null,j+(j===1?' child':' children'));c.value=j;kd.appendChild(c)}
var t=new Date();
$('bkIn').min=ymd(t);$('bkIn').value=ymd(t);
$('bkOut').min=ymd(addDays(t,1));$('bkOut').value=ymd(addDays(t,1));
calc();
}
$('bkIn').addEventListener('change',function(){
var a=$('bkIn').value;if(!a)return;
var min=ymd(addDays(pd(a),1));$('bkOut').min=min;
if(!$('bkOut').value||$('bkOut').value<min)$('bkOut').value=min;
calc();
});
$('bkOut').addEventListener('change',calc);
$('bkGuests').addEventListener('change',calc);$('bkKids').addEventListener('change',calc);$('bkRooms').addEventListener('change',calc);
$('bookForm').addEventListener('submit',function(e){
e.preventDefault();
var err=$('bkErr');err.textContent='';
var name=$('bkName').value.trim(),ph=$('bkPhone').value.replace(/\D/g,''),em=$('bkEmail').value.trim();
var c=calc();
if(!name){err.textContent='Please enter your full name.';return}
if(ph.length<10){err.textContent='Please enter a valid phone number (at least 10 digits).';return}
if(em&&!/^\S+@\S+\.\S+$/.test(em)){err.textContent='Please enter a valid email address.';return}
if(!c){err.textContent='Check-out must be after check-in.';return}
if(!free||minRooms>free){err.textContent='These rooms cannot be booked for the selected dates.';return}
if(c.rooms<minRooms){err.textContent='Booking not possible: select at least '+minRooms+' rooms for these guests.';return}
if(c.nights>30){err.textContent='You can book up to 30 nights at a time.';return}
var r=R[bk],id='BK-'+Date.now(),inn=$('bkIn').value,out=$('bkOut').value;
var dates=fd(inn)+' - '+fd(out)+' ('+c.nights+(c.nights>1?' nights)':' night)');
try{
var known=DB.get('bookings').some(function(b){return String(b.guest).trim().toLowerCase()===name.toLowerCase()&&(b.phone||'')===ph});DB.add('bookings',{id:id,guest:name,room:r.name+' x '+c.rooms,dates:dates,from:inn,to:out,phone:ph,email:em,status:'Confirmed',people:$('bkGuests').value+' adults, '+$('bkKids').value+' children'});
DB.add('bills',{id:'INV-'+Date.now(),guest:name,amount:c.total,status:'Pending'});
DB.log('Website booking: '+name+' - '+r.name);if(typeof notify==='function'){notify('Bookings');if(!known)notify('Customers')}
}catch(x){err.textContent='Could not save the booking in this browser.';return}
$('bkMsg').textContent='Thank you, '+name+'. Your room is reserved. Keep your Ticket ID safe: you need it, with your name, to login as Guest.';
var d=$('bkDet');d.textContent='';
[['Ticket ID',id],['Room',r.name+' x '+c.rooms],['Dates',dates],['Guests',$('bkGuests').value+' adults, '+$('bkKids').value+' children'],['Total',money(c.total)+' (pay at the resort)']].forEach(function(x,i){
var l=el('div','bk-line');l.appendChild(el('span',null,x[0]));l.appendChild(el('b',null,x[1]));d.appendChild(l)});
var tb=$('bkTid');tb.textContent='';tb.appendChild(el('small',null,'Your Ticket ID'));tb.appendChild(el('b',null,id));
var info='Luxe Resort ticket\nTicket ID: '+id+'\nGuest: '+name+'\nRoom: '+r.name+' x '+c.rooms+'\nDates: '+dates+'\nLogin as Guest with your name and this Ticket ID.';
var L=$('bkLinks');L.textContent='';
var dl=el('button','btn gold','Download your ticket');dl.type='button';dl.style.cssText='border:0;cursor:pointer;font-family:inherit';dl.onclick=function(){ticket(id,true)};L.appendChild(dl);
if(em){var ea=el('a','btn ghost','Email my ticket');ea.href='mailto:'+em+'?subject='+encodeURIComponent('Your Luxe Resort ticket '+id)+'&body='+encodeURIComponent(info);L.appendChild(ea)}
var sa=el('a','btn ghost','SMS my ticket');sa.href='sms:'+ph+'?&body='+encodeURIComponent(info);L.appendChild(sa);
$('bkGrid').hidden=true;$('bkH').hidden=true;$('bkDone').hidden=false;
s.style.scrollBehavior='auto';s.scrollTop=0;s.style.scrollBehavior='';
});

/* ---------- login role buttons ---------- */
var rb=document.querySelectorAll('#loginPage .roles button');
rb.forEach(function(b){b.addEventListener('click',function(){
rb.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});
b.classList.add('on');b.setAttribute('aria-pressed','true');
$('role').value=b.getAttribute('data-role');
$('loginBtn').textContent='Login as '+b.getAttribute('data-role');
})});

/* ---------- room cards open the room page ---------- */
document.querySelectorAll('.cards [data-room]').forEach(function(c){
function go(){location.hash='room-'+c.getAttribute('data-room')}
c.addEventListener('click',go);
c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
});

/* ---------- page routing by hash ---------- */
var cur='home',curKey=null,last=0;
function route(){
var h=location.hash.replace(/^#/,''),v='home',k=null;
if(h==='login')v='login';
else if(h.indexOf('room-')===0&&R[h.slice(5)]){v='room';k=h.slice(5)}
else if(h.indexOf('book-')===0&&R[h.slice(5)]){v='book';k=h.slice(5)}
if(v===cur&&k===curKey)return;
s.style.scrollBehavior='auto';
if(cur==='home')last=s.scrollTop;
if(v==='room')renderRoom(k);
if(v==='book')renderBook(k);
s.setAttribute('data-view',v);cur=v;curKey=k;
if(v==='home'){
var t=(h&&h!=='home')?document.getElementById(h):null;
if(t&&$('home').contains(t))t.scrollIntoView();else s.scrollTop=last;
}else s.scrollTop=0;
s.style.scrollBehavior='';
}
window.addEventListener('hashchange',route);route();
})();
;

// Data browser ke localStorage me save hota hai
const SEED = {
  rooms: [['Standard',20,100,2000],['Deluxe',15,200,3500],['Suite',10,300,6000]].flatMap(([type,n,base,price])=>Array.from({length:n},(_,i)=>({id:String(base+i+1),type,price,status:'Available'}))),
  bookings: [],
  customers: [],
  bills: [],
  staff: [{name:'Ravi Kumar',role:'Receptionist',shift:'Morning',status:'On Duty'}],
  tasks: [],
  activities: [{action:'System started',time:new Date().toLocaleString()}]
};
const DB = {
  get: k => JSON.parse(localStorage.getItem('hotel_' + k)) || SEED[k] || [],
  set: (k, v) => localStorage.setItem('hotel_' + k, JSON.stringify(v)),
  add(k, item) { this.set(k, [...this.get(k), item]); },
  log(action) { this.set('activities', [{ action, time: new Date().toLocaleString() }, ...this.get('activities')].slice(0, 20)); }
};
// Purana booking data sirf ek baar saaf karta hai
if(!localStorage.getItem('hotel_cleared3')){['bookings','bills','activities','customers','tasks'].forEach(k=>localStorage.removeItem('hotel_'+k));
DB.set('rooms',DB.get('rooms').map(r=>({...r,status:'Available'})));localStorage.setItem('hotel_cleared3','1')}
// booking "Deluxe Room x 2" -> type aur kitne rooms
const kindOf=b=>['Standard','Deluxe','Suite'].find(t=>String(b.room).includes(t));
const countOf=b=>+(String(b.room).split(' x ')[1]||1);
// in dates par kitne room khali hain
function freeRooms(type,from,to){const used=DB.get('bookings').filter(b=>kindOf(b)===type&&b.status!=='Checked Out'&&(!b.from||(b.from<to&&from<b.to))).reduce((n,b)=>n+countOf(b),0);
return Math.max(0,DB.get('rooms').filter(r=>r.type===type).length-used)}
// check-in par room numbers Occupied karta hai
function occupy(b){const rooms=DB.get('rooms'),free=rooms.filter(r=>r.type===kindOf(b)&&r.status==='Available').slice(0,countOf(b));
if(free.length<countOf(b))return false;free.forEach(r=>r.status='Occupied');b.nos=free.map(r=>r.id);DB.set('rooms',rooms);return true}
if(!localStorage.getItem('hotel_rooms45')){localStorage.removeItem('hotel_rooms');const all=DB.get('bookings');DB.set('rooms',DB.get('rooms'));
all.filter(b=>b.status==='Checked In').forEach(occupy);DB.set('bookings',all);localStorage.setItem('hotel_rooms45','1')}
// purana sample "Cleaning" wala room 201 ek baar theek karta hai
if(!localStorage.getItem('hotel_fix201')){if(!DB.get('bookings').some(b=>(b.nos||[]).includes('201')))DB.set('rooms',DB.get('rooms').map(r=>r.id==='201'?{...r,status:'Available'}:r));
localStorage.removeItem('hotel_tasks');localStorage.setItem('hotel_fix201','1')}
// ek baar: test me jude naye rooms aur guest ka sab data (bookings, bills, customers, services, dots, activity) saaf karta hai
if(!localStorage.getItem('hotel_reset1')){['rooms','bookings','bills','customers','services','notes','activities'].forEach(k=>localStorage.removeItem('hotel_'+k));localStorage.setItem('hotel_reset1','1')}
const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
function fill(id, rows) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = rows.map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('');
}
const btn = (label, call) => `<button onclick="${call}">${label}</button>`;

const $=i=>document.getElementById(i);let role,me,page;
const MENU={Admin:['Dashboard','Rooms','Services','Bookings','Customers','Billing','Staff'],Staff:[],Guest:['My Stay','Request Service','My Bills']};
// staff ke job ke hisaab se menu (baaki sab: My Work + Rooms)
let job='';
const STAFF_MENU={Receptionist:['Bookings','Rooms'],Manager:['Bookings','Rooms'],Chef:['Guests']};
const menuOf=()=>role==='Staff'?(STAFF_MENU[job]||['My Work','Rooms']):MENU[role];
// service ka type -> kaun sa staff role karega
const SVC={Housekeeping:'Housekeeper',Electricity:'Electrician',Gardening:'Gardener',Security:'Security Guard',Transport:'Driver',Dining:'Waiter'};
const guestIn=id=>{const b=DB.get('bookings').find(b=>b.status==='Checked In'&&(b.nos||[]).includes(id));return b?esc(b.guest):'-'};
const canAct=()=>role==='Admin'||['Receptionist','Manager','Housekeeper'].includes(job);
function addSvc(i){const r=DB.get('rooms')[i],t=$('sv_'+i).value;if(!r)return;DB.add('services',{id:'SV-'+Date.now(),room:r.id,type:t,role:SVC[t],status:'Pending',time:new Date().toLocaleString()});DB.log('Service '+t+' - room '+r.id);go(page)}
// admin ke menu me red dot: kisi section me kuch naya aaya to dot, khol lene par hat jaata hai
function notify(sec){const n=DB.get('notes');if(!n.includes(sec))DB.set('notes',[...n,sec])}
function dots(){const n=DB.get('notes');[...$('menu').children].forEach(l=>{l.className=(l.textContent===(page==='Add Room'?'Rooms':page)?'active':'')+(role==='Admin'&&n.includes(l.textContent)&&l.textContent!==(page==='Add Room'?'Rooms':page)?' nd':'')})}
window.addEventListener('storage',e=>{if(role==='Admin'&&e.key==='hotel_notes')dots()});
function guestSvc(){const r=$('gr').value,t=$('gt').value;DB.add('services',{id:'SV-'+Date.now(),room:r,type:t,role:SVC[t],guest:me,status:'Requested',time:new Date().toLocaleString()});DB.log('Guest request: '+t+' room '+r);notify('Services');msg='Request sent to reception.';go(page)}
function svcDel(i){const a=DB.get('services');a.splice(i,1);DB.set('services',a);go(page)}
const table=(h,rows)=>`<div class="section-card"><table class="data-table"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')||'<tr><td>Nothing here yet</td></tr>'}</table></div>`;
let msg='';
function change(k,i,s){const a=DB.get(k);msg='';
if(k==='bookings'&&s==='Checked In'&&!occupy(a[i])){msg='Not enough available rooms. Mark cleaned rooms as available first.';return go(page)}
if(k==='bookings'&&s==='Checked In')notify('Rooms');if(k==='services'&&s==='Done'&&role!=='Admin')notify('Services');if(k==='bills'&&s==='Paid'&&role!=='Admin')notify('Billing');
if(k==='bookings'&&s==='Checked Out'){DB.set('rooms',DB.get('rooms').map(r=>(a[i].nos||[]).includes(r.id)?{...r,status:'Cleaning'}:r))}
a[i].status=s;DB.set(k,a);go(page)}
const summary=()=>table(['Room type','Total','Available','Occupied','Cleaning'],['Standard','Deluxe','Suite'].map(t=>{const l=DB.get('rooms').filter(r=>r.type===t),c=x=>l.filter(r=>r.status===x).length;return [t,l.length,c('Available'),c('Occupied'),c('Cleaning')]}));
let filter='All',q='';
// type: dropdown se, warna room number ke pehle digit se (1 Standard, 2 Deluxe, 3 Suite)
const typeFor=id=>filter!=='All'?filter:{1:'Standard',2:'Deluxe',3:'Suite'}[id[0]];
function showRows(){const ql=q.toLowerCase(),qn=q.replace(/[₹,\s]/g,'');let n=0;
document.querySelectorAll('#view tr[data-id]').forEach(tr=>{const d=tr.dataset,ok=(!q||d.id.startsWith(q)||(qn!==''&&d.price.startsWith(qn))||d.type.toLowerCase().includes(ql))&&(filter==='All'||d.type===filter);tr.hidden=!ok;if(ok)n++});
$('rinfo').textContent=!q?'':n?n+(n>1?' rooms':' room')+' found.':'No room found.'+(role==='Admin'?' Click Add Room to add a new one.':'')}
function addRoom(){const id=$('nid').value.trim(),type=$('ntype').value,price=+$('nprice').value||{Standard:2000,Deluxe:3500,Suite:6000}[type];
const fail=t=>{$('ninfo').textContent=t;$('nid').focus()};
if(!id)return fail('Type the new room number in the box above.');
if(DB.get('rooms').some(r=>r.id===id))return fail('Room '+id+' already exists. Type a new number.');
DB.add('rooms',{id,type,price,status:'Available'});msg='Room '+esc(id)+' added as '+type+'.';q='';go('Rooms')}
const ROLES=['Receptionist','Housekeeper','Manager','Chef','Waiter','Security Guard','Gardener','Electrician','Driver'];
const roleOptions=()=>ROLES.map(r=>`<option>${r}</option>`).join('');
function duty(name,job,status){const a=DB.get('staff'),x=a.find(t=>t.name.toLowerCase()===name.toLowerCase());
if(x){x.status=status;if(job)x.role=job}else a.push({name,role:job,shift:'Morning',status});DB.set('staff',a);if(status==='On Duty')notify('Staff')}
function logout(){if(role==='Staff')duty(me,'','Off Duty');location.reload()}
function addStaff(){const n=$('sname').value.trim();if(!n)return;DB.add('staff',{name:n,role:$('srole').value,shift:'Morning',status:'On Duty'});go(page)}
const same=n=>String(n).trim().toLowerCase()===me.toLowerCase();
// "17 Dec - 20 Dec (3 nights)" ko check-in aur check-out mein todta hai
function stay(b){const [a,c]=String(b.dates).replace(/\s*\(.*\)/,'').split(' - ');return [['Ticket ID',b.id],['Guest',b.guest],['Room',b.room||'-'],['Status',b.status],['Check-in',a+', 2 PM'],['Check-out',c?c+', 11 AM':'-'],['Guests',b.people||'-']]}
const rowsHtml=b=>stay(b).map(([k,v])=>`<tr><th style="text-align:left">${k}</th><td>${esc(v)}</td></tr>`).join('');
function myStay(){const list=DB.get('bookings').filter(b=>same(b.guest));
if(!list.length)return '<div class="section-card">Is naam se koi booking nahi mili. Wahi naam likhein jo booking ke time diya tha.</div>';
return list.map(b=>`<div class="section-card"><table class="data-table">${rowsHtml(b)}</table><p><button class="act" onclick="ticket('${esc(b.id)}')">Download ticket</button></p></div>`).join('')}
function ticket(id,pub){const b=DB.get('bookings').find(x=>x.id===id&&(pub||same(x.guest)));if(!b)return;
const [bid,guest,room,status,cin,cout,people]=stay(b).map(x=>esc(x[1]));
const page=`<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ticket ${bid}</title></head><body><div class="t">
<header><h1>LUXE RESORT</h1>&#9733; &#9733; &#9733; &#9733; &#9733;<div>Your stay pass</div></header>
<main><small>Guest</small><div class="name">${guest}</div><div class="g">
<div><small>Room</small><b>${room}</b></div><div><small>Status</small><b class="st">${status}</b></div>
<div><small>Check-in</small><b>${cin}</b></div><div><small>Check-out</small><b>${cout}</b></div><div><small>Guests</small><b>${people}</b></div></div></main>
<div class="cut"></div>
<footer><div class="bar"></div><div class="id">${bid}</div><p>Show this pass at the reception. Demo project ticket.</p></footer>
</div></body></html>`;
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([page],{type:'text/html'}));a.download='ticket-'+b.id+'.html';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function go(p){page=p;$('title').textContent=p;
if(role==='Admin')DB.set('notes',DB.get('notes').filter(x=>x!==p));dots();
const rooms=DB.get('rooms'),mine=a=>a.map((x,i)=>[x,i]).filter(([x])=>role!=='Guest'||same(x.guest));let h='';
if(p==='Dashboard'){const k=(t,v)=>`<div class="kpi-card"><div class="kpi-info"><h4>${t}</h4><h2>${v}</h2></div></div>`;h=`<div class="dashboard-grid">${k('Revenue','₹'+DB.get('bills').filter(b=>b.status==='Paid').reduce((s,b)=>s+b.amount,0))}${k('Occupied',rooms.filter(r=>r.status==='Occupied').length+'/'+rooms.length)}${k('Cleaning',rooms.filter(r=>r.status==='Cleaning').length)}</div><div class="room-grid">${rooms.map(r=>`<div class="room-box ${r.status.toLowerCase()}">${esc(r.id)}</div>`).join('')}</div>`}
if(p==='Rooms'){const opts=['All','Standard','Deluxe','Suite'].map(t=>`<option value="${t}"${t===filter?' selected':''}>${t==='All'?'All rooms':t}</option>`).join('');
const list=[...rooms.entries()].sort((x,y)=>x[1].id.localeCompare(y[1].id,undefined,{numeric:true}));
h=`<p><select onchange="filter=this.value;showRows()">${opts}</select> <input id="rid" placeholder="Search by room no., type or price" value="${esc(q)}" oninput="q=this.value.trim();showRows()"> `+(role==='Admin'?`<button class="act" onclick="go('Add Room')">+ Add Room</button>`:'')+`</p><p id="rinfo" style="font-weight:700"></p>`+`<div class="section-card"><table class="data-table"><tr><th>Room</th><th>Type</th><th>Price</th><th>Status</th><th>Guest</th><th>Action</th></tr>`+list.map(([i,r])=>`<tr data-id="${esc(r.id)}" data-type="${r.type}" data-price="${r.price}"><td>${esc(r.id)}</td><td>${r.type}</td><td>₹${r.price}</td><td>${r.status}</td><td>${guestIn(r.id)}</td><td>${!canAct()?'-':r.status==='Occupied'?btn('Check-out',`change('rooms',${i},'Cleaning')`):r.status==='Cleaning'?btn('Mark Clean',`change('rooms',${i},'Available')`):'-'}</td></tr>`).join('')+'</table></div>'}
if(p==='Add Room'&&role==='Admin')h=`<div class="section-card nr"><h3>Add a new room</h3><input id="nid" placeholder="Room number" autocomplete="off"><select id="ntype"><option>Standard</option><option>Deluxe</option><option>Suite</option></select><input id="nprice" type="number" placeholder="Price ₹ per night (optional)"><p><button class="act" onclick="addRoom()">Save Room</button> <button onclick="go('Rooms')">Cancel</button></p><p id="ninfo" style="color:#b00020;font-weight:700"></p></div>`;
if(p==='Services'){const pend=DB.get('services').map((x,i)=>[x,i]),opts=Object.keys(SVC).map(t=>`<option>${t}</option>`).join('');
const list=[...rooms.entries()].sort((x,y)=>x[1].id.localeCompare(y[1].id,undefined,{numeric:true}));
h=table(['Room','Type','Status','Service needed','Request service'],list.map(([i,r])=>[esc(r.id),r.type,r.status,pend.filter(([x])=>x.room===r.id&&x.status!=='Done').map(([x])=>x.type).join(', ')||'-',`<select id="sv_${i}">${opts}</select> `+btn('Request',`addSvc(${i})`)]))
+'<h3 style="margin:18px 0 8px">All service requests</h3>'+table(['Room','Service','For','Status','Time','Action'],pend.slice().reverse().map(([x,i])=>[esc(x.room),x.type,x.role,x.status==='Requested'?'Guest request: '+esc(x.guest||''):x.status,x.time,(x.status==='Requested'?btn('Send to Staff',`change('services',${i},'Pending')`)+' ':x.status==='Pending'?btn('Mark Done',`change('services',${i},'Done')`)+' ':'')+btn('Remove',`svcDel(${i})`)]))}
if(p==='My Work'){const my=DB.get('services').map((x,i)=>[x,i]).filter(([x])=>x.role===job&&x.status!=='Requested').reverse();
h=table(['Room','Service needed','Guest staying','Status','Time','Action'],my.map(([x,i])=>[esc(x.room),x.type,guestIn(x.room),x.status,x.time,x.status==='Done'?'-':btn('Mark Done',`change('services',${i},'Done')`)]));
if(job==='Housekeeper')h+='<h3 style="margin:18px 0 8px">Rooms to clean</h3>'+table(['Room','Type','Status','Action'],rooms.map((r,i)=>[r,i]).filter(([r])=>r.status==='Cleaning').map(([r,i])=>[esc(r.id),r.type,r.status,btn('Mark Clean',`change('rooms',${i},'Available')`)]))}
if(p==='Guests'){const inn=DB.get('bookings').filter(b=>b.status==='Checked In'),soon=DB.get('bookings').filter(b=>b.status==='Confirmed');
const pc=b=>{const n=String(b.people||'').match(/\d+/g)||[];return [+n[0]||0,+n[1]||0]},sum=l=>l.reduce((t,b)=>{const [x,y]=pc(b);return [t[0]+x,t[1]+y]},[0,0]);
const [a1,c1]=sum(inn),[a2,c2]=sum(soon),k=(t,v)=>`<div class="kpi-card"><div class="kpi-info"><h4>${t}</h4><h2>${v}</h2></div></div>`;
h=`<div class="dashboard-grid">${k('Guests staying now',a1+c1)}${k('Adults / Children',a1+' / '+c1)}${k('Rooms occupied',rooms.filter(r=>r.status==='Occupied').length)}${k('Arriving soon',a2+c2)}</div>`+table(['Guest','Room','Guests','Status'],inn.concat(soon).map(b=>[esc(b.guest),esc((b.room||'-')+(b.nos?' ('+b.nos.join(', ')+')':'')),esc(b.people||'-'),b.status]))}
if(p==='Request Service'){const rs=DB.get('bookings').filter(b=>same(b.guest)&&b.status==='Checked In').flatMap(b=>b.nos||[]),lab={Requested:'Sent to reception',Pending:'Assigned to staff',Done:'Done'},ms=DB.get('services').filter(x=>x.guest&&same(x.guest)).reverse();
h=(rs.length?`<div class="section-card nr"><h3>Request a service for your room</h3><select id="gr">${rs.map(r=>`<option>${esc(r)}</option>`).join('')}</select><select id="gt">${Object.keys(SVC).map(t=>`<option>${t}</option>`).join('')}</select><button class="act" onclick="guestSvc()">Request</button></div>`:'<div class="section-card">You can request a service after check-in. Login with the same name you used while booking.</div>')+table(['Room','Service','Status','Time'],ms.map(x=>[esc(x.room),x.type,lab[x.status]||x.status,x.time]))}
if(p==='My Stay')h=myStay();
if(p.includes('Bookings'))h=table(['Guest','Room','Dates','Status','Action'],mine(DB.get('bookings')).map(([b,i])=>[esc(b.guest),esc((b.room||'-')+(b.nos?' ('+b.nos.join(', ')+')':'')),b.dates,b.status,role==='Guest'||b.status==='Checked Out'?'-':b.status==='Checked In'?btn('Check-out',`change('bookings',${i},'Checked Out')`):btn('Check-in',`change('bookings',${i},'Checked In')`)]));
if(p==='Billing'||p==='My Bills')h=table(['Guest','Amount','Status'],mine(DB.get('bills')).map(([b,i])=>[esc(b.guest),'₹'+b.amount,b.status==='Paid'?'Paid':btn(role==='Guest'?'Pay (demo)':'Mark Paid',`change('bills',${i},'Paid')`)]));
if(p==='Customers'){const c={};DB.get('bookings').forEach(b=>{const k=String(b.guest).trim().toLowerCase()+'|'+(b.phone||''),x=c[k]||(c[k]={name:b.guest,phone:b.phone,email:b.email,stays:0});x.stays++;x.email=b.email||x.email});
h=table(['Name','Phone','Email','Stays'],Object.values(c).map(x=>[esc(x.name),esc(x.phone||'-'),esc(x.email||'-'),x.stays]))}
if(p==='Staff')h='<p><input id="sname" placeholder="Name"> <select id="srole">'+roleOptions()+'</select> <button class="act" onclick="addStaff()">Add Staff</button></p>'+table(['Name','Role','Shift','Status'],DB.get('staff').map(s=>[esc(s.name),s.role,s.shift,s.status]));
if(p==='Housekeeping')h=table(['Room','Task','Status'],DB.get('tasks').map((t,i)=>[esc(t.room),t.task,t.status==='Done'?'Done':btn('Mark Done',`change('tasks',${i},'Done')`)]));
if(p==='Dashboard'||p==='Rooms')h=summary()+h;
$('view').innerHTML=(msg?'<div class="section-card">'+msg+'</div>':'')+h;msg='';if(p==='Rooms')showRows()}
$('lrole').innerHTML+=roleOptions();
document.querySelectorAll('#loginPage .roles button').forEach(b=>b.addEventListener('click',()=>{$('lrole').hidden=b.dataset.role!=='Staff';$('tid').hidden=b.dataset.role!=='Guest';$('lerr').textContent=''}));
document.getElementById('loginForm').onsubmit=e=>{e.preventDefault();role=$('role').value;me=$('name').value.trim();$('lerr').textContent='';
if(role==='Guest'){const t=$('tid').value.trim().toLowerCase(),b=DB.get('bookings').find(x=>String(x.id).toLowerCase()===t);
if(!t){$('lerr').textContent='Please enter your Ticket ID. You get it when you book a room.';$('tid').focus();return}
if(!b||!same(b.guest)){$('lerr').textContent='Ticket ID and name do not match. Check your ticket.';return}}
if(role==='Staff'){if(!$('lrole').value){$('lrole').focus();return}job=$('lrole').value;duty(me,job,'On Duty')}$('site').style.display='none';$('app').style.display='flex';$('menu').innerHTML=menuOf().map(m=>`<li><a href="#" onclick="go('${m}');return false">${m}</a></li>`).join('');go(menuOf()[0])};

;
// hero: pehli line "Luxe Resort", doosri line "& Spa" page khulte hi type hoti hui aati hai (110 = har letter ke beech ke millisecond)
(function(){var e=document.querySelector('.hero .eyebrow');if(!e)return;
var a=e.querySelector('.l1'),b=e.querySelector('.l2');if(!a||!b)return;
var ta=a.textContent,tb=b.textContent;e.setAttribute('aria-label',ta+' '+tb);
if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
a.textContent='';b.textContent='';
function type(el,t,done){el.classList.add('typing');var i=0;(function k(){el.textContent=t.slice(0,i);if(i++<t.length)setTimeout(k,110);else{el.classList.remove('typing');done()}})()}
type(a,ta,function(){type(b,tb,function(){b.classList.add('typing');setTimeout(function(){b.classList.remove('typing')},2000)})});
})();
