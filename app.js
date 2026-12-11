{
const KEY='dompet-harian-v1';
const CI={food:'<path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v5a2 2 0 0 0 2 2M9 3v5a2 2 0 0 1-2 2"/><path d="M17 21V3c-2 0-3.5 2.5-3.5 6S15 13 17 13"/>',
car:'<path d="M5 16V11l2-5h10l2 5v5"/><path d="M3 16h18v3h-2.5M5.5 19H3"/><circle cx="7.5" cy="16.5" r="1.5"/><circle cx="16.5" cy="16.5" r="1.5"/><path d="M5 11h14"/>',
bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/>',
heart:'<path d="M20.5 8.5c0 5-8.5 11-8.5 11s-8.5-6-8.5-11A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8.5 2.5z"/><path d="M7 12h2.5l1.5-2 2 4 1.5-2H17"/>',
repeat:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
dots:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
swap:'<path d="M7 7h13l-3-3M17 17H4l3 3"/>',
brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
inc:'<circle cx="12" cy="12" r="9"/><path d="M12 7v9M8 12l4 4 4-4"/>',
tag:'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
coffee:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10M10 20v-5h4v5"/>',
gift:'<rect x="3" y="8" width="18" height="4"/><path d="M5 12v9h14v-9M12 8v13M12 8C10 4 7 4 7 6s3 2 5 2c2 0 5 0 5-2s-3-2-5 2"/>',
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M19 19v2H6"/>',
plane:'<path d="M10.5 13.5 3 11l1.5-1.5 8 1L17 6c1-1 3-1.5 3.5-1s0 2.5-1 3.5l-4.5 4.5 1 8L14.5 22 12 14.5z"/>',
phone:'<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>',
wifi:'<path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1"/>',
fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10"/><path d="M14 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3"/>',
baby:'<circle cx="12" cy="12" r="9"/><path d="M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0M12 3a3 3 0 0 0 2 3"/>',
paw:'<circle cx="7" cy="9" r="1.8"/><circle cx="17" cy="9" r="1.8"/><circle cx="10" cy="5.5" r="1.8"/><circle cx="14" cy="5.5" r="1.8"/><path d="M12 11c-3 0-6 4-6 6.5S8 21 12 19.5c4 1.5 6 .5 6-2S15 11 12 11z"/>',
gym:'<path d="M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12"/>',
shirt:'<path d="M8 3 3 6l2 4 2-1v12h10V9l2 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
school:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
coins:'<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.6-2.4-2.9-5.5-3"/>',
piggy:'<path d="M19 10c1 0 2 .5 2 2v2h-2l-1 3h-2v-2h-6v2H8l-1-3C4 13 4 9 7 8a8 8 0 0 1 9-.5L19 6z"/><circle cx="15" cy="11" r=".8"/>',
tools:'<path d="M14.5 5.5a4 4 0 0 0 5 5L12 18l-3 3-3-3 3-3 7.5-7.5"/><path d="M3 6l3-3 4 4-3 3z"/>',
music:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3M15 12h.01M18 13.5h.01"/>',
cart:'<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h12L22 7H6.2"/>',
pill:'<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M9 9l6 6"/>'};
const CI_KEYS=Object.keys(CI);
const cic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${CI[k]||CI.tag}</svg>`;
const ICON_GUESS=[[/makan|resto|warung|jajan|snack/i,'food'],[/kopi|cafe|coffee|ngopi/i,'coffee'],[/rumah|kos|kontrak|sewa|listrik|air\b/i,'home'],[/hadiah|kado|donasi|sedekah|zakat/i,'gift'],[/buku|kursus|sekolah|kuliah|pendidikan|spp/i,'school'],[/liburan|travel|tiket|hotel|pesawat/i,'plane'],[/pulsa|hp|telepon/i,'phone'],[/internet|wifi|data/i,'wifi'],[/bensin|bbm|parkir|tol/i,'fuel'],[/anak|bayi|popok/i,'baby'],[/hewan|kucing|anjing|pet/i,'paw'],[/gym|olahraga|fitness|sport/i,'gym'],[/baju|pakaian|fashion|sepatu/i,'shirt'],[/obat|apotek|vitamin/i,'pill'],[/game|top ?up/i,'game'],[/musik|spotify|konser/i,'music'],[/servis|bengkel|perbaikan/i,'tools'],[/tabung|invest|saham|emas/i,'piggy'],[/bonus|thr|komisi|dividen|bunga/i,'coins'],[/bulanan|groceries|sembako|pasar|supermarket/i,'cart']];
const guessIcon=n=>{for(const[r,k]of ICON_GUESS)if(r.test(n||''))return k;return'tag'};
const CATS={makan:['Makan','#f97316','food'],transport:['Transport','#3b82f6','car'],belanja:['Belanja','#ec4899','bag'],tagihan:['Tagihan','#8b5cf6','bolt'],hiburan:['Hiburan','#ef4444','film'],kesehatan:['Kesehatan','#10b981','heart'],langganan:['Langganan','#14b8a6','repeat'],lainnya:['Lainnya','#a1a1aa','dots'],transfer:['Transfer','#64748b','swap'],gaji:['Gaji','#0a8f4e','brief'],masuk:['Pemasukan lain','#22c55e','inc']};
const catIco=id=>cic((CATS[id]||CATS.lainnya)[2]);
const OUT=['makan','transport','belanja','tagihan','hiburan','kesehatan','langganan'],IN=['gaji','masuk'];
const BASE_OUT=[...OUT],BASE_IN=[...IN],BASE_CATS={...CATS};
const PAL=['#f97316','#ef4444','#ec4899','#d946ef','#8b5cf6','#6366f1','#3b82f6','#0ea5e9','#14b8a6','#10b981','#84cc16','#eab308','#a16207','#64748b'];
function syncCats(){for(const k of Object.keys(CATS))if(!BASE_CATS[k])delete CATS[k];const hid=new Set((S&&S.hcats)||[]);OUT.length=0;OUT.push(...BASE_OUT.filter(k=>!hid.has(k)));IN.length=0;IN.push(...BASE_IN.filter(k=>!hid.has(k)));
  for(const c of (S.cats||[])){CATS[c.id]=[c.name,c.color,c.icon||guessIcon(c.name)];if(c.type==='in')IN.push(c.id);else OUT.push(c.id)}}
const BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const pad=n=>String(n).padStart(2,'0');
const ds=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const mk=d=>d.getFullYear()+'-'+pad(d.getMonth()+1);
const PS=()=>{const v=Number(S&&S.pStart)||1;return v>=1&&v<=31?v:1};
const pStartOf=(y,m)=>{const n=new Date(y,m+1,0).getDate();return new Date(y,m,Math.min(PS(),n))};
const periodOf=d=>{let s=pStartOf(d.getFullYear(),d.getMonth());if(d<s)s=pStartOf(d.getFullYear(),d.getMonth()-1);const nx=pStartOf(s.getFullYear(),s.getMonth()+1);const e=new Date(nx.getFullYear(),nx.getMonth(),nx.getDate()-1);return{s,e,a:ds(s),b:ds(e)}};
const periodShift=(p,k)=>periodOf(pStartOf(p.s.getFullYear(),p.s.getMonth()+k));
const inP=(t,p)=>t.date>=p.a&&t.date<=p.b;
const pLabel=p=>{if(PS()===1)return BULAN[p.s.getMonth()].slice(0,3)+' '+p.s.getFullYear();const f=d=>d.getDate()+' '+BULAN[d.getMonth()].slice(0,3);return f(p.s)+(p.s.getFullYear()!==p.e.getFullYear()?' '+p.s.getFullYear():'')+' – '+f(p.e)+' '+p.e.getFullYear()};
const pLong=p=>PS()===1?BULAN[p.s.getMonth()]+' '+p.s.getFullYear():pLabel(p);
const rp=n=>S&&S.hide?'Rp\u00a0••••••':'Rp\u00a0'+Math.round(n).toLocaleString('id-ID');
const sh=n=>{if(S&&S.hide)return'••••';const en=S&&S.lang==='en',U=en?['B','M','K','.']:[' M',' jt',' rb',','],f=x=>x.toFixed(1).replace('.',U[3]);const a=Math.abs(n);return a>=1e9?f(n/1e9)+U[0].replace(' ','\u00a0'):a>=1e6?f(n/1e6)+U[1].replace(' ','\u00a0'):a>=1e3?Math.round(n/1e3)+U[2].replace(' ','\u00a0'):String(Math.round(n))};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const today=new Date();today.setHours(0,0,0,0); // mutated in place by rollDay()

const BANKS={bca:['BCA','#0a6cc4','#003a7d'],mandiri:['Mandiri','#0b3f7f','#021c43'],bri:['BRI','#0d63b8','#00336e'],bni:['BNI','#f26a2b','#0d6a7a'],bsi:['BSI','#14b0a5','#0a6b66'],btn:['BTN','#1f63c4','#0b2f6b'],cimb:['CIMB Niaga','#c41a1f','#6d0b0e'],permata:['PermataBank','#2e9b56','#0f5a2e'],danamon:['Danamon','#f58220','#c2410c'],maybank:['Maybank','#ffd24a','#f2a900',1],ocbc:['OCBC','#e3202b','#8f0f15'],panin:['Panin Bank','#1f5fbf','#0d2f6b'],uob:['UOB','#1b4ea3','#0a2658'],hsbc:['HSBC','#db0011','#7a000a'],mega:['Bank Mega','#7a7f87','#2c2f35'],dki:['Bank DKI','#e2353b','#8c1419'],bjb:['bank bjb','#1e5aa8','#0c2c5c'],jatim:['Bank Jatim','#d62b2b','#7d1010'],jago:['Bank Jago','#ffc23d','#f59e0b',1],seabank:['SeaBank','#ff7a1a','#e0480c'],blu:['blu by BCA Digital','#25c6f0','#0a74c4'],jenius:['Jenius','#2bb7e8','#0a6b9e'],superbank:['Superbank','#7c4dff','#3d1ca8'],allo:['Allo Bank','#ff4d6d','#9b1239'],neo:['Bank Neo Commerce','#ffd200','#f0a500',1],raya:['Bank Raya','#1aa0e6','#0b4f8f'],btpn:['SMBC Indonesia','#1f8a5b','#0b4a30']};
const bankKey=n=>{n=(n||'').trim().toLowerCase();return Object.keys(BANKS).find(k=>BANKS[k][0].toLowerCase()===n)};
const PRE={gopay:['GoPay','wgo'],ovo:['OVO','wovo'],dana:['DANA','wdana'],linkaja:['LinkAja','wlink'],shopeepay:['ShopeePay','wspay']};
const EWS=[{id:'e1',kind:'ewallet',bank:'GoPay',preset:'gopay',name:'Akun utama',last4:'8812',start:850000,theme:'wgo'},{id:'e2',kind:'ewallet',bank:'ShopeePay',preset:'shopeepay',name:'Belanja online',last4:'',start:320000,theme:'wspay'}];
const EWT=[[0,4,'out','transport','e1',36000,'Ojek ke kantor'],[0,6,'out','makan','e2',58000,'Pesan antar makanan'],[0,7,'in','masuk','e1',500000,'Isi saldo'],[0,8,'out','belanja','e2',129000,'Belanja online'],[-1,18,'out','transport','e1',42000,'Ojek online']];
const mkTx=T=>T.map(([mo,d,type,cat,card,amt,note])=>{const x=new Date(today.getFullYear(),today.getMonth()+mo,mo===0?Math.min(d,today.getDate()):d);return{id:uid(),date:ds(x),type,cat,card,amt,note}});
const SB=()=>({total:15000000,cats:{makan:3500000,belanja:3000000,transport:2500000,hiburan:1000000,langganan:500000}});
const SG=()=>{const y=today.getFullYear();return[{id:'g1',name:'Dana darurat',target:20000000,deadline:(y+1)+'-06-30',color:'#10b981'},{id:'g2',name:'Liburan Bali',target:8000000,deadline:(y+1)+'-03-31',color:'#0ea5e9'},{id:'g3',name:'HP baru',target:6000000,deadline:'',color:'#8b5cf6'}]};
const SGT=()=>{const m=(mo,d)=>ds(new Date(today.getFullYear(),today.getMonth()+mo,mo===0?Math.min(d,today.getDate()):d));return[{id:uid(),type:'sv',cat:'goal',goal:'g1',card:'c2',amt:5000000,date:m(-1,2),note:''},{id:uid(),type:'sv',cat:'goal',goal:'g1',card:'c2',amt:2000000,date:m(0,2),note:''},{id:uid(),type:'sv',cat:'goal',goal:'g2',card:'c2',amt:1500000,date:m(0,3),note:''},{id:uid(),type:'sv',cat:'goal',goal:'g3',card:'c1',amt:600000,date:m(-1,20),note:''}]};
function seed(){
  const cards=[
    {id:'c1',kind:'debit',bank:'Nusa',name:'Tabungan Harian',last4:'4821',start:18500000,theme:'t1',exp:'08/29'},
    {id:'c2',kind:'debit',bank:'Kirana',name:'Prioritas',last4:'0937',start:42000000,theme:'t2',exp:'03/30'},
    {id:'c3',kind:'credit',bank:'Arunika',name:'Platinum',last4:'7710',limit:30000000,due:25,theme:'t3',exp:'11/28'},
    {id:'c4',kind:'credit',bank:'Sagara',name:'Travel',last4:'2264',limit:15000000,due:12,theme:'t4',exp:'05/29'},...EWS.map(c=>({...c}))];
  const T=[[0,1,'in','gaji','c2',25000000,'Gaji bulanan'],[0,1,'out','tagihan','c1',1250000,'Listrik'],[0,2,'out','makan','c3',185000,'Makan malam'],[0,2,'out','transport','c1',48000,'Ojek online'],[0,3,'out','langganan','c3',186000,'Streaming film & musik'],[0,3,'out','belanja','c3',2350000,'Sepatu lari'],[0,4,'out','makan','c1',62000,'Kopi & roti'],[0,5,'out','hiburan','c4',450000,'Tiket konser'],[0,5,'out','transport','c4',1890000,'Tiket pesawat'],[0,6,'out','kesehatan','c1',320000,'Apotek'],[0,7,'out','makan','c2',740000,'Belanja dapur mingguan'],[0,8,'out','belanja','c3',899000,'Headphone'],[0,8,'out','transport','c1',250000,'Bensin'],[0,9,'out','makan','c1',95000,'Makan siang'],
    [-1,1,'in','gaji','c2',25000000,'Gaji bulanan'],[-1,2,'out','tagihan','c1',1180000,'Listrik'],[-1,4,'out','makan','c2',820000,'Belanja dapur'],[-1,6,'out','belanja','c3',1450000,'Jaket'],[-1,9,'out','hiburan','c3',300000,'Bioskop'],[-1,12,'out','transport','c1',260000,'Bensin'],[-1,14,'in','masuk','c1',1500000,'Jual barang bekas'],[-1,16,'out','makan','c3',540000,'Makan keluarga'],[-1,19,'out','kesehatan','c1',450000,'Dokter gigi'],[-1,22,'out','lainnya','c1',200000,'Donasi'],[-1,25,'out','langganan','c3',186000,'Streaming film & musik'],[-1,27,'out','makan','c2',690000,'Belanja dapur']];
  const tx=mkTx(T.concat(EWT));
  const bills=[{id:'b1',name:'Sewa apartemen',amt:3500000,day:1,card:'c2'},{id:'b2',name:'Internet rumah',amt:385000,day:10,card:'c1'},{id:'b3',name:'Asuransi kesehatan',amt:650000,day:15,card:'c1'},{id:'b4',name:'Cicilan motor',amt:1150000,day:20,card:'c2'},{id:'b5',name:'Pulsa & data',amt:150000,day:5,card:'c1'}].map(b=>({...b,paid:{}}));
  const s={cards,tx:tx.concat(SGT()),bills,sample:true,v:5,budget:SB(),goals:SG()};
  for(const id of ['b1','b5']){const b=bills.find(x=>x.id===id);payBill(s,b)}
  return s;
}
function payBill(s,b){const d=new Date(today.getFullYear(),today.getMonth(),Math.min(b.day,today.getDate()));const t={id:uid(),date:ds(d),type:'out',cat:'tagihan',card:b.card,amt:b.amt,note:b.name};s.tx.push(t);b.paid[mk(today)]=t.id}

let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!Array.isArray(S.tx))S=seed();
let saveErr=false;const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));if(saveErr){saveErr=false;setTimeout(()=>{try{render()}catch(e){}},0)}}catch(e){const f=!saveErr;saveErr=true;if(f)setTimeout(()=>{try{toast(T('⚠ Gagal menyimpan. Segera cadangkan data.','⚠ Could not save. Back up your data now.'));render()}catch(e){}},0)}};
if(!S.v){if(S.sample&&!S.cards.some(c=>c.kind==='ewallet')){S.cards.push(...EWS.map(c=>({...c})));S.tx.push(...mkTx(EWT))}const ex={c1:'08/29',c2:'03/30',c3:'11/28',c4:'05/29'};for(const c of S.cards)if(!c.exp&&ex[c.id])c.exp=ex[c.id];S.v=2;save()}
if(S.v<3){for(const c of S.cards){if(c.id==='e1'&&c.bank==='PayKu')Object.assign(c,{bank:'GoPay',preset:'gopay',theme:'wgo'});if(c.id==='e2'&&c.bank==='Saku')Object.assign(c,{bank:'ShopeePay',preset:'shopeepay',theme:'wspay',last4:''})}S.v=3;save()}
if(S.v<4){S.budget=S.budget||(S.sample?SB():{total:0,cats:{}});S.v=4;save()}
if(S.v<5){if(!S.goals){S.goals=S.sample?SG():[];if(S.sample)S.tx.push(...SGT())}S.v=5;save()}
if(!Array.isArray(S.cats))S.cats=[];
if(S.v<6){if(!S.inv)S.inv=S.sample?[{id:'i1',kind:'crypto',code:'BTC',name:'Bitcoin',qty:0.015,avg:1450000000,manual:0,where:'Indodax'},{id:'i2',kind:'idx',code:'BBCA',name:'Bank Central Asia',qty:5,avg:8900,manual:0,where:''},{id:'i3',kind:'gold',code:'',name:'Emas batangan',qty:10,avg:1350000,manual:0,where:''},{id:'i4',kind:'manual',code:'',name:'Reksa Dana Pasar Uang',qty:1,avg:5000000,manual:5180000,where:'Bibit'}]:[];S.px=S.px||{};S.v=6;save()}
if(S.v<7){if(!Array.isArray(S.bills))S.bills=[];if(!S.sample){const SN={b1:'Sewa apartemen',b2:'Internet rumah',b3:'Asuransi kesehatan',b4:'Cicilan motor',b5:'Pulsa & data'};S.bills=S.bills.filter(b=>SN[b.id]!==b.name)}S.v=7;save()}
if((S.v||0)<8){delete S.inq;delete S.inbox;delete S.inqLast;S.v=8;save()}
if(S.calSub){const cs=S.calSub;delete S.calSub;save();try{const base=String(S.pxUrl==null?(/^yudist32\.github\.io$/i.test(location.hostname)?'https://dompet-harga.yudis4636.workers.dev':''):S.pxUrl).trim().replace(/\/+$/,'');if(base)fetch(base+'/cal/'+cs.id,{method:'DELETE',headers:{'X-Key':cs.key}}).catch(()=>{})}catch(e){}}
const ui={v:'spend',m:null,kind:'debit',hi:null,open:null,deal:true};
try{if(location.hash==='#bills')ui.v='budget';else if(location.hash&&location.hash!=='#spend')history.replaceState(null,'',location.pathname+location.search+'#spend')}catch(e){}

const app=document.getElementById('app');
const card=id=>S.cards.find(c=>c.id===id);
const inMonth=(t,m)=>t.date.slice(0,7)===mk(m);
const cardName=id=>{const c=card(id);return c?c.bank+' '+c.name:'—'};

const eff=(t,id)=>t.type==='tf'?(t.to===id?t.amt:t.card===id?-t.amt:0):t.card===id?(t.type==='in'||t.type==='sw'?t.amt:-t.amt):0;
const goal=id=>(S.goals||[]).find(g=>g.id===id);
const saved=g=>S.tx.reduce((a,t)=>t.goal===g.id?a+(t.type==='sv'?t.amt:t.type==='sw'?-t.amt:0):a,0);
const touches=(t,id)=>t.card===id||t.to===id;
function bal(c){let b=c.start||0;for(const t of S.tx)b+=eff(t,c.id);return b}
function cardMonth(c,m){let inn=0,out=0,before=c.start||0;const k=mk(m);for(const t of S.tx){const v=eff(t,c.id);if(!v)continue;const tk=t.date.slice(0,7);if(tk<k)before+=v;else if(tk===k){if(v>0)inn+=v;else out-=v}}return{before,inn,out,used:Math.max(0,out-inn)}}

function txRows(list,ctx,tot){
  if(!list.length)return'<p class="empty">Belum ada transaksi.</p>';
  const g={};for(const t of [...list].sort((a,b)=>b.date.localeCompare(a.date)))(g[t.date]??=[]).push(t);
  return Object.entries(g).map(([d,ts])=>{const x=pd(d);const lab=d===ds(today)?'Hari ini':HARI[x.getDay()]+', '+x.getDate()+' '+BULAN[x.getMonth()].slice(0,3);
    let dt='';if(tot){const o=ts.filter(t=>t.type==='out').reduce((a,t)=>a+t.amt,0),i=ts.filter(t=>t.type==='in').reduce((a,t)=>a+t.amt,0);dt=`<span class="dtot num">${i?`<span class="in">+${rp(i)}</span>`:''}${o?`<span>−${rp(o)}</span>`:''}</span>`}
    return`<div class="day${tot?' dayt':''}"><span>${lab}</span>${dt}</div><div class="grp">`+ts.map(t=>{
      if(t.type==='sv'||t.type==='sw'){const g=goal(t.goal),col=g?.color||'#10b981',sv=t.type==='sv';const sg=ctx===t.card?(sv?'−':'+'):'';return`<button class="tx" data-tx="${esc(t.id)}"><span class="ic" style="background:${col}22;color:${col};font-size:16px">◎</span><span><div class="t">${sv?'Nabung':'Ambil dari'} ${esc(g?.name||'target')}</div><div class="s">${esc(t.note||'Target')} · ${esc(cardName(t.card))}</div></span><span class="a num ${sg==='+'?'in':''}" style="${sg?'':'color:var(--mut)'}">${sg}${rp(t.amt)}</span></button>`}
      if(t.type==='tf'){const sg=ctx===t.to?'+':ctx===t.card?'−':'';return`<button class="tx" data-tx="${esc(t.id)}"><span class="ic" style="background:#64748b22;color:#64748b;font-size:17px">⇄</span><span><div class="t">${esc(t.note||'Transfer')}</div><div class="s">${esc(cardName(t.card))} → ${esc(cardName(t.to))}</div></span><span class="a num ${sg==='+'?'in':''}" style="${sg?'':'color:var(--mut)'}">${sg}${rp(t.amt)}</span></button>`}
      const[c,col]=CATS[t.cat]||CATS.lainnya;return`<button class="tx" data-tx="${esc(t.id)}"><span class="ic" style="background:${col}22;color:${col}">${catIco(t.cat)}</span><span><div class="t">${esc(t.note||c)}</div><div class="s">${esc(c)} · ${esc(cardName(t.card))}</div></span><span class="a num ${t.type==='in'?'in':''}">${t.type==='in'?'+':'−'}${rp(t.amt)}</span></button>`}).join('')+'</div>'}).join('');
}
const MODES={auto:'Otomatis',light:'Terang',dark:'Gelap'};
const applyMode=()=>{setTimeout(syncTC,0);const r=document.documentElement,m=S.mode;if(m==='light'||m==='dark'){r.dataset.mode=m;r.style.setProperty('color-scheme',m,'important')}else{delete r.dataset.mode;r.style.removeProperty('color-scheme')}};
if(window.MutationObserver){const modeMO=new MutationObserver(()=>{const m=S.mode;if((m==='light'||m==='dark')&&(document.documentElement.dataset.mode!==m||document.documentElement.style.getPropertyValue('color-scheme')!==m))applyMode()});modeMO.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','data-mode','style','class']})}
const MODEB=()=>`<button class="rb" data-themebtn aria-label="Pengaturan" style="width:44px;height:44px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg></button>`;
const fmtD=s=>{const d=pd(s);return d.getDate()+' '+BULAN[d.getMonth()]+' '+d.getFullYear()};
function backupCode(){return JSON.stringify({app:'dompet-harian',v:S.v,at:ds(today),data:S})}
function backupSheet(){
  const code=backupCode();const kb=Math.max(1,Math.round(code.length/1024));
  const days=S.lastBackup?Math.round((today-pd(S.lastBackup))/864e5):null;
  sheet.innerHTML=`<div class="grab"></div><h3>Cadangkan &amp; pulihkan</h3>
  <div class="bk-info"><span>ⓘ</span><span>Data hanya tersimpan di browser ini. Simpan kode cadangan di tempat aman (Catatan, email, atau chat ke diri sendiri) supaya bisa dipulihkan di perangkat lain atau kalau browser dibersihkan.</span></div>
  <h2 style="margin-top:4px">Cadangkan</h2>
  <p class="note" style="margin:0 0 8px">${S.cards.length} kartu · ${S.tx.length} transaksi · ${(S.goals||[]).length} target · ${kb} KB${days!=null?' · terakhir '+(days===0?'hari ini':days+' hari lalu'):''}</p>
  <textarea class="bk-ta" id="bkOut" readonly aria-label="Kode cadangan">${esc(code)}</textarea>
  <div class="act" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin:8px 0 0"><button class="go" id="bkFileOut">Simpan sebagai file</button><button class="go" id="bkCopy" style="background:var(--sf);color:var(--ink)">Salin kode</button></div>
  <p class="note" style="margin:6px 0 0">Di iPhone pilih <b>Simpan ke File</b> lalu iCloud Drive, supaya aman walau HP hilang.</p>
  <h2>Pulihkan</h2>
  <p class="note" style="margin:0 0 8px">Tempel kode cadangan, atau pilih file .json/.txt yang berisi kode itu.</p>
  <textarea class="bk-ta" id="bkIn" placeholder="Tempel kode cadangan di sini" aria-label="Tempel kode cadangan"></textarea>
  <div class="err" id="bkE" style="margin:6px 0"></div>
  <div class="act" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin:0"><label class="go filebtn" style="background:var(--sf);color:var(--ink)">Pilih file<input type="file" id="bkFile" accept=".json,.txt,application/json,text/plain"></label><button class="go" id="bkRestore">Pulihkan</button></div>
  <div id="bkConfirm"></div>`;
  scrim.classList.add('open');
  const q=x=>sheet.querySelector(x);
  q('#bkCopy').addEventListener('click',async()=>{const ta=q('#bkOut');let ok=false;try{await navigator.clipboard.writeText(code);ok=true}catch(e){}
    if(!ok){try{ta.focus();ta.select();ok=document.execCommand('copy')}catch(e){}}
    if(ok){S.lastBackup=ds(today);delete S.bkSnooze;save();q('#bkCopy').textContent='Tersalin ✓';toast('Kode cadangan tersalin. Simpan di tempat aman.')}
    else{ta.focus();ta.select();toast('Salin manual: kode sudah dipilih, tekan Salin')}});
  q('#bkOut').addEventListener('copy',()=>{S.lastBackup=ds(today);save()});
  q('#bkFileOut').addEventListener('click',async()=>{const name='Dompet Harian cadangan '+ds(today)+'.json';const done=()=>{S.lastBackup=ds(today);delete S.bkSnooze;save();q('#bkFileOut').textContent='Tersimpan ✓'};
    let f=null;try{f=new File([code],name,{type:'application/json'})}catch(e){}
    if(f&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});done();toast('File cadangan tersimpan')}catch(e){if(e&&e.name!=='AbortError')toast('Gagal membagikan file. Pakai "Salin kode".')}return}
    try{const u=URL.createObjectURL(new Blob([code],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);done();toast('File cadangan diunduh')}catch(e){toast('Unduhan tidak diizinkan. Pakai "Salin kode".')}});
  q('#bkFile').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;if(f.size>5e6){q('#bkE').textContent='File terlalu besar.';return}const r=new FileReader();r.onload=()=>{q('#bkIn').value=String(r.result||'');q('#bkE').textContent='';ask()};r.onerror=()=>{q('#bkE').textContent='File tidak bisa dibaca.'};r.readAsText(f)});
  const parse=t=>{let o;try{o=JSON.parse(t.trim())}catch(e){return null}const d=o&&o.app==='dompet-harian'&&o.data?o.data:o;if(!d||!Array.isArray(d.cards)||!Array.isArray(d.tx))return null;return d};
  const ask=()=>{const d=parse(q('#bkIn').value);if(!d){q('#bkE').textContent='Kode cadangan tidak valid. Pastikan disalin lengkap.';q('#bkConfirm').innerHTML='';return}
    q('#bkE').textContent='';q('#bkConfirm').innerHTML=`<div class="warn bad" style="margin-top:12px"><span>⚠</span><span>Data sekarang akan diganti dengan cadangan ini: ${d.cards.length} kartu · ${d.tx.length} transaksi · ${(d.goals||[]).length} target.</span></div><div class="act" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin:0"><button class="go" id="bkNo" style="background:var(--sf);color:var(--ink)">Batal</button><button class="go del" id="bkYes">Ganti data</button></div>`;
    q('#bkNo').addEventListener('click',()=>{q('#bkConfirm').innerHTML=''});
    q('#bkYes').addEventListener('click',()=>{const old=JSON.stringify(S);const oq=JSON.parse(old).inq;S=d;delete S.calSub;delete S.inbox;delete S.inqLast;if(oq)S.inq=oq;else delete S.inq;if(!Array.isArray(S.bills))S.bills=[];if(!Array.isArray(S.cats))S.cats=[];if(!Array.isArray(S.goals))S.goals=[];if(!S.budget)S.budget={total:0,cats:{}};S.v=Math.max(S.v||0,5);
      ui.open=null;ui.hi=null;det.innerHTML='';save();applyMode();applyLang();close();render();toast('Data berhasil dipulihkan',()=>{S=JSON.parse(old);save();applyMode();applyLang();render()})})};
  q('#bkRestore').addEventListener('click',()=>{if(!q('#bkIn').value.trim()){q('#bkE').textContent='Tempel kode cadangan dulu.';q('#bkIn').focus();return}ask()});
}
const applyMotion=()=>{document.documentElement.dataset.motion='full'};
function resetSheet(){
  const n={k:S.cards.length,t:S.tx.length,g:(S.goals||[]).length};
  sheet.innerHTML=`<div class="grab"></div><div style="width:56px;height:56px;border-radius:18px;display:grid;place-items:center;background:color-mix(in srgb,var(--neg) 14%,transparent);color:var(--neg);margin-bottom:12px"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17.5v.01"/></svg></div>
  <h3>Reset semua data?</h3>
  <p style="margin:0 0 12px;color:var(--mut)">Tindakan ini akan menghapus <b style="color:var(--ink)">semua</b> data di aplikasi ini dan mengembalikan semua angka ke 0:</p>
  <div class="grp" style="margin-bottom:12px"><div class="kv" style="margin:10px 0"><span>Kartu &amp; e-wallet</span><span></span><span class="num">${n.k}</span><span>Transaksi</span><span></span><span class="num">${n.t}</span><span>Target tabungan</span><span></span><span class="num">${n.g}</span><span>Anggaran &amp; kategori buatan</span><span></span><span>dihapus</span></div></div>
  <div class="warn bad" style="margin-bottom:12px"><span>⚠</span><span>Data yang dihapus tidak bisa dikembalikan tanpa kode cadangan. Salin kode cadangan dulu kalau masih ingin menyimpannya.</span></div>
  <button class="go" id="rsBk" style="background:var(--sf);color:var(--ink)">Salin kode cadangan dulu</button>
  <label style="display:flex;gap:10px;align-items:center;margin:14px 0 12px;font-weight:600;font-size:15px;min-height:44px"><input type="checkbox" id="rsOk" style="width:22px;height:22px;accent-color:#dc2626">Saya mengerti semua data akan dihapus</label>
  <div class="act" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin:0"><button class="go" id="rsNo" style="background:var(--sf);color:var(--ink)">Batal</button><button class="go del" id="rsYes" disabled style="opacity:.45">Hapus semua</button></div>`;
  scrim.classList.add('open');const q=x=>sheet.querySelector(x);
  q('#rsOk').addEventListener('change',e=>{q('#rsYes').disabled=!e.target.checked;q('#rsYes').style.opacity=e.target.checked?'':'.45'});
  q('#rsNo').addEventListener('click',close);
  q('#rsBk').addEventListener('click',async()=>{const code=backupCode();let ok=false;try{await navigator.clipboard.writeText(code);ok=true}catch(e){}
    if(ok){S.lastBackup=ds(today);save();q('#rsBk').textContent='Tersalin ✓';toast('Kode cadangan tersalin. Simpan di tempat aman.')}else{close();setTimeout(backupSheet,250)}});
  q('#rsYes').addEventListener('click',()=>{if(!q('#rsOk').checked)return;const old=JSON.stringify(S);
    S={cards:[],tx:[],bills:[],goals:[],cats:[],learn:{},budget:{total:0,cats:{}},sample:false,v:8,mode:S.mode,lang:S.lang,hide:S.hide,lastBackup:S.lastBackup};
    ui.open=null;ui.hi=null;ui.kind='debit';det.innerHTML='';syncCats();save();close();ui.anim=true;render();
    toast('Semua data sudah dihapus',()=>{S=JSON.parse(old);syncCats();save();ui.anim=true;render()})});
}
function syncTC(){const m=S.mode==='light'||S.mode==='dark'?S.mode:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');const c=window.__spOn?__spC():m==='dark'?'#0b0a12':'#f3eff5';const t=document.getElementById('tcolor');if(t&&t.content!==c)t.content=c}
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',syncTC)}catch(e){}
function addBack(fn){const g=sheet.querySelector('.grab');if(!g||sheet.querySelector('.sbk'))return;const b=document.createElement('button');b.type='button';b.className='sbk';b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>'+T('Pengaturan','Settings');
  b.addEventListener('click',e=>{e.stopPropagation();sheet.onclick=null;const h=sheet.offsetHeight;fn();sheet.animate([{opacity:.4,transform:'translateX(-14px)'},{opacity:1,transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.8,.2,1)'})});g.after(b)}
function modeSheet(){const pv=(bg,fg,c2)=>`<span class="pv" style="background:${bg}"><i style="background:${fg};width:60%"></i><i style="background:${c2}"></i><i style="background:${c2};width:80%"></i></span>`;
  const draw=()=>{const m=S.mode||'auto';sheet.innerHTML=`<div class="grab"></div><h3>Pengaturan</h3><h2 style="margin-top:4px">Tampilan</h2><div class="mopt">
  <button data-md="auto" aria-pressed="${m==='auto'}"><span class="pv" style="background:linear-gradient(135deg,#fff 50%,#0c0c0e 50%)"><i style="background:#888;width:60%"></i><i style="background:#999"></i><i style="background:#999;width:80%"></i></span>Otomatis</button>
  <button data-md="light" aria-pressed="${m==='light'}">${pv('#ffffff','#111114','#e6e6ea')}Terang</button>
  <button data-md="dark" aria-pressed="${m==='dark'}">${pv('#0c0c0e','#f4f4f6','#2a2a2e')}Gelap</button></div>
  <p class="note">Otomatis mengikuti pengaturan terang/gelap di perangkat Anda.</p>
  <h2>Bahasa</h2><div class="seg"><button data-lang="id" aria-pressed="${(S.lang||'id')==='id'}"><span data-notr>Indonesia</span></button><button data-lang="en" aria-pressed="${S.lang==='en'}"><span data-notr>English</span></button></div>
  <h2>${T('Otomatis','Automation')}</h2><button class="rowbtn" data-inq><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg><span>${T('Notifikasi bank','Bank notifications')}<small>${S.inq?T('Aktif · iOS 27','On · iOS 27'):T('Catat dari notifikasi app bank (iOS 27)','Log from bank app notifications (iOS 27)')}</small></span></button>
  <h2>Data</h2><button class="rowbtn" data-backup><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"/><path d="M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg><span>Cadangkan &amp; pulihkan data<small>${S.lastBackup?'Cadangan terakhir: '+fmtD(S.lastBackup):'Belum pernah dicadangkan'}</small></span></button>
  <button class="rowbtn" data-export style="margin-top:8px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M8.5 12.5l3 4M11.5 12.5l-3 4M14 16.5h2"/></svg><span>${T('Ekspor data','Export data')}<small>${T('Excel yang rapi atau CSV','Formatted Excel or CSV')}</small></span></button>
  <button class="rowbtn" data-reset style="margin-top:8px;color:var(--neg)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg><span>Reset semua data<small>Hapus semua kartu, transaksi, target, dan anggaran</small></span></button>`};
  draw();scrim.classList.add('open');
  const sub=f=>{sheet.onclick=null;f();addBack(modeSheet)};sheet.onclick=e=>{if(e.target.closest('[data-pxset2]')){sub(pxSheet);return}if(e.target.closest('[data-export]')){sub(exportSheet);return}if(e.target.closest('[data-reset]')){sub(resetSheet);return}if(e.target.closest('[data-backup]')){sub(backupSheet);return}if(e.target.closest('[data-inq]')){sub(inqSheet);return}const lb=e.target.closest('[data-lang]');if(lb){setLang(lb.dataset.lang);draw();return}const b=e.target.closest('[data-md]');if(!b)return;S.mode=b.dataset.md==='auto'?'':b.dataset.md;save();applyMode();render();draw()}}
const EYE=()=>`<button class="rb" data-eye aria-pressed="${!!S.hide}" aria-label="${S.hide?'Tampilkan saldo':'Sembunyikan saldo'}" style="width:44px;height:44px">${S.hide?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-2.6 3.2M6.6 7.6C4.3 9.2 3 12 3 12s4 6 9 6a8.6 8.6 0 0 0 4-1M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 12s4-6 9-6 9 6 9 6-4 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="3"/></svg>'}</button>`;

/* ---------- budget ---------- */
function monthOut(m){const p=periodOf(m);return S.tx.filter(t=>t.type==='out'&&inP(t,p))}
function budgetWarn(){const B=S.budget||{total:0,cats:{}};const out=monthOut(today);const by={};let tot=0;for(const t of out){by[t.cat]=(by[t.cat]||0)+t.amt;tot+=t.amt}
  const w=[];if(B.total&&tot>=B.total*.8)w.push(['Total anggaran',tot/B.total]);for(const[c,l]of Object.entries(B.cats||{}))if(l&&CATS[c]&&(by[c]||0)>=l*.8)w.push([CATS[c][0],(by[c]||0)/l]);return w.sort((a,b)=>b[1]-a[1])}
function warnHTML(){const w=budgetWarn();if(!w.length)return'';const over=w.filter(x=>x[1]>=1),near=w.filter(x=>x[1]<1);
  return(over.length?`<div class="warn bad" role="status"><span>⚠</span><span><b>Lewat anggaran:</b> ${over.map(x=>esc(x[0])+' '+Math.round(x[1]*100)+'%').join(', ')}</span></div>`:'')+(near.length?`<div class="warn" role="status"><span>⚠</span><span><b>Hampir habis:</b> ${near.map(x=>esc(x[0])+' '+Math.round(x[1]*100)+'%').join(', ')}</span></div>`:'')}
function vBudget(){
  const B=S.budget||{total:0,cats:{}};const out=monthOut(today);const spent=out.reduce((a,t)=>a+t.amt,0);
  const CP=periodOf(today),dim=Math.round((CP.e-CP.s)/864e5)+1,d=Math.round((today-CP.s)/864e5)+1,daysLeft=dim-d+1;
  const top=`<div class="top"><h1>Anggaran</h1><div style="display:flex;gap:8px"><span class="tb">${MODEB()}${EYE()}</span><button class="rb" id="setB" aria-label="Atur anggaran" style="width:44px;height:44px">${IC.ed}</button></div></div>`;
  if(!B.total)return top+billAlertHTML()+`<div class="box" style="text-align:center;padding:28px 18px"><div style="font-weight:800;font-size:20px">Belum ada anggaran</div><p class="note" style="margin:6px 0 14px">Tentukan batas belanja bulanan, lalu pantau sisanya tiap hari.</p><button class="go" id="setB2">Atur anggaran</button></div>`+(S.tx.length?recapCard():'')+billsHTML();
  const left=B.total-spent,perDay=Math.max(0,left)/daysLeft,pace=B.total*d/dim,avg=spent/d;
  const st=left<0?['Lewat anggaran','#f87171']:spent>pace*1.1?['Lebih cepat dari rencana','#fbbf24']:['Sesuai rencana','#4ade80'];
  const by={};for(const t of out)by[t.cat]=(by[t.cat]||0)+t.amt;
  const lim=Object.entries(B.cats||{}).filter(([c,l])=>l>0&&CATS[c]).sort((a,b)=>(by[b[0]]||0)/b[1]-(by[a[0]]||0)/a[1]);
  const other=Object.entries(by).filter(([c])=>!(B.cats||{})[c]).reduce((a,[,v])=>a+v,0);
  return top+billAlertHTML()+warnHTML()+`<section class="hero"><small>Sisa anggaran · ${daysLeft} hari lagi${PS()>1?' · '+esc(pLabel(CP)):''}</small><div class="big num">${left<0?'−':''}${rp(Math.abs(left))}</div><div class="sub"><span class="num">${sh(spent)}</span> terpakai dari <span class="num">${sh(B.total)}</span></div>
  <div class="pbar" style="--c:${st[1]}"><i style="width:${Math.min(100,spent/B.total*100).toFixed(1)}%"></i><u style="left:${(d/dim*100).toFixed(1)}%"></u></div>
  <div class="lg"><span>${Math.round(spent/B.total*100)}% terpakai</span><span>Garis putih = hari ini (${Math.round(d/dim*100)}% ${PS()>1?T('periode berjalan','of period elapsed'):'bulan berjalan'})</span></div><span class="stt" style="color:${st[1]}">${st[0]}</span></section>
  <div class="sum"><div class="box"><small>Jatah aman per hari</small><b class="num">${rp(perDay)}</b></div><div class="box"><small>Rata-rata per hari</small><b class="num" style="color:${avg>B.total/dim?'var(--neg)':'inherit'}">${rp(avg)}</b></div></div>
  ${recapCard()}${billsHTML()}<h2>Pengeluaran vs rencana</h2><div class="trend" id="trend" role="img" aria-label="Grafik pengeluaran kumulatif dibanding rencana anggaran"></div>
  <p class="note"><span style="color:var(--ink);font-weight:800">━</span> pengeluaran kumulatif &nbsp;&nbsp; <span style="font-weight:800">┄</span> rencana merata</p>
  <h2>Anggaran per kategori</h2>${lim.length?lim.map(([c,l])=>{const v=by[c]||0,p=v/l,col=p>=1?'var(--neg)':p>=.8?'#f59e0b':CATS[c][1];return`<div class="bc"><div class="h"><b>${esc(CATS[c][0])}</b><span class="num">${rp(v)} / ${sh(l)}</span></div><div class="bar"><i style="width:${Math.min(100,p*100).toFixed(1)}%;background:${col}"></i></div><div class="s" style="${p>=.8?'color:'+col+';font-weight:700':''}">${p>=1?'Lewat '+rp(v-l):'Sisa '+rp(l-v)} · ${Math.round(p*100)}%</div></div>`}).join(''):'<p class="note">Belum ada batas per kategori.</p>'}
  ${other?`<p class="note" style="margin-top:10px">Kategori tanpa batas: <span class="num">${rp(other)}</span> ${PS()>1?T('periode ini','this period'):'bulan ini'}.</p>`:''}
  <button class="ghost" id="setB3">Atur anggaran</button>`;
}
let trendRO;
function drawTrend(){const el=document.getElementById('trend');if(!el)return;const B=S.budget.total;const CP=periodOf(today),dim=Math.round((CP.e-CP.s)/864e5)+1,d=Math.round((today-CP.s)/864e5)+1;
  const daily=Array(dim+1).fill(0);for(const t of monthOut(today)){const i=Math.round((pd(t.date)-CP.s)/864e5)+1;if(i>=1&&i<=dim)daily[i]+=t.amt}const cum=[0];for(let i=1;i<=d;i++)cum[i]=cum[i-1]+daily[i];
  let lw=0,lh=0;const draw=()=>{const W=el.clientWidth,H=el.clientHeight;if(!W||(W===lw&&H===lh))return;lw=W;lh=H;const L=46,R=12,T=14,Bm=24;const mx=Math.max(B,cum[d])*1.05;const X=i=>L+(W-L-R)*i/dim,Y=v=>T+(H-T-Bm)*(1-v/mx);
    const line=cum.map((v,i)=>`${i?'L':'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('');
    const col=cum[d]>B?'var(--neg)':cum[d]>B*d/dim*1.1?'#f59e0b':'var(--ink)';
    el.innerHTML=`<svg aria-hidden="true"><line x1="${L}" x2="${W-R}" y1="${Y(B)}" y2="${Y(B)}" stroke="var(--ln)"/><text x="${L-6}" y="${Y(B)+4}" text-anchor="end">${sh(B)}</text><text x="${L-6}" y="${Y(0)+4}" text-anchor="end">0</text>
    <line x1="${X(0)}" y1="${Y(0)}" x2="${X(dim)}" y2="${Y(B)}" stroke="var(--mut)" stroke-dasharray="4 5" stroke-width="1.5"/>
    <path d="${line}L${X(d)} ${Y(0)}L${X(0)} ${Y(0)}Z" fill="${col}" opacity=".08"/><path d="${line}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${X(d)}" cy="${Y(cum[d])}" r="5" fill="${col}" stroke="var(--bg)" stroke-width="2"/>
    <text x="${X(0)}" y="${H-4}">${CP.s.getDate()}${PS()>1?" "+BULAN[CP.s.getMonth()].slice(0,3):""}</text><text x="${X(d)}" y="${H-4}" text-anchor="middle">Hari ini</text><text x="${X(dim)}" y="${H-4}" text-anchor="end">${CP.e.getDate()}${PS()>1?" "+BULAN[CP.e.getMonth()].slice(0,3):""}</text></svg>`};
  draw();if(trendRO)trendRO.disconnect();if(window.ResizeObserver){trendRO=new ResizeObserver(draw);trendRO.observe(el)}}
function budgetSheet(){const B=S.budget||{total:0,cats:{}};const f=v=>v?Number(v).toLocaleString('id-ID'):'';
  sheet.innerHTML=`<div class="grab"></div><h3>Atur anggaran bulanan</h3><form id="fbg" novalidate><div class="f"><label for="bgT">Total anggaran per bulan (Rp)</label><input id="bgT" inputmode="numeric" value="${f(B.total)}" placeholder="mis. 10.000.000"></div>
  <div class="f" style="margin-top:6px"><label>Batas per kategori (opsional)</label></div><div class="bgrid">${OUT.map(c=>`<label for="bg_${c}"><span class="ci" style="color:${CATS[c][1]}">${catIco(c)}</span>${CATS[c][0]}</label><input id="bg_${c}" data-bc="${c}" inputmode="numeric" placeholder="—" value="${f((B.cats||{})[c])}">`).join('')}</div>
  <div class="err" id="bgE" style="margin-top:10px"></div><button class="go">Simpan anggaran</button></form>`;scrim.classList.add('open');
  sheet.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{const d=i.value.replace(/\D/g,'').slice(0,13);i.value=d?Number(d).toLocaleString('id-ID'):''}));
  sheet.querySelector('#fbg').addEventListener('submit',e=>{e.preventDefault();const n=v=>Number(String(v).replace(/\D/g,''));const total=n(sheet.querySelector('#bgT').value);const cats={};
    sheet.querySelectorAll('[data-bc]').forEach(i=>{const v=n(i.value);if(v)cats[i.dataset.bc]=v});const sum=Object.values(cats).reduce((a,b)=>a+b,0);
    if(!total&&sum){sheet.querySelector('#bgE').textContent='Isi total anggaran dulu.';return}
    S.budget={total,cats};save();close();render();toast(sum>total&&total?'Tersimpan. Batas kategori melebihi total anggaran':'Anggaran tersimpan')});
}

function arc(cx,cy,r,a0,a1){const p=a=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];const[x0,y0]=p(a0),[x1,y1]=p(a1);return`M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1-a0>Math.PI?1:0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`}

/* ---------- recurring bills ---------- */
const dueIn=(b,y,m)=>new Date(y,m,Math.min(b.day,new Date(y,m+1,0).getDate()));
const dayDiff=(a,b)=>Math.round((new Date(a.getFullYear(),a.getMonth(),a.getDate())-new Date(b.getFullYear(),b.getMonth(),b.getDate()))/864e5);
function billState(b){const cur=dueIn(b,today.getFullYear(),today.getMonth());const k=mk(cur);const paid=!!(b.paid&&b.paid[k]&&S.tx.some(t=>t.id===b.paid[k]));
  const next=paid?dueIn(b,today.getFullYear(),today.getMonth()+1):cur;return{cur,k,paid,next,diff:dayDiff(next,today)}}
const billTxt=st=>st.paid?T('Lunas','Paid'):st.diff<0?T('Lewat '+(-st.diff)+' hari','Overdue '+(-st.diff)+'d'):st.diff===0?T('Hari ini','Today'):st.diff===1?T('Besok','Tomorrow'):T(st.diff+' hari lagi','in '+st.diff+' days');
const billCol=st=>st.paid?'var(--pos)':st.diff<0?'var(--neg)':st.diff<=1?'#f59e0b':'var(--mut)';
const billCard=b=>{const c=card(b.card);return c&&c.kind!=='credit'?c.id:(c?c.id:(S.cards.find(x=>x.kind!=='credit')||S.cards[0])?.id)};
function payBillNow(id){const b=S.bills.find(x=>x.id===id);if(!b)return;const st=billState(b);if(st.paid)return;if(!S.cards.length){toast(T('Tambah kartu atau e-wallet dulu.','Add a card or e-wallet first.'));return}
  const L=S.cards.slice().sort((x,y)=>(x.kind==='credit')-(y.kind==='credit'));let sel=billCard(b);
  sheet.innerHTML=`<div class="grab"></div><h3>${T('Bayar','Pay')} ${esc(b.name)}</h3><p class="note" style="margin:-4px 0 12px"><span class="num" style="font-weight:800;color:var(--ink)">${rp(b.amt)}</span> · ${T('Pilih sumber dana','Choose where to pay from')}</p>
  <div class="pk" role="radiogroup">${L.map(c=>{const a=avail(c),lo=a<b.amt;return`<button type="button" class="pkr" role="radio" data-pk="${esc(c.id)}" aria-checked="${c.id===sel}"><span class="pkd"></span><span class="n">${esc(c.bank+' '+c.name)}<small>${c.kind==='credit'?T('Kartu kredit · sisa limit ','Credit card · available ')+'':c.kind==='ewallet'?'E-wallet · '+T('saldo ','balance '):T('Saldo ','Balance ')}<span class="num"${lo?' style="color:var(--neg)"':''}>${rp(a)}</span>${lo?' · '+T('kurang','not enough'):''}</small></span></button>`}).join('')}</div>
  <button class="go" id="pkGo" style="margin-top:14px">${T('Bayar','Pay')} ${rp(b.amt)}</button>`;
  scrim.classList.add('open');
  const mark=()=>sheet.querySelectorAll('[data-pk]').forEach(x=>x.setAttribute('aria-checked',String(x.dataset.pk===sel)));
  sheet.querySelectorAll('[data-pk]').forEach(x=>x.addEventListener('click',()=>{sel=x.dataset.pk;mark()}));
  sheet.querySelector('#pkGo').addEventListener('click',()=>{close();doPayBill(b,st,sel)})}
function doPayBill(b,st,cid){const prev=b.card;b.card=cid;
  const t={id:uid(),date:ds(today),type:'out',cat:'tagihan',card:cid,amt:b.amt,note:b.name,bill:b.id};S.tx.push(t);b.paid=b.paid||{};b.paid[st.k]=t.id;save();render();
  toast(T('Tagihan '+b.name+' dibayar','Paid '+b.name),()=>{S.tx=S.tx.filter(x=>x.id!==t.id);if(b.paid[st.k]===t.id)delete b.paid[st.k];b.card=prev;save();render()})}
function saveErrHTML(){return saveErr?`<div class="warn bad" role="alert" style="align-items:center"><span>⚠</span><span style="flex:1;min-width:0"><b>${T('Gagal menyimpan','Could not save')}</b> · ${T('perubahan terakhir bisa hilang saat app ditutup','recent changes may be lost when the app closes')}</span><button class="bpay" data-bkopen>${T('Cadangkan','Back up')}</button></div>`:''}
function ccDue(c){let d=new Date(today.getFullYear(),today.getMonth(),c.due);if(d<today)d=new Date(today.getFullYear(),today.getMonth()+1,c.due);return{d,dd:Math.round((d-today)/864e5),owe:Math.max(0,-bal(c))}}
function ccAlertHTML(){return S.cards.filter(c=>c.kind==='credit'&&c.due).map(c=>[c,ccDue(c)]).filter(([,x])=>x.owe>0&&x.dd<=3).sort((a,b)=>a[1].dd-b[1].dd).map(([c,x])=>`<div class="warn${x.dd===0?' bad':''}" role="status" style="align-items:center"><span>💳</span><span style="flex:1;min-width:0"><b>${x.dd===0?T('Jatuh tempo hari ini','Due today'):x.dd===1?T('Jatuh tempo besok','Due tomorrow'):T('Jatuh tempo '+x.dd+' hari lagi','Due in '+x.dd+' days')}:</b> ${esc(c.bank+' '+c.name)} <span class="num">${rp(x.owe)}</span></span><button class="bpay" data-ccpay="${esc(c.id)}">${T('Bayar','Pay')}</button></div>`).join('')}
function bkAlertHTML(){if(S.sample||S.tx.length<5)return'';const d=x=>Math.round((today-pd(x))/864e5);
  if(S.bkSnooze&&d(S.bkSnooze)<7)return'';const ago=S.lastBackup?d(S.lastBackup):null;if(ago!=null&&ago<30)return'';
  return`<div class="warn" role="status" style="align-items:center"><span>💾</span><span style="flex:1;min-width:0"><b>${T('Cadangkan data','Back up your data')}</b> · ${ago==null?T('belum pernah','never done'):T(ago+' hari lalu',ago+' days ago')}</span><button class="bpay sm" data-bknow style="background:transparent;color:inherit;opacity:.7">${T('Nanti','Later')}</button><button class="bpay" data-bkopen>${T('Cadangkan','Back up')}</button></div>`}
function billAlertHTML(){const L=(S.bills||[]).map(b=>[b,billState(b)]).filter(([,st])=>!st.paid&&st.diff<=1).sort((a,b)=>a[1].diff-b[1].diff);if(!L.length)return'';
  return L.map(([b,st])=>`<div class="warn${st.diff<0?' bad':''}" role="status" style="align-items:center"><span>🔔</span><span style="flex:1;min-width:0"><b>${esc(billTxt(st))}:</b> ${esc(b.name)} <span class="num">${rp(b.amt)}</span></span><button class="bpay" data-paybill="${esc(b.id)}">${T('Bayar','Pay')}</button></div>`).join('')}
function billsHTML(){const L=(S.bills||[]).map(b=>[b,billState(b)]).sort((a,b)=>(a[1].paid-b[1].paid)||(a[1].diff-b[1].diff));
  const unpaid=L.filter(x=>!x[1].paid).reduce((a,[b])=>a+b.amt,0);
  return`<div class="h2r"><h2>${T('Tagihan rutin','Recurring bills')}</h2>${L.length?`<span class="note" style="margin:0">${T('Belum dibayar','Unpaid')} <span class="num">${sh(unpaid)}</span></span>`:''}</div>
  ${L.length?`<div class="grp">${L.map(([b,st])=>`<div class="bl"><button class="blm" data-bill="${esc(b.id)}"><span class="ic" style="background:${CATS.tagihan[1]}22;color:${CATS.tagihan[1]}">${b.day}</span><span class="n">${esc(b.name)}<small><span style="color:${billCol(st)};font-weight:700">${esc(billTxt(st))}</span> · ${esc(cardName(billCard(b)))}</small></span></button><div class="bv"><button class="ba num" data-bill="${esc(b.id)}" tabindex="-1">${rp(b.amt)}</button>${!st.paid&&st.diff<=7?`<button class="bpay sm" data-paybill="${esc(b.id)}">${T('Bayar','Pay')}</button>`:''}</div></div>`).join('')}</div>
  <button class="go" id="addBill" style="margin-top:10px;background:var(--sf);color:var(--ink)">+ ${T('Tagihan rutin','Recurring bill')}</button>`
  :`<div class="box" style="padding:16px 18px"><p class="note" style="margin:0 0 10px">${T('Catat tagihan bulanan seperti listrik, internet, atau cicilan. Pengingat muncul di aplikasi sehari sebelumnya.','Track monthly bills like power, internet or loans. A reminder shows in the app the day before.')}</p><button class="go" id="addBill">+ ${T('Tambah tagihan rutin','Add recurring bill')}</button></div>`}`}
function billSheet(id,pre){const ed=id?S.bills.find(x=>x.id===id):null;const src=S.cards.filter(c=>c.kind!=='credit');const f=v=>v?Number(v).toLocaleString('id-ID'):'';
  const v0=ed||pre||{};const st=ed?billState(ed):null;
  sheet.innerHTML=`<div class="grab"></div><h3>${ed?T('Tagihan rutin','Recurring bill'):T('Tagihan rutin baru','New recurring bill')}</h3>
  ${st?`<div class="grp" style="margin:0 0 12px"><div class="kv" style="margin:10px 0"><span>${T('Status bulan ini','This month')}</span><span></span><span style="color:${billCol(st)};font-weight:800">${esc(billTxt(st))}</span><span>${T('Jatuh tempo berikutnya','Next due')}</span><span></span><span>${st.next.getDate()} ${BULAN[st.next.getMonth()]} ${st.next.getFullYear()}</span></div></div>`:''}
  <form id="fbl" novalidate><div class="f"><label for="blN">${T('Nama tagihan','Bill name')}</label><input id="blN" maxlength="40" value="${esc(v0.name||'')}" placeholder="${T('mis. Listrik, Internet, Cicilan','e.g. Power, Internet, Loan')}"></div>
  <div class="row2"><div class="f"><label for="blA">${T('Nominal (Rp)','Amount (Rp)')}</label><input id="blA" inputmode="numeric" value="${f(v0.amt)}" placeholder="0"></div><div class="f"><label for="blD">${T('Jatuh tempo tiap tanggal','Due every month on')}</label><select id="blD">${Array.from({length:31},(_,i)=>`<option value="${i+1}" ${(v0.day||today.getDate())===i+1?'selected':''}>${i+1}</option>`).join('')}</select></div></div>
  <div class="f"><label for="blC">${T('Dibayar dari','Paid from')}</label><select id="blC">${opts(src.length?src:S.cards,v0.card||src[0]?.id)}</select></div>
  <p class="note" style="margin:-2px 0 12px">${T('Tanggal 29–31 otomatis jadi hari terakhir di bulan yang lebih pendek.','Days 29–31 fall on the last day in shorter months.')}</p>
  <div class="err" id="blE"></div><button class="go">${ed?T('Simpan perubahan','Save changes'):T('Simpan','Save')}</button></form>
  ${ed?`${st.paid?'':`<button class="go" id="blPay" style="margin-top:10px;background:var(--sf);color:var(--ink)">${T('Bayar sekarang','Pay now')}</button>`}<button class="go del" id="blDel" style="margin-top:10px">${T('Hapus tagihan rutin','Delete recurring bill')}</button>`:''}`;
  scrim.classList.add('open');const q=x=>sheet.querySelector(x);
  q('#blA').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,13);e.target.value=d?Number(d).toLocaleString('id-ID'):''});
  q('#fbl').addEventListener('submit',e=>{e.preventDefault();const name=q('#blN').value.trim(),amt=Number(q('#blA').value.replace(/\D/g,'')),day=+q('#blD').value,cd=q('#blC').value;
    if(!name){q('#blE').textContent=T('Isi nama tagihan dulu.','Enter a bill name.');q('#blN').focus();return}
    if(!amt){q('#blE').textContent=T('Isi nominalnya dulu.','Enter the amount.');q('#blA').focus();return}
    let b=ed;if(b)Object.assign(b,{name,amt,day,card:cd});else{b={id:'b'+uid(),name,amt,day,card:cd,paid:{}};S.bills.push(b)}
    save();close();render();toast(ed?T('Tagihan diperbarui','Bill updated'):T('Tagihan rutin ditambahkan','Recurring bill added'))});
  q('#blPay')?.addEventListener('click',()=>{close();payBillNow(ed.id)});
  q('#blDel')?.addEventListener('click',()=>{const i=S.bills.indexOf(ed);S.bills.splice(i,1);save();close();render();toast(T('Tagihan rutin dihapus','Recurring bill deleted'),()=>{S.bills.splice(i,0,ed);save();render()})})}
function pStartSheet(){let v=PS();
  const draw=()=>{const save0=S.pStart;S.pStart=v;const pv=periodOf(today);S.pStart=save0;
    sheet.innerHTML=`<div class="grab"></div><h3>${T('Tanggal mulai periode','Period start day')}</h3>
    <p class="note" style="margin:0 0 8px">${T('Pilih tanggal gajian atau tanggal awal hitungan. Pengeluaran, Anggaran, Rekap, dan Ekspor akan dihitung dari tanggal ini sampai sehari sebelum tanggal yang sama bulan berikutnya.','Pick your payday or the day your month starts. Spending, Budget, Recap and Export will count from this day to the day before it next month.')}</p>
    <div class="dgrid" id="pdg">${Array.from({length:31},(_,i)=>`<button type="button" data-pd="${i+1}" aria-pressed="${v===i+1}">${i+1}</button>`).join('')}</div>
    <div class="grp" style="margin:0 0 14px"><div class="kv" style="margin:10px 0"><span>${T('Periode sekarang','Current period')}</span><span></span><span>${(()=>{const o=S.pStart;S.pStart=v;const l=pLabel(pv);S.pStart=o;return esc(l)})()}</span></div></div>
    ${v>28?`<p class="note" style="margin:-6px 0 12px">${T('Di bulan yang tidak punya tanggal '+v+', periode dimulai di hari terakhir bulan itu.','In months without day '+v+', the period starts on the last day of that month.')}</p>`:''}
    <button class="go" id="pdOk">${T('Simpan','Save')}</button>`;
    sheet.querySelector('#pdg').onclick=e=>{const b=e.target.closest('[data-pd]');if(b){v=+b.dataset.pd;draw()}};
    sheet.querySelector('#pdOk').onclick=()=>{S.pStart=v;save();ui.m=periodOf(today).s;ui.hi=null;close();render();toast(v===1?T('Periode kembali per bulan kalender','Back to calendar months'):T('Periode mulai tanggal '+v,'Period starts on day '+v))}};
  draw();scrim.classList.add('open')}
const kfmt=v=>v>=1e9?(v/1e9).toFixed(1).replace(/\.0$/,'')+(S.lang==='en'?'B':'M'):v>=1e6?(v/1e6).toFixed(v>=1e7?0:1).replace(/\.0$/,'')+(S.lang==='en'?'M':'jt'):v>=1e3?Math.round(v/1e3)+(S.lang==='en'?'K':'rb'):String(Math.round(v));
function calHTML(P,ms){const days=Math.round((P.e-P.s)/864e5)+1;const by={};for(const t of ms){if(t.type!=='out'&&t.type!=='in')continue;const o=by[t.date]||(by[t.date]={o:0,i:0});if(t.type==='out')o.o+=t.amt;else o.i+=t.amt}
  const W=S.lang==='en'?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:['Min','Sen','Sel','Rab','Kam','Jum','Sab'];
  let h=W.map((w,i)=>`<div class="cw${i===0||i===6?' we':''}">${w}</div>`).join('');for(let k=0;k<P.s.getDay();k++)h+='<div></div>';
  const td=ds(today);let max=0;for(const v of Object.values(by))max=Math.max(max,v.o);
  for(let k=0;k<days;k++){const d=new Date(P.s.getFullYear(),P.s.getMonth(),P.s.getDate()+k),key=ds(d),v=by[key],fut=key>td,dw=d.getDay();
    const lab=d.getDate()===1||k===0?d.getDate()+' '+BULAN[d.getMonth()].slice(0,3):d.getDate();
    h+=`<button class="cd${key===td?' td':''}${ui.day===key?' on':''}${fut?' fu':''}" data-day="${key}" ${fut?'disabled':''} aria-pressed="${ui.day===key}" aria-label="${d.getDate()} ${BULAN[d.getMonth()]}${v&&v.o?', '+rp(v.o):''}"><span class="cn${dw===0||dw===6?' we':''}">${lab}</span>${v&&v.o?`<span class="ca num">−${kfmt(v.o)}</span>`:v&&v.i?`<span class="ca in num">+${kfmt(v.i)}</span>`:''}</button>`}
  return`<div class="calg">${h}</div><p class="note" style="text-align:center;margin:6px 0 0">${T('Ketuk tanggal untuk melihat transaksinya','Tap a date to see its transactions')}</p>`}
function vSpend(){
  if(!ui.m)ui.m=periodOf(today).s;const P=periodOf(ui.m);ui.m=P.s;
  if(ui.day&&(ui.day<P.a||ui.day>P.b))ui.day=null;
  const ms=S.tx.filter(t=>inP(t,P));
  const out=ms.filter(t=>t.type==='out'),inc=ms.filter(t=>t.type==='in');
  const tot=out.reduce((a,t)=>a+t.amt,0),ti=inc.reduce((a,t)=>a+t.amt,0);
  const by={};for(const t of out)by[t.cat]=(by[t.cat]||0)+t.amt;
  const cats=Object.entries(by).sort((a,b)=>b[1]-a[1]);
  const cnt=c=>out.filter(t=>t.cat===c).length;
  let svg='';const R=78,W=22,gap=.09;
  const TAU=Math.PI*2,minS=W/R+gap+.03;let spans=cats.map(([,v])=>v/tot*TAU);
  if(cats.length>1&&cats.length*minS<TAU){const small=spans.map(s=>s<minS);const fixed=small.filter(Boolean).length*minS;const rest=spans.reduce((a,s,i)=>a+(small[i]?0:s),0);spans=spans.map((s,i)=>small[i]?minS:s*(TAU-fixed)/rest)}
  if(cats.length){let a=-Math.PI/2;for(const[i,[c]]of cats.entries()){const span=spans[i];const s0=a+gap/2+(cats.length>1?W/2/R:0),s1=a+span-gap/2-(cats.length>1?W/2/R:0);
      if(cats.length===1)svg+=`<circle cx="100" cy="100" r="${R}" fill="none" stroke="${CATS[c][1]}" stroke-width="${W}"/>`;
      else if(s1>s0)svg+=`<path data-c="${c}" d="${arc(100,100,R,s0,s1)}" fill="none" stroke="${CATS[c][1]}" stroke-width="${W}" stroke-linecap="round" opacity="${ui.hi&&ui.hi!==c?.25:1}"/>`;
      else{const m=a+span/2;svg+=`<circle data-c="${c}" cx="${(100+R*Math.cos(m)).toFixed(2)}" cy="${(100+R*Math.sin(m)).toFixed(2)}" r="${W/2}" fill="${CATS[c][1]}" opacity="${ui.hi&&ui.hi!==c?.25:1}"/>`}
      a+=span}}
  else svg=`<circle cx="100" cy="100" r="${R}" fill="none" stroke="var(--sf)" stroke-width="${W}"/>`;
  const hv=ui.hi&&by[ui.hi];
  const isNow=today>=P.s&&today<=P.e;
  return`<div class="top"><h1>Pengeluaran</h1><span class="tb">${MODEB()}${EYE()}</span></div>${saveErrHTML()}${inboxHTML()}${isNow?bkAlertHTML()+ccAlertHTML()+billAlertHTML()+warnHTML():''}<div class="mrow"><div class="pill"><button data-m="-1" aria-label="${PS()>1?T('Periode sebelumnya','Previous period'):'Bulan sebelumnya'}">‹</button><button class="pl" data-pstart aria-label="${T('Atur tanggal mulai periode','Set period start day')}">${esc(pLabel(P))}<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><button data-m="1" aria-label="${PS()>1?T('Periode berikutnya','Next period'):'Bulan berikutnya'}" ${isNow?'disabled style="opacity:.3"':''}>›</button></div><button class="rb calb" data-calv aria-pressed="${!!ui.cal}" aria-label="${T('Tampilan kalender','Calendar view')}"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.2h.01M12 17.2h.01" stroke-width="2.6"/></svg></button></div>
  ${ui.cal?calHTML(P,ms):`<div class="ring"><svg viewBox="0 0 200 200" role="img" aria-label="Grafik pengeluaran per kategori">${svg}</svg><div class="c"><small>${hv?esc(CATS[ui.hi][0]):'Total keluar'}</small><b class="num">${sh(hv?by[ui.hi]:tot)}</b>${hv?`<small>${Math.round(by[ui.hi]/tot*100)}%</small>`:''}</div></div>
  <div class="chips">${cats.map(([c])=>`<button class="chip" data-hi="${c}" aria-pressed="${ui.hi===c}" style="background:${CATS[c][1]}${ui.hi===c?'40':'1f'};color:${CATS[c][1]}"><span class="ci">${catIco(c)}</span>${esc(CATS[c][0])}</button>`).join('')}</div>`}
  <div class="sum"><div class="box"><small>↑ Total keluar</small><b class="num">${rp(tot)}</b></div><div class="box"><small>↓ Total masuk</small><b class="num in">${rp(ti)}</b></div></div>
  ${cats.length?`<div class="h2r"><h2>Per kategori</h2><button class="lnk" id="mngCat">Kelola kategori</button></div><div class="grp">`+cats.map(([c,v])=>`<button class="cat" data-hi="${c}" aria-pressed="${ui.hi===c}" aria-label="Filter ${esc(CATS[c][0])}"><span class="ic" style="background:${CATS[c][1]}22;color:${CATS[c][1]}">${catIco(c)}</span><span class="n">${esc(CATS[c][0])}<small>${cnt(c)} transaksi</small></span><span class="num" style="font-weight:700">${rp(v)}</span><span class="bar"><i style="width:${(v/cats[0][1]*100).toFixed(1)}%;background:${CATS[c][1]}"></i></span></button>`).join('')+'</div>':''}
  <div class="h2r" id="txh"><h2>Transaksi${ui.hi&&CATS[ui.hi]?' · '+esc(CATS[ui.hi][0]):''}${ui.day?' · '+pd(ui.day).getDate()+' '+BULAN[pd(ui.day).getMonth()].slice(0,3):''}</h2>${ui.day?`<button class="fchip" data-day="${ui.day}" aria-label="${T('Hapus filter tanggal','Clear date filter')}">${T('Semua tanggal','All dates')} ✕</button>`:''}${ui.hi&&CATS[ui.hi]?`<button class="fchip" data-hi="${ui.hi}" style="background:${CATS[ui.hi][1]}22;color:${CATS[ui.hi][1]}" aria-label="Hapus filter">${cnt(ui.hi)} transaksi · Semua ✕</button>`:''}</div>${txRows(ms.filter(t=>(!ui.hi||t.cat===ui.hi)&&(!ui.day||t.date===ui.day)),undefined,true)}
  ${S.sample?`<p class="note">Berisi data contoh. <button id="clr" style="border:0;background:none;padding:0;color:var(--ink);font-weight:700;text-decoration:underline">Hapus data contoh</button></p>`:''}`;
}

const KIND={debit:'Debit',credit:'Kredit',ewallet:'E-Wallet'};
const THEMES=['t1','t2','t3','t4','t5','t6','t7','t8'],LIGHT=['t1','t7'];
const IC={x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',ed:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',del:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'};
const WAL='<svg class="wal" viewBox="0 0 40 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><path d="M33 9V7a3 3 0 0 0-3-3H8a4 4 0 0 0-4 4v16a4 4 0 0 0 4 4h22a3 3 0 0 0 3-3v-3"/><path d="M4 8a4 4 0 0 0 4 4h25a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3h-6a3.5 3.5 0 0 1 0-7"/></svg>';
const avail=c=>c.kind==='credit'?c.limit-cardMonth(c,today).used:bal(c);
const lt=c=>LIGHT.includes(c.theme)?' lt':'';
const TH=(c,x='')=>{const t=String(c.theme||'t2');if(t.startsWith('b:')&&BANKS[t.slice(2)]){const b=BANKS[t.slice(2)];return`class="card ${x} bkx${b[3]?' lt':''}" style="--a:${b[1]};--b:${b[2]}"`}return`class="card ${x} ${esc(t)}${lt(c)}"`};
const mask=c=>c.kind==='ewallet'?'•••• •••• '+(c.last4||'••••'):'•••• •••• •••• ••••';
function face(c){const e=c.kind==='ewallet';return`<div ${TH(c)}><div class="r"><span class="bk">${esc(c.bank)}</span><span class="bal num">${sh(avail(c))}</span></div><div class="r" style="align-items:center">${e?WAL:'<span class="chipm"></span>'}<span class="k">${KIND[c.kind].toUpperCase()}</span></div><div><div class="no num">${esc(mask(c))}</div><div class="r" style="margin-top:4px"><span class="nm">${esc(c.name)}</span><span class="k">${c.kind==='credit'?'Sisa limit':'Saldo'}</span></div></div></div>`}
function backFace(c){const e=c.kind==='ewallet';return`<div ${TH(c,'bs')} aria-hidden="true">${e?'<div style="height:6px"></div>':'<div class="stripe"></div>'}<div class="r"><span class="bk" style="font-size:17px">${esc(c.bank)}</span><span class="k">${esc(c.name)}</span></div><div style="flex:1"></div><div class="ln"><span>${e?'Nomor HP':'Nomor kartu'}</span><span class="num">${esc(mask(c))}</span></div>${c.kind!=='credit'?`<div class="ln"><span>Saldo</span><span class="num">${rp(avail(c))}</span></div>`:''}${c.kind==='credit'?`<div class="ln"><span>Limit · jatuh tempo</span><span class="num">${sh(c.limit)} · tgl ${c.due}</span></div>`:''}</div>`}

function cardStats(c){
  const m=cardMonth(c,today);const txs=S.tx.filter(t=>touches(t,c.id)&&inMonth(t,today));
  const add=`<div class="act" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><button class="go" data-addtx>+ Catat</button><button class="go" data-tf style="background:var(--sf);color:var(--ink)">⇄ ${c.kind==='credit'?'Bayar kartu':'Transfer'}</button></div>`;
  if(c.kind!=='credit'){const b=bal(c);const p=m.before>0?Math.round(m.out/m.before*100):0;
    return`<div class="box" style="margin-top:6px"><small>Sisa saldo</small><div class="big num">${rp(b)}</div><div class="kv"><span>Awal bulan</span><span></span><span class="num">${rp(m.before)}</span><span>Uang masuk</span><span></span><span class="num in">+${rp(m.inn)}</span><span>Terpakai</span><span class="p">${p}%</span><span class="num">${rp(m.out)}</span></div><div class="meter"><i style="width:${Math.min(100,p)}%"></i></div></div>${add}<h2>Transaksi bulan ini</h2>${txRows(txs,c.id)}`}
  const used=m.used,left=c.limit-used,p=Math.round(used/c.limit*100);
  let due=new Date(today.getFullYear(),today.getMonth(),c.due);if(due<today)due=new Date(today.getFullYear(),today.getMonth()+1,c.due);const dd=Math.round((due-today)/864e5);
  return`<div class="box" style="margin-top:6px"><small>Sisa limit</small><div class="big num">${rp(left)}</div><div class="kv"><span>Limit</span><span></span><span class="num">${rp(c.limit)}</span><span>Terpakai bulan ini</span><span class="p">${p}%</span><span class="num">${rp(used)}</span>${m.inn?`<span>Sudah dibayar</span><span></span><span class="num in">${rp(m.inn)}</span>`:''}<span>Jatuh tempo</span><span></span><span class="num">${due.getDate()} ${BULAN[due.getMonth()].slice(0,3)} · ${dd===0?'hari ini':dd+' hari lagi'}</span></div><div class="meter"><i style="width:${Math.min(100,p)}%"></i></div></div>${add}<h2>Transaksi bulan ini</h2>${txRows(txs,c.id)}`;
}
function vCards(){const list=S.cards.filter(c=>c.kind===ui.kind);const t=list.reduce((a,c)=>a+avail(c),0);const unit=ui.kind==='ewallet'?'akun':'kartu';
  return`<div class="top"><h1>Kartu</h1><div style="display:flex;gap:8px"><span class="tb">${MODEB()}${EYE()}</span><button class="rb" id="addCard" aria-label="Tambah kartu" style="width:44px;height:44px">${IC.plus}</button></div></div>
  <div class="seg">${Object.entries(KIND).filter(([k])=>k!=='credit'||ui.kind==='credit'||S.cards.some(c=>c.kind==='credit')).map(([k,l])=>`<button data-k="${k}" aria-pressed="${ui.kind===k}">${l}</button>`).join('')}</div>
  <div class="tot"><span><small>${ui.kind==='credit'?'Total sisa limit':'Total saldo'}</small><b class="num">${rp(t)}</b></span><span style="color:var(--mut);font-size:14px;font-weight:600">${list.length} ${unit}</span></div>
  ${list.length?`<div class="stack${ui.deal?' deal':''}">${list.map((c,i)=>`<div class="slot" style="z-index:${i+1}"><button data-card="${esc(c.id)}"${c.id===ui.open?' class="away"':''} style="--i:${i}" aria-label="Buka ${esc(c.bank+' '+c.name)}">${face(c)}</button></div>`).join('')}</div><p class="hint">Ketuk kartu untuk melihat detail</p>`:`<p class="empty">Belum ada ${ui.kind==='ewallet'?'e-wallet':'kartu '+KIND[ui.kind].toLowerCase()}.</p>`}
  <button class="ghost" id="addCard2">+ Tambah ${ui.kind==='ewallet'?'e-wallet':'kartu '+KIND[ui.kind].toLowerCase()}</button>`}

const det=document.getElementById('det');
function drawDetail(anim){const c=card(ui.open);if(!c){det.innerHTML='';ui.open=null;return}
  const back=!!det.querySelector('.flip.back');const na=anim?'':' style="animation:none"';
  det.innerHTML=`<div class="dim" data-x${na}></div><section class="detail" role="dialog" aria-modal="true" aria-label="Detail ${esc(c.bank)}"${na}><div class="dh"><button class="rb" data-x aria-label="Tutup">${IC.x}</button><h3>${esc(c.bank+' · '+c.name)}</h3><button class="rb" data-edit aria-label="Edit kartu">${IC.ed}</button><button class="rb" data-delc aria-label="Hapus kartu">${IC.del}</button></div>
  <button class="flip${back?' back':''}" data-flip aria-label="Balik kartu"${na}><div class="in">${face(c)}${backFace(c)}</div></button>
  <p class="hint" style="margin:8px 0 4px">Ketuk kartu untuk membalik</p>${cardStats(c)}</section>`}
const FLY='cubic-bezier(.22,.9,.24,1)';let flyBusy=null;
function ghostFrom(src,rect){const g=document.createElement('div');g.className='flyc';const w=src.offsetWidth||rect.width;g._w=w;g.style.width=w+'px';g.appendChild(src.cloneNode(true));g.style.transform=`translate(${rect.left}px,${rect.top}px) scale(${rect.width/w})`;document.body.appendChild(g);return g}
function flyTo(g,r0,r1,dur){const w=g._w||r0.width;return g.animate([{transform:`translate(${r0.left}px,${r0.top}px) scale(${r0.width/w})`},{transform:`translate(${r1.left}px,${r1.top}px) scale(${r1.width/w})`}],{duration:dur,easing:FLY,fill:'forwards'})}
function slotBtn(id){return[...app.querySelectorAll('.stack [data-card]')].find(b=>b.dataset.card===id)}
const onScreen=r=>r&&r.width>0&&r.bottom>0&&r.top<innerHeight;
function openDetail(id){if(flyBusy)flyBusy();ui.open=id;det.style.pointerEvents='';det.innerHTML='';drawDetail(false);
  const sec=det.querySelector('.detail'),dim=det.querySelector('.dim'),fl=det.querySelector('.flip');
  const sb=slotBtn(id),src=sb&&sb.querySelector('.card');const r0=src&&src.getBoundingClientRect();
  if(sb){sb.classList.add('away');sb.classList.remove('lift')}
  const r1=fl&&fl.getBoundingClientRect();
  sec.classList.add('moving');
  const pa=sec.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:440,easing:FLY});
  dim.animate([{opacity:0},{opacity:1}],{duration:300,easing:'ease-out'});
  const fin=()=>{sec.classList.add('glassin');sec.classList.remove('moving');setTimeout(()=>sec.classList.remove('glassin'),700)};pa.onfinish=fin;
  if(onScreen(r0)&&fl){fl.classList.add('hold');const g=ghostFrom(src,r0);const ga=flyTo(g,r0,r1,440);
    const done=()=>{g.remove();fl.classList.remove('hold');flyBusy=null};ga.onfinish=done;flyBusy=()=>{ga.cancel();pa.cancel();done();fin()}}
  requestAnimationFrame(()=>animIn(det,160));setTimeout(()=>det.querySelector('[data-x].rb')?.focus({preventScroll:true}),50)}
// swipe the card detail down to close it; card and panel follow the finger
(()=>{let d=null;
  det.addEventListener('touchstart',e=>{const sec=e.target.closest('.detail');if(!sec||!ui.open||e.touches.length>1||flyBusy){d=null;return}
    if(e.target.closest('input,textarea,select'))return;const t=e.touches[0];d={sec,dim:det.querySelector('.dim'),y0:t.clientY,x0:t.clientX,t0:performance.now(),on:false,dy:0}},{passive:true});
  det.addEventListener('touchmove',e=>{if(!d)return;const t=e.touches[0],dy=t.clientY-d.y0,dx=t.clientX-d.x0;
    if(!d.on){if(Math.abs(dx)<8&&Math.abs(dy)<8)return;if(dy>0&&Math.abs(dy)>Math.abs(dx)&&d.sec.scrollTop<=0){d.on=true;d.y0=t.clientY-8;d.t0=performance.now();d.sec.classList.add('moving')}else{d=null;return}}
    e.preventDefault();d.dy=Math.max(0,t.clientY-d.y0);const h=d.sec.getBoundingClientRect().height||1;
    d.sec.style.transition='none';d.sec.style.transform=`translateY(${d.dy}px)`;if(d.dim)d.dim.style.opacity=String(Math.max(0,1-d.dy/h*1.2))},{passive:false});
  const end=()=>{if(!d)return;const x=d;d=null;if(!x.on)return;const f=ev=>{ev.stopPropagation();ev.preventDefault()};document.addEventListener('click',f,{capture:true,once:true});setTimeout(()=>document.removeEventListener('click',f,true),400);
    const h=x.sec.getBoundingClientRect().height||1,v=x.dy/Math.max(1,performance.now()-x.t0);
    if(x.dy>h*.2||(v>.5&&x.dy>50)){closeDetail()}
    else{x.sec.style.transition='transform .32s cubic-bezier(.2,.9,.25,1)';x.sec.style.transform='';if(x.dim){x.dim.style.transition='opacity .32s';x.dim.style.opacity=''}
      setTimeout(()=>{x.sec.style.transition='';x.sec.classList.remove('moving');if(x.dim)x.dim.style.transition=''},340)}};
  det.addEventListener('touchend',end);det.addEventListener('touchcancel',end)})();
function closeDetail(){if(!ui.open)return;if(flyBusy)flyBusy();const id=ui.open;ui.open=null;
  const sec=det.querySelector('.detail'),dim=det.querySelector('.dim'),fl=det.querySelector('.flip');const sb=slotBtn(id);
  const end=()=>{if(!ui.open)det.innerHTML='';const b=slotBtn(id);if(b)b.classList.remove('away');flyBusy=null;if(!card(id)&&!ui.open)render()};
  if(!sec){end();render();return}
  det.style.pointerEvents='none';
  const front=fl&&fl.querySelector('.in>.card');const r0=front&&!fl.classList.contains('back')?front.getBoundingClientRect():null;
  let r1=null;if(sb){sb.style.transition='none';sb.classList.remove('lift');r1=sb.querySelector('.card')?.getBoundingClientRect();sb.offsetWidth;sb.style.transition=''}
  const t0=sec.style.transform||'none',o0=dim&&dim.style.opacity!==''?+dim.style.opacity:1;
  const pa=sec.animate([{transform:t0,opacity:1},{transform:(t0==='none'?'':t0+' ')+'translateY(36%)',opacity:0}],{duration:230,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'});
  if(dim)dim.animate([{opacity:o0},{opacity:0}],{duration:230,easing:'ease-out',fill:'forwards'});
  if(onScreen(r0)&&onScreen(r1)){fl.classList.add('hold');const g=ghostFrom(front,r0),w=g._w;
    const F=460,nx=sb.parentElement.nextElementSibling?.querySelector('[data-card]')?.getBoundingClientRect(),C=nx?350:0,D=F+C,o=F/D;
    const A=`translate(${r0.left}px,${r0.top}px) scale(${r0.width/w})`,B=`translate(${r1.left}px,${r1.top}px) scale(${r1.width/w})`;
    const ga=g.animate(C?[{transform:A,easing:FLY},{transform:B,offset:o},{transform:B}]:[{transform:A},{transform:B}],{duration:D,easing:C?'linear':FLY,fill:'forwards'});
    if(C){const vis=Math.max(0,nx.top-r1.top),cut=Math.max(0,(r1.height-vis)*(w/r1.width)),full='inset(0 0 0 0 round 20px)',done=`inset(0 0 ${cut.toFixed(1)}px 0 round 20px 20px 0 0)`;
      g.animate([{clipPath:full},{clipPath:full,offset:o,easing:'cubic-bezier(.45,0,.25,1)'},{clipPath:done}],{duration:D,easing:'linear',fill:'forwards'})}
    let revT=0;const chk=()=>{if((ga.currentTime||0)>=F||ga.playState==='finished'){const b=slotBtn(id);if(b)b.classList.remove('away')}else revT=requestAnimationFrame(chk)};revT=requestAnimationFrame(chk);
    ga.onfinish=()=>{cancelAnimationFrame(revT);const b=slotBtn(id);if(b)b.classList.remove('away');requestAnimationFrame(()=>g.remove());if(!ui.open)det.innerHTML='';flyBusy=null};
    flyBusy=()=>{cancelAnimationFrame(revT);ga.cancel();g.remove();end()}}
  else{if(sb)sb.classList.remove('away');pa.onfinish=end;flyBusy=()=>{pa.cancel();end()}}}

/* ---------- goals ---------- */
const monthsTo=dl=>{if(!dl)return 0;const d=pd(dl);return(d.getFullYear()-today.getFullYear())*12+d.getMonth()-today.getMonth()+(d.getDate()>=today.getDate()?0:0)};
function gInfo(g){const sv=saved(g),p=g.target?Math.min(1,sv/g.target):0,left=Math.max(0,g.target-sv);let tip='',tc='var(--mut)';
  if(sv>=g.target){tip='Tercapai';tc='var(--pos)'}
  else if(g.deadline){const m=monthsTo(g.deadline);if(pd(g.deadline)<today){tip='Tenggat sudah lewat';tc='var(--neg)'}else{const per=Math.ceil(left/Math.max(1,m+1)/1000)*1000;tip=`Sisihkan ${rp(per)}/bulan`;tc=g.color}}
  else tip=`Kurang ${rp(left)}`;
  return{sv,p,left,tip,tc}}
const ring=(p,col,sz=64,w=7)=>{const r=(sz-w)/2,C=2*Math.PI*r;return`<svg viewBox="0 0 ${sz} ${sz}" aria-hidden="true"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="color-mix(in srgb,${col} 18%,transparent)" stroke-width="${w}"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${(C*p).toFixed(2)} ${C.toFixed(2)}"/></svg>`};
const dlText=g=>{if(!g.deadline)return'Tanpa tenggat';const d=pd(g.deadline),m=monthsTo(g.deadline);return`Tenggat ${BULAN[d.getMonth()].slice(0,3)} ${d.getFullYear()}${d<today?'':m>0?' · '+m+' bulan lagi':' · bulan ini'}`};
function goalsBody(){const G=S.goals||[];const tot=G.reduce((a,g)=>a+saved(g),0),tg=G.reduce((a,g)=>a+g.target,0);
  const thisM=S.tx.filter(t=>(t.type==='sv'||t.type==='sw')&&inMonth(t,today)).reduce((a,t)=>a+(t.type==='sv'?t.amt:-t.amt),0);
  return`${G.length?`<section class="ghero"><small>Total terkumpul · ${G.length} target</small><div class="big num">${rp(tot)}</div><div style="font-size:14px;opacity:.85">dari ${sh(tg)} · bulan ini ${thisM>=0?'+':'−'}${sh(Math.abs(thisM))}</div><div class="meter" style="margin-top:12px"><i style="width:${tg?Math.min(100,tot/tg*100):0}%"></i></div></section>
  <h2>Target saya</h2>`+G.map(g=>{const i=gInfo(g);return`<button class="goal" data-goal="${esc(g.id)}"><span class="rg">${ring(i.p,g.color)}<b>${Math.floor(i.p*100)}%</b></span><span class="nm">${esc(g.name)}</span><span class="am"><b class="num">${rp(i.sv)}</b> / <span class="num">${sh(g.target)}</span></span><span class="tip" style="color:${i.tc}">${i.tip} <span style="color:var(--mut);font-weight:500">· ${dlText(g)}</span></span></button>`}).join('')
  :`<div class="box" style="text-align:center;padding:28px 18px"><div style="font-weight:800;font-size:20px">Belum ada target</div><p class="note" style="margin:6px 0 14px">Buat target seperti dana darurat, liburan, atau barang impian, lalu sisihkan uang sedikit demi sedikit.</p></div>`}
  <button class="ghost" id="addGoal2">+ Buat target baru</button>`}
function goalSheet(id){const g=goal(id);if(!g)return;const i=gInfo(g);const h=S.tx.filter(t=>t.goal===id);
  sheet.innerHTML=`<div class="grab"></div><div style="display:flex;gap:14px;align-items:center"><span class="rg" style="position:relative;width:72px;height:72px;flex:none">${ring(i.p,g.color,72,8).replace('<svg','<svg style="width:72px;height:72px;transform:rotate(-90deg)"')}<b style="position:absolute;inset:0;display:grid;place-items:center;font-weight:800">${Math.floor(i.p*100)}%</b></span><div style="min-width:0"><h3 style="margin:0">${esc(g.name)}</h3><div class="note" style="margin:2px 0 0">${dlText(g)}</div></div></div>
  <div class="kv" style="margin:14px 0"><span>Terkumpul</span><span></span><span class="num">${rp(i.sv)}</span><span>Target</span><span></span><span class="num">${rp(g.target)}</span><span>Kekurangan</span><span></span><span class="num">${rp(i.left)}</span></div>
  <p style="font-weight:700;color:${i.tc};margin:0 0 14px">${i.tip}</p>
  <div class="act" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin:0 0 8px"><button class="go" id="gSv">+ Nabung</button><button class="go" id="gSw" style="background:var(--sf);color:var(--ink)" ${i.sv>0?'':'disabled'}>Ambil</button></div>
  <div class="act" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin:0"><button class="go" id="gEd" style="background:var(--sf);color:var(--ink)">Edit target</button><button class="go del" id="gDel">Hapus</button></div>
  <h2>Riwayat</h2>${txRows(h)}`;scrim.classList.add('open');
  sheet.querySelector('#gSv').addEventListener('click',()=>moveSheet(g,'sv'));
  sheet.querySelector('#gSw').addEventListener('click',()=>moveSheet(g,'sw'));
  sheet.querySelector('#gEd').addEventListener('click',()=>goalForm(g));
  sheet.querySelector('#gDel').addEventListener('click',()=>{const old=JSON.stringify(S);S.goals=S.goals.filter(x=>x.id!==id);S.tx=S.tx.filter(t=>t.goal!==id);save();close();render();toast(i.sv?`Target dihapus, ${rp(i.sv)} kembali ke kartu`:'Target dihapus',()=>{S=JSON.parse(old);save();render()})});
  sheet.querySelectorAll('[data-tx]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const t=S.tx.find(x=>x.id===b.dataset.tx);if(!t)return;
    sheet.innerHTML=`<div class="grab"></div><h3>${t.type==='sv'?'Nabung':'Ambil dari'} ${esc(g.name)}</h3><div class="big num">${rp(t.amt)}</div><div class="kv" style="margin:14px 0 18px"><span>Kartu</span><span></span><span>${esc(cardName(t.card))}</span><span>Tanggal</span><span></span><span>${pd(t.date).getDate()} ${BULAN[pd(t.date).getMonth()]} ${pd(t.date).getFullYear()}</span></div><div class="act" style="margin:0"><button class="go" id="bk" style="background:var(--sf);color:var(--ink)">Kembali</button><button class="go del" id="dl" style="padding-inline:18px">Hapus</button></div>`;
    sheet.querySelector('#bk').addEventListener('click',()=>goalSheet(id));
    sheet.querySelector('#dl').addEventListener('click',()=>{const k=S.tx.indexOf(t);S.tx.splice(k,1);save();render();goalSheet(id);toast('Riwayat dihapus',()=>{S.tx.splice(k,0,t);save();render();if(scrim.classList.contains('open'))goalSheet(id)})})}));
}
function moveSheet(g,mode){const i=gInfo(g);const src=S.cards.filter(c=>c.kind!=='credit');const sv=mode==='sv';
  const sug=g.deadline&&i.left&&pd(g.deadline)>=today?Math.ceil(i.left/Math.max(1,monthsTo(g.deadline)+1)/1000)*1000:0;
  const quick=sv?[sug,100000,500000,1000000].filter((v,k,a)=>v&&v<=Math.max(i.left,1)&&a.indexOf(v)===k):[i.sv];
  sheet.innerHTML=`<div class="grab"></div><h3>${sv?'Nabung ke':'Ambil dari'} ${esc(g.name)}</h3><form id="fm" novalidate><div class="amt"><span>Rp</span><input id="mA" inputmode="numeric" placeholder="0" aria-label="Jumlah"></div>
  <div class="qa">${quick.map(v=>`<button type="button" data-q="${v}">${v===sug&&sv?'Saran '+sh(v):v===i.sv&&!sv?'Semua '+sh(v):sh(v)}</button>`).join('')}</div><div class="err" id="mE"></div>
  <div class="row2"><div class="f"><label for="mC">${sv?'Dari kartu':'Masuk ke kartu'}</label><select id="mC">${opts(src,src[0]?.id)}</select></div><div class="f"><label for="mD">Tanggal</label><input id="mD" type="date" value="${ds(today)}" max="${ds(today)}"></div></div>
  <button class="go">${sv?'Simpan ke target':'Ambil uang'}</button></form>`;scrim.classList.add('open');
  const a=sheet.querySelector('#mA');setTimeout(()=>a.focus(),60);
  const fmt=()=>{const d=a.value.replace(/\D/g,'').slice(0,13);a.value=d?Number(d).toLocaleString('id-ID'):''};a.addEventListener('input',fmt);
  sheet.querySelector('.qa').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){a.value=b.dataset.q;fmt()}});
  sheet.querySelector('#fm').addEventListener('submit',e=>{e.preventDefault();const amt=Number(a.value.replace(/\D/g,''));const err=m=>{sheet.querySelector('#mE').textContent=m};
    if(!amt)return err('Isi jumlahnya dulu.');if(!src.length)return err('Tambah kartu debit atau e-wallet dulu.');if(!sv&&amt>i.sv)return err('Melebihi uang yang terkumpul ('+rp(i.sv)+').');
    S.tx.push({id:uid(),type:mode,cat:'goal',goal:g.id,card:sheet.querySelector('#mC').value,amt,date:sheet.querySelector('#mD').value||ds(today),note:''});save();render();
    const n=gInfo(g);goalSheet(g.id);toast(sv&&n.sv>=g.target&&i.sv<g.target?`Target ${g.name} tercapai!`:sv?'Tersimpan ke target':'Uang diambil dari target')});
}
function goalForm(g){const ed=!!g;let col=g?.color||PAL[((S.goals||[]).length*3+9)%PAL.length];
  sheet.innerHTML=`<div class="grab"></div><h3>${ed?'Edit target':'Target baru'}</h3><form id="fg" novalidate><div class="f"><label for="gN">Nama target</label><input id="gN" maxlength="28" placeholder="mis. Dana darurat" value="${esc(g?.name||'')}"></div>
  <div class="row2"><div class="f"><label for="gT">Jumlah target (Rp)</label><input id="gT" inputmode="numeric" value="${g?g.target.toLocaleString('id-ID'):''}"></div><div class="f"><label for="gD">Tenggat (opsional)</label><input id="gD" type="date" min="${ds(today)}" value="${g?.deadline||''}"></div></div>
  <div class="f"><label>Warna</label></div><div class="dots2" id="gP"></div><div class="err" id="gE"></div><button class="go">${ed?'Simpan':'Buat target'}</button></form>`;scrim.classList.add('open');
  const P=()=>{sheet.querySelector('#gP').innerHTML=PAL.map(c=>`<button type="button" data-col="${c}" aria-pressed="${c===col}" style="background:${c}" aria-label="Warna ${c}"></button>`).join('')};P();
  sheet.querySelector('#gP').addEventListener('click',e=>{const b=e.target.closest('[data-col]');if(b){col=b.dataset.col;P()}});
  const t=sheet.querySelector('#gT');t.addEventListener('input',()=>{const d=t.value.replace(/\D/g,'').slice(0,13);t.value=d?Number(d).toLocaleString('id-ID'):''});
  sheet.querySelector('#fg').addEventListener('submit',e=>{e.preventDefault();const name=sheet.querySelector('#gN').value.trim(),target=Number(t.value.replace(/\D/g,'')),deadline=sheet.querySelector('#gD').value;
    if(!name||!target){sheet.querySelector('#gE').textContent='Isi nama dan jumlah target.';return}
    if(!S.goals)S.goals=[];if(ed)Object.assign(g,{name,target,deadline,color:col});else{g={id:'g'+uid(),name,target,deadline,color:col};S.goals.push(g)}
    save();render();goalSheet(g.id);toast(ed?'Target diperbarui':'Target dibuat')});
}

/* ---------- i18n (Indonesian source → English) ---------- */
const BULAN_ID=[...BULAN],HARI_ID=[...HARI];
const BULAN_EN=['January','February','March','April','May','June','July','August','September','October','November','December'],HARI_EN=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const EX={'Simpan sebagai file':'Save as file','Salin kode':'Copy code','Tersimpan ✓':'Saved ✓','File cadangan tersimpan':'Backup file saved','File cadangan diunduh':'Backup file downloaded','+ Buat target baru':'+ New goal','+ Catat':'+ Add','+ Kategori':'+ Category','+ Nabung':'+ Save','+ Tambah e-wallet':'+ Add e-wallet','+ Tambah kartu debit':'+ Add debit card','+ Tambah kartu kredit':'+ Add credit card','4 digit akhir no. HP':'Last 4 digits of phone','Akun saya':'My account','Akun utama':'Main account','Ambil':'Withdraw','Ambil uang':'Withdraw money','Anggaran':'Budget','Anggaran per kategori':'Budget by category','Apotek':'Pharmacy','Atur anggaran':'Set budget','Atur anggaran bulanan':'Set monthly budget','Awal bulan':'Start of month','Batal':'Cancel','Batal edit':'Cancel edit','Batas per kategori (opsional)':'Limit per category (optional)','Bawaan':'Built-in','Belanja':'Shopping','Belanja dapur mingguan':'Weekly groceries','Belanja dapur':'Groceries','Belanja online':'Online shopping','Bensin':'Fuel','Berisi data contoh.':'Contains sample data.','Buat target':'Create goal','Catatan':'Note','Dana darurat':'Emergency fund','Dari':'From','Dari kartu':'From card','Masuk ke kartu':'To card','Edit kartu':'Edit card','Edit target':'Edit goal','Edit transaksi':'Edit transaction','Gaji':'Salary','Gaji bulanan':'Monthly salary','Gelap':'Dark','Terang':'Light','Otomatis':'Automatic','HP baru':'New phone','Hampir habis:':'Almost used up:','Hapus':'Delete','Hapus data contoh':'Clear sample data','Hapus kartu':'Delete card','Hapus transaksi':'Delete transaction','Hari ini':'Today','hari ini':'today','Hiburan':'Entertainment','Isi jumlahnya dulu.':'Enter an amount first.','Isi saldo':'Top up','Jatah aman per hari':'Safe to spend per day','Jatuh tempo':'Due date','jatuh tempo':'due','Jumlah target (Rp)':'Goal amount (Rp)','KREDIT':'CREDIT','Kartu':'Card','Kartu saya':'My card','Kategori':'Category','Kategori saya':'My categories','Kategori tanpa batas:':'Categories without a limit:','Ke':'To','Kekurangan':'Still needed','Kelola kategori':'Manage categories','Keluar':'Expense','Kembali':'Back','Kesehatan':'Health','Ketuk kartu untuk melihat detail':'Tap a card to see details','Ketuk kartu untuk membalik':'Tap the card to flip it','Kopi & roti':'Coffee & bread','Kredit':'Credit','Lainnya':'Other','Langganan':'Subscriptions','Lebih cepat dari rencana':'Ahead of plan','Sesuai rencana':'On track','Lewat anggaran:':'Over budget:','Lewat anggaran':'Over budget','Liburan Bali':'Bali holiday','Listrik':'Electricity','Makan':'Food','Makan malam':'Dinner','Makan siang':'Lunch','Makan keluarga':'Family meal','Masuk':'Income','Nama bank':'Bank name','Nama e-wallet':'E-wallet name','Nama kartu / akun':'Card / account name','Nama target':'Goal name','Nomor kartu':'Card number','Nomor HP':'Phone number','Ojek ke kantor':'Ride to the office','Ojek online':'Ride-hailing','Otomatis mengikuti pengaturan terang/gelap di perangkat Anda.':'Automatic follows the light/dark setting on your device.','Pemasukan':'Income','Pemasukan lain':'Other income','Pengeluaran':'Spending','Pengeluaran vs rencana':'Spending vs plan','Per kategori':'By category','Pesan antar makanan':'Food delivery','Pilih e-wallet':'Choose e-wallet','Prioritas':'Priority','Pulsa & data':'Phone credit & data','Rata-rata per hari':'Daily average','Riwayat':'History','Saldo':'Balance','Saldo saat ini (Rp)':'Current balance (Rp)','Sepatu lari':'Running shoes','Sewa apartemen':'Apartment rent','Simpan':'Save','Simpan anggaran':'Save budget','Simpan ke target':'Save to goal','Simpan perubahan':'Save changes','Sisa limit':'Available credit','Sisa saldo':'Balance left','Sisa anggaran':'Budget left','Streaming film & musik':'Movie & music streaming','Tabungan Harian':'Daily Savings','Tagihan':'Bills','Tambah':'Add','Tambah kartu':'Add card','Tampilan & bahasa':'Appearance & language','Pengaturan':'Settings','Ekspor ke CSV':'Export to CSV','Untuk dibuka di Excel atau Google Sheets':'To open in Excel or Google Sheets','Periode':'Period','Bulan lalu':'Last month','3 bulan':'3 months','Semua':'All','3 bulan terakhir':'Last 3 months','Pemisah kolom':'Column separator','Titik koma ( ; )':'Semicolon ( ; )','Koma ( , )':'Comma ( , )','Pilih titik koma untuk Excel berbahasa Indonesia, koma untuk Google Sheets atau Excel berbahasa Inggris.':'Use semicolon for Excel in Indonesian, comma for Google Sheets or Excel in English.','Total masuk':'Total income','Salin teks CSV':'Copy CSV text','Ekspor CSV':'Export CSV','Kolom Arus berisi + untuk pemasukan dan − untuk pengeluaran. Transfer dan tabungan bernilai 0 karena uangnya hanya berpindah.':'The Flow column is + for income and − for spending. Transfers and savings are 0 because the money only moves.','File CSV siap dibagikan':'CSV file ready to share','File CSV diunduh':'CSV file downloaded','Unduhan tidak diizinkan di sini. Pakai "Salin teks CSV", lalu tempel ke spreadsheet.':'Downloads are not allowed here. Use "Copy CSV text", then paste it into a spreadsheet.','Teks CSV tersalin. Tempel ke Excel atau Google Sheets.':'CSV text copied. Paste it into Excel or Google Sheets.','Tidak bisa menyalin otomatis.':'Could not copy automatically.','Reset semua data':'Reset all data','Hapus semua kartu, transaksi, target, dan anggaran':'Delete all cards, transactions, goals and budgets','Reset semua data?':'Reset all data?','Tindakan ini akan menghapus':'This will delete','semua':'all','data di aplikasi ini dan mengembalikan semua angka ke 0:':'data in this app and set every number back to 0:','Kartu & e-wallet':'Cards & e-wallets','Target tabungan':'Savings goals','Anggaran & kategori buatan':'Budgets & custom categories','dihapus':'deleted','Data yang dihapus tidak bisa dikembalikan tanpa kode cadangan. Salin kode cadangan dulu kalau masih ingin menyimpannya.':'Deleted data cannot be recovered without a backup code. Copy a backup code first if you want to keep it.','Salin kode cadangan dulu':'Copy backup code first','Saya mengerti semua data akan dihapus':'I understand all data will be deleted','Hapus semua':'Delete all','Semua data sudah dihapus':'All data deleted','Belum ada kartu debit.':'No debit cards yet.','Tempel notifikasi bank / e-wallet':'Paste bank / e-wallet notification','Isi otomatis dari teks notifikasi, SMS, atau email':'Auto-fill from notification, SMS or email text','Tempel teks notifikasi di sini':'Paste notification text here','Teks notifikasi':'Notification text','Tempel':'Paste','Baca':'Read','Terbaca:':'Detected:','Periksa dulu, lalu Simpan.':'Check it, then Save.','Kartu tidak dikenali, pilih manual.':'Card not recognised, choose it manually.','Nominal tidak ditemukan. Pastikan teks berisi jumlah seperti "Rp 50.000".':'No amount found. Make sure the text contains an amount like "Rp 50.000".','Tekan lama di kotak teks lalu pilih Tempel':'Long-press the text box and choose Paste','Animasi':'Animation','Ikuti sistem':'Follow system','Selalu aktif':'Always on','Perangkat Anda sedang memakai mode kurangi gerakan, jadi animasi disederhanakan. Pilih "Selalu aktif" untuk animasi penuh.':'Your device is using Reduce Motion, so animations are simplified. Choose "Always on" for full animations.','Tampilan':'Appearance','Data':'Data','Cadangkan & pulihkan data':'Back up & restore data','Cadangkan & pulihkan':'Back up & restore','Belum pernah dicadangkan':'Never backed up','Cadangkan':'Back up','Pulihkan':'Restore','Data hanya tersimpan di browser ini. Simpan kode cadangan di tempat aman (Catatan, email, atau chat ke diri sendiri) supaya bisa dipulihkan di perangkat lain atau kalau browser dibersihkan.':'Your data is stored only in this browser. Keep the backup code somewhere safe (Notes, email, or a chat to yourself) so you can restore it on another device or after clearing the browser.','Salin kode cadangan':'Copy backup code','Tersalin ✓':'Copied ✓','Tempel kode cadangan, atau pilih file .json/.txt yang berisi kode itu.':'Paste a backup code, or choose a .json/.txt file that contains it.','Tempel kode cadangan di sini':'Paste the backup code here','Tempel kode cadangan':'Paste backup code','Kode cadangan':'Backup code','Pilih file':'Choose file','Ganti data':'Replace data','Kode cadangan tersalin. Simpan di tempat aman.':'Backup code copied. Keep it somewhere safe.','Salin manual: kode sudah dipilih, tekan Salin':'Copy manually: the code is selected, press Copy','File terlalu besar.':'File is too large.','File tidak bisa dibaca.':'The file could not be read.','Kode cadangan tidak valid. Pastikan disalin lengkap.':'Invalid backup code. Make sure it was copied completely.','Data berhasil dipulihkan':'Data restored','Tempel kode cadangan dulu.':'Paste a backup code first.','Bahasa':'Language','Tanggal':'Date','Target':'Goal','Target baru':'New goal','Target saya':'My goals','Aset':'Assets','Tenggat (opsional)':'Deadline (optional)','Terkumpul':'Saved','Terpakai':'Used','Terpakai bulan ini':'Used this month','Sudah dibayar':'Paid','Tgl jatuh tempo':'Due day','Tiket konser':'Concert tickets','Tiket pesawat':'Flight tickets','Total anggaran per bulan (Rp)':'Total monthly budget (Rp)','Total anggaran':'Total budget','Total keluar':'Total spent','Total saldo':'Total balance','Total sisa limit':'Total available credit','Total terkumpul':'Total saved','Transaksi':'Transactions','Transaksi baru':'New transaction','Transaksi bulan ini':'This month’s transactions','Uang masuk':'Money in','Urungkan':'Undo','Warna':'Color','Warna kartu':'Card color','bulan ini.':'this month.','bulan ini':'this month','pengeluaran kumulatif':'cumulative spending','rencana merata':'even plan','terpakai dari':'used of','Tanpa tenggat':'No deadline','↑ Total keluar':'↑ Total spent','↓ Total masuk':'↓ Total income','⇄ Bayar kartu':'⇄ Pay card','Jual barang bekas':'Sold used items','Jaket':'Jacket','Bioskop':'Cinema','Dokter gigi':'Dentist','Donasi':'Donation','Tercapai':'Reached','Tenggat sudah lewat':'Deadline passed','Belum ada anggaran':'No budget yet','Tentukan batas belanja bulanan, lalu pantau sisanya tiap hari.':'Set a monthly spending limit, then track what’s left each day.','Belum ada target':'No goals yet','Buat target seperti dana darurat, liburan, atau barang impian, lalu sisihkan uang sedikit demi sedikit.':'Create goals like an emergency fund, a holiday or something you want, then set money aside bit by bit.','Belum ada transaksi.':'No transactions yet.','Belum ada batas per kategori.':'No category limits yet.','Belum ada transaksi di kartu ini.':'No transactions on this card yet.','Transaksi tersimpan':'Transaction saved','Transaksi diperbarui':'Transaction updated','Transfer tercatat':'Transfer recorded','Transaksi dihapus':'Transaction deleted','Kartu diperbarui':'Card updated','E-wallet ditambahkan':'E-wallet added','Kartu ditambahkan':'Card added','Kartu dihapus':'Card deleted','Anggaran tersimpan':'Budget saved','Tersimpan. Batas kategori melebihi total anggaran':'Saved. Category limits exceed the total budget','Data contoh dihapus':'Sample data cleared','Tersimpan ke target':'Saved to goal','Uang diambil dari target':'Money withdrawn from goal','Target dibuat':'Goal created','Target diperbarui':'Goal updated','Target dihapus':'Goal deleted','Riwayat dihapus':'Entry deleted','Kategori diperbarui':'Category updated','Tambah kartu atau e-wallet dulu.':'Add a card or e-wallet first.','Pilih kartu asal dan tujuan yang berbeda.':'Choose different source and destination cards.','Isi nama e-wallet.':'Enter the e-wallet name.','Isi nama bank.':'Enter the bank name.','Nomor HP harus 4 digit, atau kosongkan saja.':'Phone digits must be exactly 4 numbers, or leave it empty.','Isi limit kartu kredit.':'Enter the credit limit.','Isi total anggaran dulu.':'Enter the total budget first.','Isi nama kategori.':'Enter a category name.','Nama kategori sudah ada.':'That category already exists.','Isi nama dan jumlah target.':'Enter a goal name and amount.','Tambah kartu debit atau e-wallet dulu.':'Add a debit card or e-wallet first.','Ketik atau pilih bank':'Type or choose a bank','Nama kategori baru':'New category name','Nama kategori':'Category name','Opsional':'Optional','mis. 10.000.000':'e.g. 10.000.000','mis. Dana darurat':'e.g. Emergency fund','mis. Gaji, bonus':'e.g. Salary, bonus','mis. Isi saldo e-wallet':'e.g. E-wallet top up','mis. Makan siang':'e.g. Lunch','mis. Air PDAM':'e.g. Water bill','Jumlah':'Amount','Balik kartu':'Flip card','Bulan berikutnya':'Next month','Bulan sebelumnya':'Previous month','Grafik pengeluaran kumulatif dibanding rencana anggaran':'Chart of cumulative spending vs budget plan','Grafik pengeluaran per kategori':'Spending by category chart','Hapus filter':'Clear filter','Menu utama':'Main menu','Sembunyikan saldo':'Hide balances','Tampilkan saldo':'Show balances','Tambah target':'Add goal','Tambah transaksi':'Add transaction','Atur anggaran ':'Set budget','Tutup':'Close','Tidak ada di daftar':'Not in the list','Kategori saya · ':'My categories · ','Transfer':'Transfer','Limit (Rp)':'Limit (Rp)','Semua ✕':'All ✕','Ketuk kartu untuk melihat detail ':'Tap a card to see details'};
const CTX={Kartu:'Cards',Target:'Goals',Pengeluaran:'Spending'};
const RX=[
 [/^Top up (.+)$/,(m,a)=>'Top up '+a],
 [/^Cadangan terakhir: (.+)$/,(m,a)=>'Last backup: '+a],
 [/^terakhir (\d+) hari lalu$/,(m,n)=>'last '+n+(n==='1'?' day ago':' days ago')],[/^terakhir hari ini$/,()=>'last today'],
 [/^Data sekarang akan diganti dengan cadangan ini: (.+)\.$/,(m,a)=>'Your current data will be replaced with this backup: '+trc(a)+'.'],
 [/^(\d+) KB$/,(m,n)=>n+' KB'],
 [/^(\d+) transaksi$/,(m,n)=>n+(n==='1'?' transaction':' transactions')],
 [/^(\d+) transaksi di kartu ini ikut terhapus\.$/,(m,n)=>n+' transactions on this card will also be deleted.'],
 [/^(\d+) akun$/,(m,n)=>n+(n==='1'?' account':' accounts')],[/^(\d+) kartu$/,(m,n)=>n+(n==='1'?' card':' cards')],[/^(\d+) target$/,(m,n)=>n+(n==='1'?' goal':' goals')],
 [/^(\d+) hari lagi$/,(m,n)=>n+(n==='1'?' day left':' days left')],[/^(\d+) bulan lagi$/,(m,n)=>'in '+n+(n==='1'?' month':' months')],
 [/^tgl (\d+)$/,(m,n)=>'day '+n],[/^(\S+%) terpakai$/,(m,p)=>p+' used'],
 [/^Garis putih = hari ini \((\d+)% bulan berjalan\)$/,(m,p)=>'White line = today ('+p+'% of the month)'],
 [/^Lewat (Rp.*)$/,(m,a)=>'Over by '+a],[/^Sisa (Rp.*)$/,(m,a)=>a+' left'],[/^Kurang (Rp.*)$/,(m,a)=>a+' to go'],[/^Sisihkan (Rp.*)\/bulan$/,(m,a)=>'Save '+a+'/month'],
 [/^Tenggat (\S+ \d{4})$/,(m,d)=>'Due '+d],[/^dari (.+)$/,(m,a)=>'of '+a],[/^bulan ini ([+−].*)$/,(m,a)=>'this month '+a],
 [/^Saran (.+)$/,(m,a)=>'Suggested '+a],[/^Semua (.+)$/,(m,a)=>'All '+a],[/^Hapus (.+)\?$/,(m,a)=>'Delete '+a+'?'],
 [/^Buka (.+)$/,(m,a)=>'Open '+a],[/^Filter (.+)$/,(m,a)=>'Filter '+trc(a)],[/^Detail (.+)$/,(m,a)=>a+' details'],[/^Warna (.+)$/,(m,a)=>'Color '+a],[/^Edit (.+)$/,(m,a)=>'Edit '+trc(a)],
 [/^Tema tampilan: (.+)$/,(m,a)=>'Theme: '+trc(a)],[/^Tidak ada di daftar, "(.+)" akan dipakai sebagai nama bank\.$/,(m,a)=>'Not in the list. "'+a+'" will be used as the bank name.'],
 [/^Nabung ke (.+)$/,(m,a)=>'Save to '+trc(a)],[/^Ambil dari (.+)$/,(m,a)=>'Withdraw from '+trc(a)],[/^Nabung (.+)$/,(m,a)=>'Saved to '+trc(a)],
 [/^Belum ada kategori buatan sendiri untuk (pemasukan|pengeluaran)\.$/,(m,a)=>'No custom '+(a==='pemasukan'?'income':'expense')+' categories yet.'],
 [/^Belum ada (kartu debit|kartu kredit|e-wallet)\.$/,(m,a)=>'No '+({'kartu debit':'debit cards','kartu kredit':'credit cards','e-wallet':'e-wallets'})[a]+' yet.'],
 [/^Kategori (.+) ditambahkan$/,(m,a)=>'Category '+a+' added'],[/^(.+) dihapus, (\d+) transaksi dipindah ke (.+)$/,(m,a,n,c)=>a+' deleted, '+n+' transactions moved to '+trc(c)],
 [/^Target dihapus, (Rp.+) kembali ke kartu$/,(m,a)=>'Goal deleted, '+a+' returned to the card'],[/^Target (.+) tercapai!$/,(m,a)=>'Goal '+trc(a)+' reached!'],
 [/^⚠ Anggaran (.+) terlewati \((\d+)%\)$/,(m,a,p)=>'⚠ '+trc(a)+' budget exceeded ('+p+'%)'],[/^⚠ Anggaran (.+) sudah (\d+)%$/,(m,a,p)=>'⚠ '+trc(a)+' budget at '+p+'%'],
 [/^Melebihi uang yang terkumpul \((.+)\)\.$/,(m,a)=>'More than the saved amount ('+a+').'],[/^(.+) dihapus$/,(m,a)=>trc(a)+' deleted'],
 [/^(.+) (\d+%)$/,(m,a,p)=>EX[a]?EX[a]+' '+p:m]
];
function trc(c){if(EX[c]!=null)return EX[c];if(c.startsWith('· '))return'· '+trc(c.slice(2));for(const[r,f]of RX){const m=c.match(r);if(m){const o=f(...m);if(o!==c)return o}}
  if(c.includes(' · '))return c.split(' · ').map(trc).join(' · ');if(c.includes(', ')&&c.includes('%'))return c.split(', ').map(trc).join(', ');return c}
function trs(s,el){const core=s.trim();if(!core)return s;let o;if(el&&CTX[core]&&el.closest('.tabs,h1'))o=CTX[core];else if(el&&core==='Pengeluaran'&&el.closest('.seg'))o='Expense';else o=trc(core);if(o===core)return s;return s.replace(core,o)}
const ORIG=new WeakMap(),ORIGA=new WeakMap();const TA=['placeholder','aria-label','title'];
function trNode(n){if(n.nodeType===3){const p=n.parentElement;if(!p||p.closest('script,style,[data-notr],input,textarea'))return;const v=n.nodeValue,o=trs(v,p);if(o!==v){if(!ORIG.has(n))ORIG.set(n,v);n.nodeValue=o}return}
  if(n.nodeType!==1)return;if(n.matches('script,style'))return;
  const els=[n,...n.querySelectorAll('[placeholder],[aria-label],[title]')];for(const e of els)for(const a of TA){const v=e.getAttribute&&e.getAttribute(a);if(!v)continue;const o=trs(v,e);if(o!==v){const m=ORIGA.get(e)||{};if(!(a in m))m[a]=v;ORIGA.set(e,m);e.setAttribute(a,o)}}
  const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode())trNode(t)}
let trMO=null;
function startTr(){if(trMO)return;trNode(document.body);trMO=new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList')m.addedNodes.forEach(trNode);else if(m.type==='characterData')trNode(m.target);else if(m.type==='attributes'&&TA.includes(m.attributeName))trNode(m.target)}});trMO.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:TA})}
function stopTr(){if(!trMO)return;trMO.disconnect();trMO=null;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode())if(ORIG.has(t)){t.nodeValue=ORIG.get(t);ORIG.delete(t)}
  document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(e=>{const m=ORIGA.get(e);if(m){for(const a in m)e.setAttribute(a,m[a]);ORIGA.delete(e)}})}
function applyLang(){const en=S.lang==='en';BULAN.splice(0,12,...(en?BULAN_EN:BULAN_ID));HARI.splice(0,7,...(en?HARI_EN:HARI_ID));document.documentElement.lang=en?'en':'id';if(en)startTr();else stopTr()}
function ini(n){return String(S.lang==='en'&&EX[n]||n).slice(0,2)}
function setLang(l){S.lang=l==='en'?'en':'';save();applyLang();render()}
/* ---------- motion ---------- */
const motionOK=()=>true;
const EASE='cubic-bezier(.2,.8,.2,1)';
const tabsEl=document.querySelector('.tabs'),ind=tabsEl.querySelector('.tind');
/* pull-down card stack: cards follow the finger and spring back */
function bindStack(){const st=app.querySelector('.stack');if(!st)return;const slots=[...st.querySelectorAll('.slot')];const n=slots.length;const below=[...app.querySelectorAll('.stack ~ *')];
  let pid=null,y0=0,x0=0,dragging=false,dir=0,suppress=false,raf=0,cur=0;
  const rub=d=>d>0?d*.5/(1+d/380):d*.25/(1+(-d)/300);
  let wd=0;const watch=()=>{clearTimeout(wd);wd=setTimeout(()=>{if(pid===null&&!dragging&&cur)place(0,true)},1200)};
  const place=(r,spring)=>{cur=r;watch();const tr=spring?'transform .7s cubic-bezier(.22,1.5,.4,1)':'none';const step=n>1?Math.min(.3,.9/(n-1)):0;let last=0;
    slots.forEach((el,i)=>{const t=r>0?r*(1-step*(n-1-i)):r*(.6+.4*(n>1?i/(n-1):1));last=t;el.style.transition=tr;el.style.transform=Math.abs(t)<.5?'':`translateY(${t.toFixed(1)}px)`});
    below.forEach(el=>{el.style.transition=tr;el.style.transform=Math.abs(last)<.5?'':`translateY(${last.toFixed(1)}px)`})};
  const pullable=()=>st.classList.toggle('pull',app.scrollTop<=0);pullable();
  if(app._stackScroll)app.removeEventListener('scroll',app._stackScroll);app._stackScroll=pullable;app.addEventListener('scroll',pullable,{passive:true});
  st.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;pid=e.pointerId;y0=e.clientY;x0=e.clientX;dragging=false;dir=0});
  st.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;const dy=e.clientY-y0,dx=e.clientX-x0;
    if(!dragging){if(Math.abs(dy)<6||Math.abs(dy)<Math.abs(dx))return;if(app.scrollTop>0&&dy>0){pid=null;return}dragging=true;dir=dy>0?1:-1;try{st.setPointerCapture(pid)}catch(_){}}
    if(dir<0&&app.scrollTop>=0&&dy<0&&st.classList.contains('pull')&&app.scrollHeight>app.clientHeight+4){app.scrollTop=Math.max(0,-dy);return}
    cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>place(rub(dy),false))});
  const end=e=>{if(e&&pid!==null&&e.pointerId!==pid)return;pid=null;cancelAnimationFrame(raf);if(dragging||cur){if(dragging){suppress=true;setTimeout(()=>suppress=false,60)}place(0,true)}dragging=false};
  st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
  const fin=()=>end(null);st.addEventListener('touchend',fin,{passive:true});st.addEventListener('touchcancel',fin,{passive:true});
  if(app._stackReset){document.removeEventListener('visibilitychange',app._stackReset);removeEventListener('pointerup',app._stackUp,true);removeEventListener('blur',app._stackUp)}
  app._stackReset=()=>{if(document.hidden)fin()};app._stackUp=()=>{if(pid!==null||dragging||cur)setTimeout(fin,0)};
  document.addEventListener('visibilitychange',app._stackReset);addEventListener('pointerup',app._stackUp,true);addEventListener('blur',app._stackUp);
  st.addEventListener('click',e=>{if(suppress){e.stopPropagation();e.preventDefault();suppress=false}},true);
}
function fitTabs(){const L=[...tabsEl.querySelectorAll('.tl')];if(!L.length)return;tabsEl.style.setProperty('--tfs','11px');let k=1;
  for(const l of L){const b=l.parentElement,room=b.clientWidth-18,w=Math.ceil(l.getBoundingClientRect().width);if(w>room&&w>0)k=Math.min(k,room/w)}
  const fs=Math.max(8.5,Math.floor(11*k*4)/4);tabsEl.style.setProperty('--tfs',fs+'px')}
function moveInd(){fitTabs();const b=tabsEl.querySelector('[aria-current=page]');if(!b){ind.style.width='0';return}const tr=tabsEl.getBoundingClientRect(),br=b.getBoundingClientRect();
  if(!motionOK())ind.classList.add('noanim');ind.style.width=br.width+'px';ind.style.transform=`translateX(${br.left-tr.left}px)`;
  if(ind.classList.contains('noanim')&&motionOK())requestAnimationFrame(()=>requestAnimationFrame(()=>ind.classList.remove('noanim')))}
function fitScreen(){document.documentElement.style.setProperty('--gap','0px')}
fitScreen();
addEventListener('resize',()=>{fitScreen();ind.classList.add('noanim');moveInd()});
try{document.fonts&&document.fonts.ready.then(()=>{ind.classList.add('noanim');moveInd()})}catch(e){}
addEventListener('orientationchange',()=>setTimeout(()=>{fitScreen();moveInd()},300));
function countUp(el,dur,delay){const raw=el.textContent;const m=raw.match(/^([−+-]?)Rp\s?([\d.]+)$/);let pre,suf,target,fmt;
  if(m){target=Number(m[2].replace(/\./g,''));pre=m[1]+'Rp\u00a0';suf='';fmt=v=>Math.round(v).toLocaleString('id-ID')}
  else{const p=raw.match(/^(\d+)%$/);if(!p)return;target=+p[1];pre='';suf='%';fmt=v=>Math.round(v)}
  if(!target)return;const t0=performance.now()+(delay||0);el.textContent=pre+fmt(0)+suf;
  const step=n=>{const k=Math.min(1,Math.max(0,(n-t0)/dur));const e=1-Math.pow(1-k,3);el.textContent=pre+fmt(target*e)+suf;if(k<1)requestAnimationFrame(step);else el.textContent=raw};requestAnimationFrame(step)}
function animIn(root,base=0){if(!motionOK()||!root)return;
  if(!S.hide)root.querySelectorAll('.big.num,.tot b.num,.goal .rg b').forEach((el,i)=>countUp(el,800,base+i*40));
  root.querySelectorAll('.pbar i,.bc .bar i,.cat .bar i,.meter i').forEach((el,i)=>el.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:800,delay:base+120+Math.min(i,10)*45,easing:EASE,fill:'backwards'}));
  root.querySelectorAll('.ring path[data-c]').forEach((p,i)=>{let L=0;try{L=p.getTotalLength()}catch(e){}if(!L)return;p.style.strokeDasharray=L+' '+(L+60);p.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:700,delay:base+i*90,easing:EASE,fill:'backwards'}).onfinish=()=>{p.style.strokeDasharray=''}});
  root.querySelectorAll('.ring circle[data-c]').forEach((c,i)=>c.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,transform:'scale(1)'}],{duration:400,delay:base+300+i*90,easing:EASE,fill:'backwards',transformOrigin:'center'}));
  root.querySelectorAll('.goal .rg circle:last-of-type').forEach((c,i)=>{const d=c.getAttribute('stroke-dasharray');if(!d)return;const C=d.split(' ')[1];c.animate([{strokeDasharray:'0 '+C},{strokeDasharray:d}],{duration:900,delay:base+150+i*80,easing:EASE,fill:'backwards'})});
  const tl=root.querySelector('#trend path[stroke-width="3"]');if(tl){let L=0;try{L=tl.getTotalLength()}catch(e){}if(L){tl.style.strokeDasharray=L;tl.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:900,delay:base+200,easing:EASE,fill:'backwards'}).onfinish=()=>{tl.style.strokeDasharray=''}}}
  [...root.querySelectorAll('.box,.hero,.ghero,.grp,.goal,.warn,.sum>.box')].slice(0,12).forEach((el,i)=>el.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:480,delay:base+i*45,easing:EASE,fill:'backwards'}))}
/* ---------- Rekap (story style) ---------- */
const T=(id,en)=>S.lang==='en'?en:id;
const WBG=[['linear-gradient(160deg,#6d28d9,#1e1b4b)','#a78bfa','#f472b6'],['linear-gradient(160deg,#ff5a36,#9f1239)','#fdba74','#fb7185'],['linear-gradient(160deg,#0ea5e9,#1e3a8a)','#67e8f9','#818cf8'],['linear-gradient(160deg,#d9f99d,#4d7c0f)','#fef08a','#bef264',1],['linear-gradient(160deg,#fbbf24,#c2410c)','#fde68a','#f97316',1],['linear-gradient(160deg,#2dd4bf,#134e4a)','#99f6e4','#38bdf8'],['linear-gradient(160deg,#f472b6,#701a75)','#f9a8d4','#c084fc'],['linear-gradient(160deg,#1f2937,#030712)','#6366f1','#10b981'],['linear-gradient(160deg,#a3e635,#14532d)','#d9f99d','#4ade80',1],['linear-gradient(160deg,#fb7185,#7c2d12)','#fecdd3','#fdba74']];
const dShort=s=>{const d=pd(s);return d.getDate()+' '+BULAN[d.getMonth()].slice(0,3)+' '+d.getFullYear()};
function recapData(a,b){const end=b>ds(today)?ds(today):b;const rows=S.tx.filter(t=>t.date>=a&&t.date<=b);const first=S.tx.reduce((x,t)=>t.date<x?t.date:x,end);const a0=first>a?first:a;
  const out=rows.filter(t=>t.type==='out'),inc=rows.filter(t=>t.type==='in');const sum=l=>l.reduce((x,t)=>x+t.amt,0);
  const totOut=sum(out),totIn=sum(inc);const days=Math.max(1,Math.round((pd(end)-pd(a0))/864e5)+1);
  const byCat={};for(const t of out)byCat[t.cat]=(byCat[t.cat]||0)+t.amt;const cats=Object.entries(byCat).filter(([c])=>CATS[c]).sort((x,y)=>y[1]-x[1]);
  const mer={};for(const t of out){const k=nkey(t.note);if(!k)continue;(mer[k]??={n:t.note,c:0,s:0,cat:t.cat});mer[k].c++;mer[k].s+=t.amt}
  const mers=Object.values(mer).sort((x,y)=>y.c-x.c||y.s-x.s);
  const byM={};for(const t of out){const k=t.date.slice(0,7);byM[k]=(byM[k]||0)+t.amt}
  const months=[];{let d=pd(a0.slice(0,7)+'-01');const e=pd(end);while(d<=e&&months.length<60){const k=mk(d);months.push([k,byM[k]||0]);d=new Date(d.getFullYear(),d.getMonth()+1,1)}}
  const byDay={};for(const t of out)byDay[t.date]=(byDay[t.date]||0)+t.amt;const topDay=Object.entries(byDay).sort((x,y)=>y[1]-x[1])[0];
  const wd=Array(7).fill(0);for(const t of out)wd[pd(t.date).getDay()]+=t.amt;
  const big=out.slice().sort((x,y)=>y.amt-x.amt)[0];
  const cu={};for(const t of rows)if(t.type==='out'||t.type==='in')cu[t.card]=(cu[t.card]||0)+1;const topCard=Object.entries(cu).sort((x,y)=>y[1]-x[1])[0];
  const svNet=rows.reduce((x,t)=>x+(t.type==='sv'?t.amt:t.type==='sw'?-t.amt:0),0);const reached=(S.goals||[]).filter(g=>saved(g)>=g.target);
  let bud=null;if(S.budget?.total){const full=months.filter(([k,v])=>k<mk(today)&&v>0);if(full.length){bud={n:full.length,ok:full.filter(([,v])=>v<=S.budget.total).length}}}
  const mid=new Date((pd(a0).getTime()+pd(end).getTime())/2);const h1=out.filter(t=>pd(t.date)<=mid).reduce((x,t)=>x+t.amt,0),h2=totOut-h1;
  return{a,b,end,rows,out,inc,totOut,totIn,days,cats,mers,months,topDay,wd,big,topCard,svNet,reached,bud,h1,h2}}
function wrapSlides(R,label){const S1=[];const pct=(x,y)=>y?Math.round(x/y*100):0;const add=(html,i)=>S1.push({html,bg:WBG[i%WBG.length]});
  const bl=(n,c)=>`<div class="rw w-in"><span class="ix">${n}</span><span class="nm">${esc(c[0])}</span><span class="num">${c[1]}</span><span class="bar w-bar"><i style="width:${c[2]}%"></i></span></div>`;
  add(`<div class="k w-in">${T('Rekap keuanganmu','Your money recap')}</div><div class="hgt w-in">${esc(label)}</div><p class="p w-in">${T(`${R.rows.length} catatan dalam ${R.days} hari. Siap lihat ke mana uangmu pergi?`,`${R.rows.length} entries over ${R.days} days. Ready to see where your money went?`)}</p><p class="p w-in" style="opacity:.7;font-size:14px">${T('Ketuk untuk lanjut','Tap to continue')}</p>`,0);
  add(`<div class="k w-in">${T('Total pengeluaran','Total spending')}</div><div class="hgt w-in w-num">${rp(R.totOut)}</div><p class="p w-in">${T(`dari ${R.out.length} transaksi, rata-rata`,`across ${R.out.length} transactions, averaging`)} <b class="num">${rp(R.totOut/R.days)}</b> ${T('per hari','a day')}.</p>`,1);
  if(R.totIn){const sv=R.totIn-R.totOut,r=pct(Math.max(0,sv),R.totIn);
    add(`<div class="k w-in">${T('Pemasukan','Income')}</div><div class="h2 w-in w-num">${rp(R.totIn)}</div><div class="k w-in" style="margin-top:14px">${sv>=0?T('Yang tersisa','What was left'):T('Kelebihan belanja','Overspent by')}</div><div class="hgt w-in w-num">${rp(Math.abs(sv))}</div><p class="p w-in">${sv>=0?T(`Kamu menyisihkan <b>${r}%</b> dari pemasukan.`,`You kept <b>${r}%</b> of your income.`):T('Pengeluaran lebih besar dari pemasukan di periode ini.','You spent more than you earned this period.')}</p>`,2)}
  if(R.cats.length){const top=R.cats[0],cn=c=>(S.lang==='en'&&EX[CATS[c][0]])||CATS[c][0];
    add(`<div class="k w-in">${T('Kategori nomor satu','Top category')}</div><div class="hgt w-in">${esc(cn(top[0]))}</div><p class="p w-in"><b class="w-num">${pct(top[1],R.totOut)}%</b> ${T('uangmu habis di sini','of your spending went here')} · <span class="num">${rp(top[1])}</span></p><div class="rows" style="margin-top:10px">${R.cats.slice(0,5).map(([c,v],k)=>bl(k+1,[cn(c),sh(v),pct(v,R.cats[0][1])])).join('')}</div>`,3)}
  if(R.mers.length){const m=R.mers[0];
    add(`<div class="k w-in">${T('Tempat favoritmu','Your favourite spot')}</div><div class="hgt w-in" style="font-size:clamp(34px,10vw,54px)">${esc(m.n)}</div><p class="p w-in"><b>${m.c}× </b>${T('dikunjungi','visits')} · <span class="num">${rp(m.s)}</span></p>${R.mers.length>1?`<div class="rows" style="margin-top:10px">${R.mers.slice(0,4).map((x,k)=>bl(k+1,[x.n,x.c+'×',pct(x.c,m.c)])).join('')}</div>`:''}`,4)}
  const ms=R.months;if(ms.length>=2){const mx=Math.max(...ms.map(x=>x[1]),1);const hi=ms.reduce((p,c)=>c[1]>p[1]?c:p);const lo=ms.filter(x=>x[1]>0).reduce((p,c)=>c[1]<p[1]?c:p,hi);const mn=k=>BULAN[+k.slice(5)-1];
    add(`<div class="k w-in">${T('Bulan paling boros','Biggest month')}</div><div class="hgt w-in">${mn(hi[0])}</div><p class="p w-in"><span class="num">${rp(hi[1])}</span>${lo!==hi?` · ${T('paling hemat','lightest')}: <b>${mn(lo[0])}</b> <span class="num">${sh(lo[1])}</span>`:''}</p><div class="cols w-in">${ms.slice(-12).map(([k,v])=>`<div class="${k===hi[0]?'hi':''}"><i style="height:${Math.max(3,v/mx*100)}%"></i><small>${mn(k).slice(0,3)}</small></div>`).join('')}</div>`,5)}
  else if(R.topDay){add(`<div class="k w-in">${T('Hari paling boros','Biggest day')}</div><div class="hgt w-in" style="font-size:clamp(34px,10vw,54px)">${dShort(R.topDay[0])}</div><p class="p w-in">${T('Hari itu kamu belanja','You spent')} <b class="num">${rp(R.topDay[1])}</b>${S.lang==='en'?' that day':''}.</p>`,5)}
  if(R.out.length>=3){const mx=Math.max(...R.wd,1),hi=R.wd.indexOf(Math.max(...R.wd));const order=[1,2,3,4,5,6,0];
    add(`<div class="k w-in">${T('Hari belanja favorit','Your spendiest weekday')}</div><div class="hgt w-in">${HARI[hi]}</div><p class="p w-in">${T('Total di hari ini','Total on this day')}: <span class="num">${rp(R.wd[hi])}</span></p><div class="cols w-in">${order.map(d=>`<div class="${d===hi?'hi':''}"><i style="height:${Math.max(3,R.wd[d]/mx*100)}%"></i><small>${HARI[d].slice(0,3)}</small></div>`).join('')}</div>`,6)}
  if(R.big){const b=R.big,cn=(S.lang==='en'&&EX[(CATS[b.cat]||CATS.lainnya)[0]])||(CATS[b.cat]||CATS.lainnya)[0];
    add(`<div class="k w-in">${T('Transaksi terbesar','Biggest purchase')}</div><div class="hgt w-in w-num">${rp(b.amt)}</div><p class="p w-in"><b>${esc(b.note||cn)}</b><br>${esc(cn)} · ${dShort(b.date)}</p>`,7)}
  if(R.topCard&&card(R.topCard[0])){const c=card(R.topCard[0]);
    add(`<div class="k w-in">${T('Paling sering dipakai','Most used')}</div><div class="h2 w-in">${esc(c.bank+' '+c.name)}</div><p class="p w-in">${R.topCard[1]} ${T('transaksi','transactions')}</p><div class="w-in" style="max-width:320px;transform:rotate(-4deg);margin-top:8px">${face(c)}</div>`,8)}
  if(R.svNet>0||R.reached.length){add(`<div class="k w-in">${T('Ditabung ke target','Saved toward goals')}</div><div class="hgt w-in w-num">${rp(Math.max(0,R.svNet))}</div><p class="p w-in">${R.reached.length?T(`${R.reached.length} target tercapai: `,`${R.reached.length} goal(s) reached: `)+R.reached.map(g=>'<b>'+esc(g.name)+'</b>').join(', '):T('Terus sisihkan sedikit demi sedikit.','Keep setting a little aside.')}</p>`,9)}
  if(R.bud&&R.bud.n>=1){add(`<div class="k w-in">${T('Disiplin anggaran','Budget discipline')}</div><div class="hgt w-in">${R.bud.ok}/${R.bud.n}</div><p class="p w-in">${T(`bulan pengeluaranmu tetap di bawah anggaran ${sh(S.budget.total)}.`,`months you stayed under your ${sh(S.budget.total)} budget.`)}</p>`,0)}
  const ch=R.h1?Math.round((R.h2-R.h1)/R.h1*100):0;const sv=R.totIn-R.totOut,r=R.totIn?Math.round(Math.max(0,sv)/R.totIn*100):0;
  const line=R.totIn&&sv<0?T('Pengeluaran melebihi pemasukan. Periode berikutnya, coba atur anggaran per kategori.','Spending beat income. Next period, try setting category budgets.'):r>=20?T(`Periode yang hemat! Kamu menyisihkan ${r}% pemasukan.`,`A thrifty stretch! You kept ${r}% of your income.`):ch<=-10?T(`Pengeluaranmu turun ${-ch}% di paruh kedua periode.`,`Your spending dropped ${-ch}% in the second half.`):ch>=10?T(`Pengeluaranmu naik ${ch}% di paruh kedua periode.`,`Your spending rose ${ch}% in the second half.`):T('Pengeluaranmu cukup stabil sepanjang periode.','Your spending stayed fairly steady.');
  const topC=R.cats[0]?((S.lang==='en'&&EX[CATS[R.cats[0][0]][0]])||CATS[R.cats[0][0]][0]):'–';
  add(`<div class="k w-in">${esc(label)}</div><div class="h2 w-in">${line}</div><div class="grid2 w-in" style="margin-top:6px"><div class="tile"><small>${T('Keluar','Spent')}</small><b class="num">${sh(R.totOut)}</b></div><div class="tile"><small>${T('Masuk','Income')}</small><b class="num">${sh(R.totIn)}</b></div><div class="tile"><small>${T('Kategori teratas','Top category')}</small><b>${esc(topC)}</b></div><div class="tile"><small>${T('Transaksi','Transactions')}</small><b>${R.rows.length}</b></div></div><div class="act w-in" style="grid-template-columns:1fr 1fr;margin-top:12px"><button class="go wbtn" data-wagain>${T('Ulangi','Replay')}</button><button class="go wbtn" data-wclose style="background:#fff;color:#111">${T('Selesai','Done')}</button></div><p class="p w-in" style="font-size:13px;opacity:.7">${T('Screenshot untuk dibagikan','Screenshot to share')}</p>`,7);
  return S1}
function openWrap(a,b,label){const R=recapData(a,b);const sl=wrapSlides(R,label);const n=sl.length;const DUR=6500;let i=0,timer=null,t0=0,left=DUR,down=null,closed=false;
  const el=document.createElement('div');el.className='wrap';el.setAttribute('role','dialog');el.setAttribute('aria-label',T('Rekap','Recap')+' '+label);
  el.innerHTML=`<div class="bg"></div><div class="bl b1"></div><div class="bl b2"></div><div class="prog">${sl.map(()=>'<i><b></b></i>').join('')}</div><button class="wx" aria-label="${T('Tutup','Close')}">${IC.x}</button><div class="stage"></div>`;
  document.body.appendChild(el);el.style.setProperty('--dur',DUR+'ms');
  const bg=el.querySelector('.bg'),b1=el.querySelector('.b1'),b2=el.querySelector('.b2'),stage=el.querySelector('.stage'),bars=[...el.querySelectorAll('.prog i')];
  const sched=()=>{clearTimeout(timer);t0=performance.now();timer=setTimeout(()=>{if(i<n-1)show(i+1,1)},left)};
  const pause=()=>{if(el.classList.contains('paused'))return;clearTimeout(timer);left-=performance.now()-t0;el.classList.add('paused')};
  const resume=()=>{if(!el.classList.contains('paused'))return;el.classList.remove('paused');if(i<n-1||left>0)sched()};
  function show(k,dir){i=k;left=DUR;const s=sl[k];bg.style.background=s.bg[0];b1.style.background=s.bg[1];b2.style.background=s.bg[2];el.classList.toggle('lt',!!s.bg[3]);el.classList.remove('paused');
    bars.forEach((x,j)=>{x.className=j<k?'done':'';});void el.offsetWidth;bars[k].className='cur';
    const sec=document.createElement('section');sec.className='sl';sec.innerHTML=s.html;
    for(const old of [...stage.children]){if(old._out){old.remove();continue}old._out=1;old.style.pointerEvents='none';old.animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${(dir||1)*-40}px) scale(.96)`}],{duration:260,easing:'ease-in',fill:'forwards'}).onfinish=()=>old.remove()}
    stage.appendChild(sec);
    sec.querySelectorAll('.hgt,.h2').forEach(h=>{if(h.classList.contains('h2')&&!h.classList.contains('w-num'))return;h.style.whiteSpace='nowrap';let f=parseFloat(getComputedStyle(h).fontSize);let g=0;while(h.scrollWidth>h.clientWidth+1&&f>20&&g++<40){f-=2;h.style.fontSize=f+'px'}if(h.scrollWidth>h.clientWidth+1)h.style.whiteSpace=''});
    sec.querySelectorAll('.w-in').forEach((x,j)=>x.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:620,delay:120+j*110,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
    if(!S.hide)sec.querySelectorAll('.w-num').forEach((x,j)=>countUp(x,1100,250+j*120));
    sec.querySelectorAll('.w-bar i').forEach((x,j)=>x.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:900,delay:450+j*120,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
    sec.querySelectorAll('.cols i').forEach((x,j)=>x.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:800,delay:350+j*60,easing:'cubic-bezier(.2,.9,.25,1)',fill:'backwards'}));
    if(k<n-1)sched();else clearTimeout(timer)}
  function close(){if(closed)return;closed=true;clearTimeout(timer);removeEventListener('keydown',kd);el.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(60px) scale(.96)'}],{duration:260,easing:'ease-in'}).onfinish=()=>el.remove()}
  const kd=e=>{if(e.key==='Escape')close();else if(e.key==='ArrowRight'&&i<n-1)show(i+1,1);else if(e.key==='ArrowLeft'&&i>0)show(i-1,-1)};addEventListener('keydown',kd);
  el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;down={x:e.clientX,y:e.clientY,t:performance.now()};pause()});
  el.addEventListener('pointerup',e=>{if(e.target.closest('button')){return}if(!down)return;const dy=e.clientY-down.y,dx=e.clientX-down.x,dt=performance.now()-down.t;const x=down.x;down=null;
    if(dy>90&&Math.abs(dy)>Math.abs(dx))return close();
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)){if(dx<0&&i<n-1)return show(i+1,1);if(dx>0&&i>0)return show(i-1,-1);return resume()}
    if(dt<280){if(x<innerWidth*.3){if(i>0)return show(i-1,-1);return show(0,-1)}if(i<n-1)return show(i+1,1)}
    resume()});
  el.addEventListener('pointercancel',()=>{down=null;resume()});
  el.addEventListener('click',e=>{if(e.target.closest('.wx,[data-wclose]'))close();else if(e.target.closest('[data-wagain]'))show(0,-1)});
  el.animate([{opacity:0,transform:'scale(1.04)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});
  show(0,1)}
function recapCard(){const m=today.getMonth(),y=today.getFullYear();const hot=m===11||m===0;const yy=m===0?y-1:y;
  return`<button class="rcard${hot?' hot':''}" id="openRecap"><span><b>${hot?T('Rekap '+yy,yy+' Recap'):T('Rekap keuangan','Money recap')}</b><small>${T('Ringkasan ala cerita untuk bulan, tahun, atau tanggal pilihanmu','A story-style summary for any month, year or dates')}</small></span><span class="ra">›</span></button>`}
function recapSheet(){const m=today.getMonth(),y=today.getFullYear();
  const first=S.tx.reduce((x,t)=>t.date<x?t.date:x,ds(today));const fm=pd(first.slice(0,7)+'-01');
  const months=[];{let d=new Date(y,m,1);while(d>=fm&&months.length<120){months.push(mk(d));d=new Date(d.getFullYear(),d.getMonth()-1,1)}}if(!months.length)months.push(mk(today));
  const years=[];for(let k=y;k>=fm.getFullYear();k--)years.push(k);
  const plist=[];{let p=periodOf(today);const f0=pd(first);while(plist.length<120){plist.push(p);if(p.s<=f0)break;p=periodShift(p,-1)}}let pv=plist[0].a;
  let mode=PS()>1?'p':m===11?'y':m===0?'y':'m',mv=months[0],yv=m===0?Math.max(y-1,years[years.length-1]):y,da=first,db=ds(today);
  const range=()=>{if(mode==='p'){const q=plist.find(x=>x.a===pv)||plist[0];return[q.a,q.b,pLabel(q)]}if(mode==='m'){const[yy,mm]=mv.split('-').map(Number);return[mv+'-01',ds(new Date(yy,mm,0)),BULAN[mm-1]+' '+yy]}
    if(mode==='y')return[yv+'-01-01',yv+'-12-31',String(yv)];const a=da<=db?da:db,b=da<=db?db:da;return[a,b,dShort(a)+' – '+dShort(b)]};
  const draw=()=>{const[a,b,l]=range();const rows=S.tx.filter(t=>t.date>=a&&t.date<=b);const out=rows.filter(t=>t.type==='out').reduce((x,t)=>x+t.amt,0);
    sheet.innerHTML=`<div class="grab"></div><h3>${T('Rekap keuangan','Money recap')}</h3>
    <div class="seg" id="rcM" style="margin-bottom:12px">${PS()>1?`<button data-rm="p" aria-pressed="${mode==='p'}">${T('Periode gaji','Pay period')}</button>`:''}<button data-rm="m" aria-pressed="${mode==='m'}">${T('Bulan','Month')}</button><button data-rm="y" aria-pressed="${mode==='y'}">${T('Tahun','Year')}</button><button data-rm="r" aria-pressed="${mode==='r'}">${T('Rentang tanggal','Date range')}</button></div>
    ${mode==='p'?`<div class="f"><select id="rcPv" aria-label="${T('Pilih periode','Choose period')}">${plist.map(x=>`<option value="${x.a}" ${x.a===pv?'selected':''}>${esc(pLabel(x))}</option>`).join('')}</select></div>`:''}
    ${mode==='m'?`<div class="f"><label for="rcMv">${T('Pilih bulan','Choose month')}</label><select id="rcMv">${months.map(k=>`<option value="${k}" ${k===mv?'selected':''}>${BULAN[+k.slice(5)-1]} ${k.slice(0,4)}</option>`).join('')}</select></div>`:''}
    ${mode==='y'?`<div class="f"><label for="rcYv">${T('Pilih tahun','Choose year')}</label><select id="rcYv">${years.map(k=>`<option value="${k}" ${k==yv?'selected':''}>${k}</option>`).join('')}</select></div>`:''}
    ${mode==='r'?`<div class="row2"><div class="f"><label for="rcA">${T('Dari','From')}</label><input type="date" id="rcA" value="${da}" max="${ds(today)}"></div><div class="f"><label for="rcB">${T('Sampai','To')}</label><input type="date" id="rcB" value="${db}" max="${ds(today)}"></div></div>`:''}
    <div class="grp" style="margin:4px 0 14px"><div class="kv" style="margin:10px 0"><span>${T('Periode','Period')}</span><span></span><span>${esc(l)}</span><span>${T('Transaksi','Transactions')}</span><span></span><span class="num">${rows.length}</span><span>${T('Total keluar','Total spent')}</span><span></span><span class="num">${rp(out)}</span></div></div>
    <div class="err" id="rcE"></div><button class="go" id="rcGo" ${rows.length?'':'disabled style="opacity:.45"'}>${T('Mulai rekap','Start recap')}</button>${rows.length?'':`<p class="note" style="margin-top:8px">${T('Belum ada transaksi di periode ini.','No transactions in this period.')}</p>`}`;
    const q=x=>sheet.querySelector(x);
    q('#rcM').onclick=e=>{const bt=e.target.closest('[data-rm]');if(bt){mode=bt.dataset.rm;draw()}};
    q('#rcMv')?.addEventListener('change',e=>{mv=e.target.value;draw()});q('#rcPv')?.addEventListener('change',e=>{pv=e.target.value;draw()});q('#rcYv')?.addEventListener('change',e=>{yv=+e.target.value;draw()});
    q('#rcA')?.addEventListener('change',e=>{da=e.target.value||da;draw()});q('#rcB')?.addEventListener('change',e=>{db=e.target.value||db;draw()});
    q('#rcGo').onclick=()=>{const[a,b,l]=range();close();setTimeout(()=>openWrap(a,b,l),240)}};
  draw();scrim.classList.add('open')}
/* ---------- Export: Excel (styled) or CSV ---------- */
let DLNS=null;try{if(window.claude&&typeof window.claude.use==='function')window.claude.use('downloads').then(d=>{DLNS=d}).catch(()=>{})}catch(e){}
async function saveFile(name,data,mime){const blob=data instanceof Blob?data:new Blob([data],{type:mime});
  if(DLNS){try{await DLNS.save({filename:name,data:blob});return'download'}catch(e){return e&&e.code==='declined'?'cancel':'fail'}}
  const tryShare=async()=>{try{const f=new File([blob],name,{type:mime});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});return'shared'}}catch(e){if(e&&e.name==='AbortError')return'cancel'}return null};
  const tryDl=()=>{try{const u=URL.createObjectURL(blob);const a=document.createElement('a');a.href=u;a.download=name;a.rel='noopener';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),8000);return'download'}catch(e){return null}};
  const touch=matchMedia('(pointer:coarse)').matches;return touch?((await tryShare())||tryDl()||'fail'):(tryDl()||(await tryShare())||'fail')}
let EJP=null;const loadExcel=()=>window.ExcelJS?Promise.resolve(window.ExcelJS):(EJP||(EJP=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js';s.onload=()=>window.ExcelJS?res(window.ExcelJS):rej(new Error('load'));s.onerror=()=>{EJP=null;rej(new Error('load'))};document.head.appendChild(s)})));
const XJ=t=>({out:T('Pengeluaran','Expense'),in:T('Pemasukan','Income'),tf:T('Transfer','Transfer'),sv:T('Nabung ke target','Save to goal'),sw:T('Ambil dari target','Withdraw from goal')})[t.type]||t.type;
const XC=k=>{const c=CATS[k];return c?((S.lang==='en'&&EX[c[0]])||c[0]):''};
function exportRows(a,b){return S.tx.filter(t=>t.date>=a&&t.date<=b).sort((x,y)=>x.date.localeCompare(y.date)||0).map(t=>{const g=goal(t.goal);const mv=t.type==='tf'||t.type==='sv'||t.type==='sw';
  return{t,date:t.date,jenis:XJ(t),kat:t.type==='tf'?'':mv?(g?g.name:''):XC(t.cat),note:t.note||'',card:cardName(t.card),ke:t.type==='tf'?cardName(t.to):mv?(g?g.name:''):'',masuk:t.type==='in'?t.amt:0,keluar:t.type==='out'?t.amt:0,pindah:mv?t.amt:0}})}
const fname=l=>('Dompet Harian - '+l).replace(/[^\p{L}\p{N} ._-]+/gu,' ').replace(/\s+/g,' ').trim();
function buildCSV(a,b,sep){const H=[T('Tanggal','Date'),T('Jenis','Type'),T('Kategori','Category'),T('Catatan','Note'),T('Kartu','Card'),T('Ke','To'),T('Masuk','In'),T('Keluar','Out'),T('Pindah dana','Moved')];
  const cell=v=>{if(typeof v==='number')return String(v);v=String(v??'');if(/^[=+\-@]/.test(v))v="'"+v;return new RegExp('["\\n\\r'+sep+']').test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  const rows=exportRows(a,b);return'﻿'+[H.join(sep)].concat(rows.map(r=>[r.date,r.jenis,r.kat,r.note,r.card,r.ke,r.masuk||'',r.keluar||'',r.pindah||''].map(cell).join(sep))).join('\r\n')}
async function buildXLSX(a,b,label){const EJ=await loadExcel();const rows=exportRows(a,b);const wb=new EJ.Workbook();wb.creator='Dompet Harian';wb.created=new Date();
  const INK='FF111114',MUT='FF71717A',LINE='FFE4E4E7',ZEB='FFF7F7F9',GRN='FF047857',RED='FFDC2626',BLU='FF2563EB',GRY='FF64748B';
  const RP='"Rp" #,##0;[Red]-"Rp" #,##0;"–"';const xd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,d))};
  const thin={style:'thin',color:{argb:LINE}};const fill=c=>({type:'pattern',pattern:'solid',fgColor:{argb:c}});
  const totIn=rows.reduce((x,r)=>x+r.masuk,0),totOut=rows.reduce((x,r)=>x+r.keluar,0),svNet=rows.reduce((x,r)=>x+(r.t.type==='sv'?r.t.amt:r.t.type==='sw'?-r.t.amt:0),0);
  /* Summary sheet */
  const ws=wb.addWorksheet(T('Ringkasan','Summary'),{views:[{showGridLines:false}],properties:{tabColor:{argb:'FF7C3AED'}}});
  ws.columns=[{width:3},{width:25},{width:24},{width:24},{width:24},{width:3}];
  ws.mergeCells('B2:E2');Object.assign(ws.getCell('B2'),{value:T('Laporan Keuangan','Financial Report'),font:{name:'Calibri',size:22,bold:true,color:{argb:INK}}});ws.getRow(2).height=34;
  ws.mergeCells('B3:E3');Object.assign(ws.getCell('B3'),{value:'Dompet Harian · '+T('Periode','Period')+': '+label,font:{size:12,color:{argb:MUT}}});
  ws.mergeCells('B4:E4');Object.assign(ws.getCell('B4'),{value:T('Dibuat ','Created ')+today.getDate()+' '+BULAN[today.getMonth()]+' '+today.getFullYear()+' · '+rows.length+' '+T('transaksi','transactions'),font:{size:10,italic:true,color:{argb:MUT}}});
  const kpi=[[T('Pemasukan','Income'),totIn,GRN,'FFECFDF5'],[T('Pengeluaran','Spending'),totOut,RED,'FFFEF2F2'],[T('Selisih','Net'),totIn-totOut,totIn-totOut>=0?GRN:RED,'FFF4F4F5'],[T('Ditabung ke target','Saved to goals'),Math.max(0,svNet),BLU,'FFEFF6FF']];
  kpi.forEach(([l,v,c,bg],i)=>{const col=String.fromCharCode(66+i);const h=ws.getCell(col+'6'),c2=ws.getCell(col+'7');
    Object.assign(h,{value:l,font:{size:10,bold:true,color:{argb:MUT}},fill:fill(bg),alignment:{indent:1,vertical:'bottom'},border:{top:thin,left:thin,right:thin}});
    Object.assign(c2,{value:v,numFmt:RP,font:{size:15,bold:true,color:{argb:c}},fill:fill(bg),alignment:{indent:1,vertical:'top'},border:{bottom:thin,left:thin,right:thin}})});
  ws.getRow(6).height=22;ws.getRow(7).height=30;
  let r=9;const sec=(t)=>{ws.mergeCells(`B${r}:E${r}`);Object.assign(ws.getCell('B'+r),{value:t,font:{size:14,bold:true,color:{argb:INK}}});ws.getRow(r).height=24;r++};
  const head=(arr)=>{arr.forEach((t,i)=>{const c=ws.getCell(r,2+i);Object.assign(c,{value:t,font:{bold:true,color:{argb:'FFFFFFFF'},size:11},fill:fill(INK),alignment:{horizontal:i?'right':'left',vertical:'middle',indent:1}})});ws.getRow(r).height=22;r++};
  /* by category */
  const byC={};for(const x of rows)if(x.keluar)byC[x.t.cat]=(byC[x.t.cat]||0)+x.keluar;const cats=Object.entries(byC).sort((p,q)=>q[1]-p[1]);
  sec(T('Pengeluaran per kategori','Spending by category'));head([T('Kategori','Category'),T('Jumlah','Amount'),T('Porsi','Share'),T('Transaksi','Count')]);const c0=r;
  cats.forEach(([k,v],i)=>{const n=rows.filter(x=>x.keluar&&x.t.cat===k).length;const vals=[XC(k)||k,v,totOut?v/totOut:0,n];vals.forEach((val,j)=>{const c=ws.getCell(r,2+j);c.value=val;c.alignment={horizontal:j?'right':'left',indent:1,vertical:'middle'};c.border={bottom:thin};if(i%2)c.fill=fill(ZEB);if(j===1)c.numFmt=RP;if(j===2)c.numFmt='0%';if(j===0){const col=(CATS[k]||CATS.lainnya)[1].replace('#','FF').toUpperCase();c.font={bold:true,color:{argb:col}}}});ws.getRow(r).height=20;r++});
  if(cats.length){ws.addConditionalFormatting({ref:`D${c0}:D${r-1}`,rules:[{type:'dataBar',minLength:0,maxLength:100,gradient:false,cfvo:[{type:'num',value:0},{type:'num',value:1}],color:{argb:'FFA78BFA'}}]});
    ['B','C','D','E'].forEach((col,j)=>{const c=ws.getCell(col+r);c.value=j===0?T('Total','Total'):j===1?{formula:`SUM(C${c0}:C${r-1})`,result:totOut}:j===2?1:{formula:`SUM(E${c0}:E${r-1})`,result:rows.filter(x=>x.keluar).length};c.font={bold:true};c.border={top:{style:'medium',color:{argb:INK}}};c.alignment={horizontal:j?'right':'left',indent:1};if(j===1)c.numFmt=RP;if(j===2)c.numFmt='0%'});r++}
  else{ws.getCell('B'+r).value=T('Tidak ada pengeluaran.','No spending.');r++}
  /* by month */
  r++;const byM={};for(const x of rows){const k=x.date.slice(0,7);(byM[k]??={i:0,o:0});byM[k].i+=x.masuk;byM[k].o+=x.keluar}const mk2=Object.keys(byM).sort();
  sec(T('Per bulan','By month'));head([T('Bulan','Month'),T('Pemasukan','Income'),T('Pengeluaran','Spending'),T('Selisih','Net')]);const m0=r;
  mk2.forEach((k,i)=>{const v=byM[k];[BULAN[+k.slice(5)-1]+' '+k.slice(0,4),v.i,v.o,{formula:`C${r}-D${r}`,result:v.i-v.o}].forEach((val,j)=>{const c=ws.getCell(r,2+j);c.value=val;c.alignment={horizontal:j?'right':'left',indent:1};c.border={bottom:thin};if(i%2)c.fill=fill(ZEB);if(j)c.numFmt=RP;if(j===1)c.font={color:{argb:GRN}};if(j===2)c.font={color:{argb:RED}};if(j===3)c.font={bold:true}});ws.getRow(r).height=20;r++});
  if(mk2.length>1){['B','C','D','E'].forEach((col,j)=>{const c=ws.getCell(col+r);c.value=j===0?'Total':{formula:`SUM(${col}${m0}:${col}${r-1})`,result:j===1?totIn:j===2?totOut:totIn-totOut};c.font={bold:true};c.border={top:{style:'medium',color:{argb:INK}}};c.alignment={horizontal:j?'right':'left',indent:1};if(j)c.numFmt=RP});r++}
  r++;ws.mergeCells(`B${r}:E${r}`);Object.assign(ws.getCell('B'+r),{value:T('Transfer antarkartu dan tabungan ke target tidak dihitung sebagai pemasukan atau pengeluaran. Rincian ada di lembar Transaksi.','Transfers between cards and saving to goals are not counted as income or spending. See the Transactions sheet for details.'),font:{size:9,italic:true,color:{argb:MUT}},alignment:{wrapText:true}});ws.getRow(r).height=28;
  ws.pageSetup={paperSize:9,orientation:'portrait',fitToPage:true,fitToWidth:1,fitToHeight:0,margins:{left:.5,right:.5,top:.6,bottom:.6,header:.3,footer:.3}};
  /* Transactions sheet */
  const wt=wb.addWorksheet(T('Transaksi','Transactions'),{views:[{state:'frozen',ySplit:1,showGridLines:false}],properties:{tabColor:{argb:'FF111114'}}});
  wt.columns=[{header:T('Tanggal','Date'),key:'d',width:14},{header:T('Jenis','Type'),key:'j',width:18},{header:T('Kategori','Category'),key:'k',width:18},{header:T('Catatan','Note'),key:'n',width:30},{header:T('Kartu','Card'),key:'c',width:24},{header:T('Ke','To'),key:'ke',width:22},{header:T('Masuk','In'),key:'i',width:16},{header:T('Keluar','Out'),key:'o',width:16},{header:T('Pindah dana','Moved'),key:'p',width:16}];
  const hr=wt.getRow(1);hr.height=26;hr.eachCell(c=>{c.font={bold:true,color:{argb:'FFFFFFFF'}};c.fill=fill(INK);c.alignment={vertical:'middle',horizontal:'left',indent:1}});['G','H','I'].forEach(c=>wt.getCell(c+'1').alignment={vertical:'middle',horizontal:'right',indent:1});
  rows.forEach((x,i)=>{const row=wt.addRow({d:xd(x.date),j:x.jenis,k:x.kat,n:x.note,c:x.card,ke:x.ke,i:x.masuk||null,o:x.keluar||null,p:x.pindah||null});row.height=20;
    row.eachCell({includeEmpty:true},(c,n)=>{if(i%2)c.fill=fill(ZEB);c.border={bottom:thin};c.alignment={vertical:'middle',indent:1,horizontal:n>=7?'right':'left'};if(n===1)c.numFmt='dd mmm yyyy';if(n>=7)c.numFmt=RP});
    const jc={out:RED,in:GRN,tf:GRY,sv:BLU,sw:BLU}[x.t.type];row.getCell(2).font={bold:true,color:{argb:jc}};row.getCell(7).font={color:{argb:GRN}};row.getCell(8).font={color:{argb:RED}};row.getCell(9).font={color:{argb:GRY}}});
  const last=rows.length+1;wt.autoFilter={from:'A1',to:{row:last,column:9}};
  const tr=wt.addRow({d:T('Total','Total')});tr.height=24;tr.getCell(7).value={formula:`SUM(G2:G${last})`,result:totIn};tr.getCell(8).value={formula:`SUM(H2:H${last})`,result:totOut};tr.getCell(9).value={formula:`SUM(I2:I${last})`,result:rows.reduce((x,r)=>x+r.pindah,0)};
  tr.eachCell({includeEmpty:true},(c,n)=>{c.font={bold:true,color:{argb:n===7?GRN:n===8?RED:INK}};c.border={top:{style:'medium',color:{argb:INK}}};c.alignment={vertical:'middle',indent:1,horizontal:n>=7?'right':'left'};if(n>=7)c.numFmt=RP});
  wt.pageSetup={paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,printTitlesRow:'1:1'};
  return await wb.xlsx.writeBuffer()}
function exportSheet(){const m=today.getMonth(),y=today.getFullYear();
  const first=S.tx.reduce((x,t)=>t.date<x?t.date:x,ds(today));const fm=pd(first.slice(0,7)+'-01');
  const months=[];{let d=new Date(y,m,1);while(d>=fm&&months.length<120){months.push(mk(d));d=new Date(d.getFullYear(),d.getMonth()-1,1)}}if(!months.length)months.push(mk(today));
  const years=[];for(let k=y;k>=fm.getFullYear();k--)years.push(k);
  const plist=[];{let p=periodOf(today);const f0=pd(first);while(plist.length<120){plist.push(p);if(p.s<=f0)break;p=periodShift(p,-1)}}let pv=plist[0].a;
  let fmt='xlsx',mode=PS()>1?'p':'m',mv=months[0],yv=y,da=first,db=ds(today),sep=S.lang==='en'?',':';',busy=false;
  const range=()=>{if(mode==='p'){const q=plist.find(x=>x.a===pv)||plist[0];return[q.a,q.b,pLabel(q)]}if(mode==='m'){const[yy,mm]=mv.split('-').map(Number);return[mv+'-01',ds(new Date(yy,mm,0)),BULAN[mm-1]+' '+yy]}
    if(mode==='y')return[yv+'-01-01',yv+'-12-31',String(yv)];if(mode==='all')return['0000-00-00','9999-12-31',T('Semua data','All data')];
    const a=da<=db?da:db,b=da<=db?db:da;return[a,b,dShort(a)+' – '+dShort(b)]};
  const draw=()=>{const[a,b,l]=range();const rows=exportRows(a,b);const ti=rows.reduce((x,r)=>x+r.masuk,0),to=rows.reduce((x,r)=>x+r.keluar,0);
    sheet.innerHTML=`<div class="grab"></div><h3>${T('Ekspor data','Export data')}</h3>
    <div class="f"><label>${T('Format','Format')}</label></div>
    <div class="fmt" id="exF"><button data-fmt="xlsx" aria-pressed="${fmt==='xlsx'}"><b>Excel (.xlsx)</b><small>${T('Rapi, berwarna, ada ringkasan','Formatted, colourful, with summary')}</small></button><button data-fmt="csv" aria-pressed="${fmt==='csv'}"><b>CSV</b><small>${T('Teks polos untuk aplikasi lain','Plain text for other apps')}</small></button></div>
    <div class="f" style="margin-top:12px"><label>${T('Periode','Period')}</label></div>
    <div class="seg" id="exM" style="margin-bottom:10px">${PS()>1?`<button data-xm="p" aria-pressed="${mode==='p'}">${T('Gaji','Pay')}</button>`:''}<button data-xm="m" aria-pressed="${mode==='m'}">${T('Bulan','Month')}</button><button data-xm="y" aria-pressed="${mode==='y'}">${T('Tahun','Year')}</button><button data-xm="r" aria-pressed="${mode==='r'}">${T('Tanggal','Dates')}</button><button data-xm="all" aria-pressed="${mode==='all'}">${T('Semua','All')}</button></div>
    ${mode==='p'?`<div class="f"><select id="exPv" aria-label="${T('Pilih periode','Choose period')}">${plist.map(x=>`<option value="${x.a}" ${x.a===pv?'selected':''}>${esc(pLabel(x))}</option>`).join('')}</select></div>`:''}
    ${mode==='m'?`<div class="f"><select id="exMv" aria-label="${T('Pilih bulan','Choose month')}">${months.map(k=>`<option value="${k}" ${k===mv?'selected':''}>${BULAN[+k.slice(5)-1]} ${k.slice(0,4)}</option>`).join('')}</select></div>`:''}
    ${mode==='y'?`<div class="f"><select id="exYv" aria-label="${T('Pilih tahun','Choose year')}">${years.map(k=>`<option value="${k}" ${k==yv?'selected':''}>${k}</option>`).join('')}</select></div>`:''}
    ${mode==='r'?`<div class="row2"><div class="f"><label for="exA">${T('Dari','From')}</label><input type="date" id="exA" value="${da}" max="${ds(today)}"></div><div class="f"><label for="exB">${T('Sampai','To')}</label><input type="date" id="exB" value="${db}" max="${ds(today)}"></div></div>`:''}
    ${fmt==='csv'?`<div class="f"><label>${T('Pemisah kolom','Column separator')}</label></div><div class="seg" id="exS" style="margin-bottom:6px"><button data-sep=";" aria-pressed="${sep===';'}">${T('Titik koma ( ; )','Semicolon ( ; )')}</button><button data-sep="," aria-pressed="${sep===','}">${T('Koma ( , )','Comma ( , )')}</button></div><p class="note" style="margin:0 0 10px">${T('Titik koma untuk Excel berbahasa Indonesia, koma untuk Google Sheets atau Excel berbahasa Inggris.','Semicolon for Excel in Indonesian, comma for Google Sheets or Excel in English.')}</p>`:''}
    <div class="grp" style="margin:4px 0 14px"><div class="kv" style="margin:10px 0"><span>${T('Periode','Period')}</span><span></span><span>${esc(l)}</span><span>${T('Transaksi','Transactions')}</span><span></span><span class="num">${rows.length}</span><span>${T('Total masuk','Total income')}</span><span></span><span class="num in">${rp(ti)}</span><span>${T('Total keluar','Total spent')}</span><span></span><span class="num">${rp(to)}</span></div></div>
    <div class="err" id="exE"></div>
    <button class="go" id="exGo" ${rows.length?'':'disabled style="opacity:.45"'}>${busy?T('Menyiapkan…','Preparing…'):T('Ekspor','Export')+' '+(fmt==='xlsx'?'Excel':'CSV')}</button>
    ${fmt==='csv'?`<button class="go" id="exCopy" style="background:var(--sf);color:var(--ink);margin-top:8px">${T('Salin teks CSV','Copy CSV text')}</button>`:`<p class="note" style="margin-top:10px">${T('Berisi lembar Ringkasan (angka utama, per kategori, per bulan) dan lembar Transaksi. Bisa dibuka di Excel, Google Sheets, atau Numbers.','Includes a Summary sheet (key figures, by category, by month) and a Transactions sheet. Opens in Excel, Google Sheets or Numbers.')}</p>`}`;
    const q=x=>sheet.querySelector(x);
    q('#exF').onclick=e=>{const bt=e.target.closest('[data-fmt]');if(bt){fmt=bt.dataset.fmt;draw()}};
    q('#exM').onclick=e=>{const bt=e.target.closest('[data-xm]');if(bt){mode=bt.dataset.xm;draw()}};
    q('#exS')&&(q('#exS').onclick=e=>{const bt=e.target.closest('[data-sep]');if(bt){sep=bt.dataset.sep;draw()}});
    q('#exMv')?.addEventListener('change',e=>{mv=e.target.value;draw()});q('#exPv')?.addEventListener('change',e=>{pv=e.target.value;draw()});q('#exYv')?.addEventListener('change',e=>{yv=+e.target.value;draw()});
    q('#exA')?.addEventListener('change',e=>{da=e.target.value||da;draw()});q('#exB')?.addEventListener('change',e=>{db=e.target.value||db;draw()});
    q('#exCopy')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(buildCSV(a,b,sep).replace(/^﻿/,''));toast(T('Teks CSV tersalin. Tempel ke Excel atau Google Sheets.','CSV text copied. Paste it into Excel or Google Sheets.'))}catch(e){q('#exE').textContent=T('Tidak bisa menyalin otomatis.','Could not copy automatically.')}});
    q('#exGo').onclick=async()=>{if(busy||!rows.length)return;busy=true;const btn=q('#exGo');btn.textContent=T('Menyiapkan…','Preparing…');let res;
      try{if(fmt==='xlsx'){const buf=await buildXLSX(a,b,l);res=await saveFile(fname(l)+'.xlsx',new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')}
        else res=await saveFile(fname(l)+'.csv',new Blob([buildCSV(a,b,sep)],{type:'text/csv;charset=utf-8'}),'text/csv')}
      catch(e){res='err'}busy=false;btn.textContent=T('Ekspor','Export')+' '+(fmt==='xlsx'?'Excel':'CSV');
      if(res==='shared')toast(T('File siap dibagikan','File ready to share'));else if(res==='download')toast(T('File diunduh','File downloaded'));
      else if(res==='err')q('#exE').textContent=T('Gagal menyiapkan file Excel. Pastikan internet tersambung (dibutuhkan sekali untuk Excel), atau pilih CSV.','Could not prepare the Excel file. Check your internet connection (needed once for Excel), or choose CSV.');
      else if(res!=='cancel')q('#exE').textContent=T('Unduhan tidak diizinkan di sini.','Downloads are not allowed here.')}};
  draw();scrim.classList.add('open')}
/* ---------- Investasi ---------- */
const AK={crypto:{l:['Crypto','Crypto'],c:'#f59e0b',u:['unit','units'],code:1,ph:'BTC, ETH, SOL'},idx:{l:['Saham IDX','IDX stocks'],c:'#ef4444',u:['lot','lots'],code:1,ph:'BBCA, TLKM, BBRI'},global:{l:['Saham & ETF global','Global stocks & ETFs'],c:'#3b82f6',u:['lembar','shares'],code:1,ph:'AAPL, NVDA, VOO'},gold:{l:['Emas','Gold'],c:'#eab308',u:['gram','grams']},silver:{l:['Perak','Silver'],c:'#94a3b8',u:['gram','grams']},fx:{l:['Valas','Foreign cash'],c:'#14b8a6',u:['unit','units'],code:1,ph:'USD, SGD, JPY'},manual:{l:['Reksa dana & lainnya','Funds & other'],c:'#8b5cf6',u:['unit','units']}};
const akL=k=>AK[k].l[S.lang==='en'?1:0],akU=k=>AK[k].u[S.lang==='en'?1:0];
const OZ=31.1034768;
function symOf(a){if(a.kind==='gold')return'GC=F';if(a.kind==='silver')return'SI=F';const c=String(a.code||'').trim().toUpperCase();if(!c)return'';
  if(a.kind==='idx')return c.includes('.')?c:c+'.JK';if(a.kind==='crypto')return c.includes('-')?c:c+'-USD';if(a.kind==='fx')return c.endsWith('=X')?c:c+'IDR=X';if(a.kind==='global')return c;return''}
const multOf=a=>a.kind==='gold'||a.kind==='silver'?1/OZ:1;
const sharesOf=a=>a.kind==='idx'?a.qty*100:a.qty;
function priceOf(a){if(a.manual>0)return{p:a.manual,auto:false};const s=symOf(a),x=s&&S.px&&S.px[s];if(x&&x.p>0)return{p:x.p*multOf(a),prev:x.prev>0?x.prev*multOf(a):null,at:x.at,auto:true};return{p:a.avg||0,none:true}}
function invVal(a){const q=sharesOf(a),pr=priceOf(a);const v=q*pr.p,c=q*(a.avg||0);return{v,c,pl:v-c,plp:c?((v-c)/c):0,day:pr.prev?q*(pr.p-pr.prev):0,dayp:pr.prev?(pr.p-pr.prev)/pr.prev:null,pr}}
function invTotals(){let v=0,c=0,d=0,known=0;const by={};for(const a of S.inv||[]){const x=invVal(a);v+=x.v;c+=x.c;d+=x.day;by[a.kind]=(by[a.kind]||0)+x.v;if(!x.pr.none)known++}return{v,c,pl:v-c,plp:c?(v-c)/c:0,day:d,by,known}}
function netWorth(){let cash=0,debt=0;for(const c of S.cards){if(c.kind==='credit')debt+=cardMonth(c,today).used;else cash+=bal(c)}const inv=invTotals().v,goals=(S.goals||[]).reduce((x,g)=>x+saved(g),0);return{cash,debt,inv,goals,net:cash+inv+goals-debt}}
let pxBusy=false,pxErr='',pxTimer=null;
const DEF_PX='https://dompet-harga.yudis4636.workers.dev';
const pxBase=()=>DEF_PX;
async function fetchPx(force){const syms=[...new Set((S.inv||[]).filter(a=>!(a.manual>0)).map(symOf).filter(Boolean))];if(!syms.length||!pxBase()||pxBusy)return;
  if(!force&&S.pxAt&&Date.now()-S.pxAt<55000)return;pxBusy=true;pxErr='';if(ui.v==='goals'&&(ui.aseg||'inv')==='inv')updPxStatus();
  try{const r=await fetch(pxBase()+'/q?s='+encodeURIComponent(syms.join(',')),{cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);const j=await r.json();
    S.px=S.px||{};let ok=0;for(const s in(j.q||{})){const x=j.q[s];if(x&&x.idr>0){S.px[s]={p:x.idr,prev:x.prevIdr>0?x.prevIdr:null,at:j.at||Date.now(),n:x.name||''};ok++}else if(x&&x.error)pxErr=T('Sebagian kode tidak ditemukan','Some codes were not found')}
    for(const a of S.inv||[]){const x=S.px[symOf(a)];if(!a.name&&x&&x.n)a.name=x.n}
    S.pxAt=Date.now();save();if(!ok&&syms.length)pxErr=T('Harga tidak ditemukan. Cek kode aset.','No prices found. Check the asset codes.')}
  catch(e){pxErr=T('Gagal mengambil harga. Cek internet atau alamat sumber harga.','Could not load prices. Check your connection or price source URL.')}
  pxBusy=false;if(ui.v==='goals'&&(ui.aseg||'inv')==='inv'&&!ui.open){const busySheet=scrim.classList.contains('open')&&!scrim.classList.contains('closing');if(busySheet)updPxStatus();else render()}}
// pull to refresh prices, only on Aset > Investasi
(()=>{const ind=document.createElement('div');ind.id='ptr';ind.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></svg>';document.body.appendChild(ind);
  const TH=72;let y0=null,dy=0,busy=false;const on=()=>ui.v==='goals'&&(ui.aseg||'inv')==='inv'&&!ui.open&&!scrim.classList.contains('open');
  const show=(p,rot)=>{ind.style.transition='none';ind.style.opacity=Math.min(1,p*1.4);ind.style.transform=`translateY(${Math.min(TH,p*TH)-30}px) scale(${.6+.4*Math.min(1,p)})`;ind.firstChild.style.transform=`rotate(${rot}deg)`};
  const hide=()=>{ind.style.transition='opacity .25s,transform .3s';ind.style.opacity=0;ind.style.transform='translateY(-30px) scale(.6)';ind.classList.remove('spin');ind.firstChild.style.transform=''};
  app.addEventListener('touchstart',e=>{if(busy||!on()||app.scrollTop>0||e.touches.length>1){y0=null;return}y0=e.touches[0].clientY;dy=0},{passive:true});
  app.addEventListener('touchmove',e=>{if(y0==null)return;dy=e.touches[0].clientY-y0;if(dy<=0||app.scrollTop>0){if(dy<0)y0=null;show(0,0);return}const p=dy/TH/1.6;show(p,p*270)},{passive:true});
  const end=async()=>{if(y0==null)return;y0=null;const p=dy/TH/1.6;dy=0;if(p<1){hide();return}
    busy=true;ind.style.transition='transform .2s';ind.style.opacity=1;ind.style.transform=`translateY(${TH-30}px) scale(1)`;ind.classList.add('spin');if(navigator.vibrate)navigator.vibrate(8);
    const t0=Date.now();try{await fetchPx(true)}catch(e){}const w=Math.max(0,600-(Date.now()-t0));setTimeout(()=>{hide();busy=false;toast(pxErr?pxErr:T('Harga diperbarui','Prices updated'))},w)};
  app.addEventListener('touchend',end);app.addEventListener('touchcancel',()=>{y0=null;hide()})})();
// asset badge: the asset's own colour as frosted glass, ticker text on top (no logos)
const ACOL={BTC:'#f7931a',ETH:'#627eea',SOL:'#9945ff',USDT:'#26a17b',USDC:'#2775ca',BNB:'#f0b90b',XRP:'#23292f',DOGE:'#c2a633',ADA:'#0033ad',TON:'#0098ea',
  BBCA:'#0060af',BBRI:'#00529c',BMRI:'#003d79',BBNI:'#f15a22',BRIS:'#00a39d',TLKM:'#e4252b',ASII:'#1d4f91',GOTO:'#00aa13',UNVR:'#1f36c7',ICBP:'#e31e24',ANTM:'#c9a227',ADRO:'#0b6e4f',
  AAPL:'#3a3a3c',NVDA:'#76b900',MSFT:'#00a4ef',GOOGL:'#4285f4',GOOG:'#4285f4',AMZN:'#ff9900',META:'#0866ff',TSLA:'#cc0000',VOO:'#8b1e2d',QQQ:'#3b82f6',
  USD:'#2e7d32',SGD:'#c8102e',JPY:'#bc002d',EUR:'#003399',GBP:'#012169',AUD:'#00843d',MYR:'#010066'};
function assetBadge(a){const tk=String(a.code||'').toUpperCase().replace(/[-.].*$/,'');
  const metal=a.kind==='gold'?['#fde68a','#d4a20b','#7c5a05','#3b2a03','Au']:a.kind==='silver'?['#f8fafc','#b8c2cf','#5b6675','#1e293b','Ag']:null;
  let t=metal?metal[4]:a.kind==='manual'?String(a.name||a.code||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase():tk.slice(0,5);if(!t)t='?';
  let c=ACOL[tk];if(!c&&!metal){let h=0;for(const ch of (tk||a.name||'?'))h=(h*31+ch.charCodeAt(0))>>>0;c=`hsl(${h%360} 62% 46%)`}
  const fs=t.length<=2?15:t.length===3?13:t.length===4?11.5:10,fg=metal?metal[3]:'#fff';
  const bg=metal?`radial-gradient(70% 70% at 25% 20%,${metal[0]},transparent 70%),radial-gradient(80% 80% at 85% 90%,${metal[2]},transparent 70%),${metal[1]}`
    :`radial-gradient(70% 70% at 22% 18%,color-mix(in srgb,${c} 55%,#fff),transparent 70%),radial-gradient(80% 80% at 88% 92%,color-mix(in srgb,${c} 70%,#000),transparent 72%),${c}`;
  return`<span class="ib" style="background:${bg};color:${fg};font-size:${fs}px;text-shadow:${metal?'none':'0 1px 2px rgb(0 0 0/.25)'};box-shadow:inset 0 1px 0 rgb(255 255 255/.45),inset 0 0 0 1px rgb(255 255 255/.12),0 6px 14px -8px ${metal?'rgb(0 0 0/.5)':c}">${esc(t)}</span>`}
function pxLoop(){clearInterval(pxTimer);if(ui.v==='goals'&&(ui.aseg||'inv')==='inv'){fetchPx(false);pxTimer=setInterval(()=>{if(!document.hidden)fetchPx(true)},60000)}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ui.v==='goals'&&(ui.aseg||'inv')==='inv')fetchPx(false)});
function rollDay(){const n=new Date();n.setHours(0,0,0,0);if(n.getTime()===today.getTime())return;let wc=!ui.m;try{wc=wc||String(periodOf(new Date(today)).s)===String(ui.m)}catch(e){}today.setTime(n.getTime());ui.day=null;if(wc)ui.m=null;try{if(!scrim.classList.contains('open'))render()}catch(e){}}
let rollT;function armRoll(){clearTimeout(rollT);const n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1,0,0,5);rollT=setTimeout(()=>{rollDay();armRoll()},Math.min(t-n,36e5))}
armRoll();document.addEventListener('visibilitychange',()=>{if(!document.hidden){rollDay();armRoll()}});addEventListener('pageshow',()=>{rollDay();armRoll()});addEventListener('focus',rollDay);
try{if(navigator.storage&&navigator.storage.persist&&!S.sample)navigator.storage.persisted().then(p=>p||navigator.storage.persist()).catch(()=>{})}catch(e){}
function updPxStatus(){const el=document.getElementById('pxs');if(el)el.innerHTML=pxStatusHTML()}
function pxStatusHTML(){if(!pxBase())return`<button class="lnk" data-pxset style="color:var(--acc)">${T('Atur harga otomatis','Set up live prices')} ›</button>`;
  if(pxBusy)return`<span class="note" style="margin:0">${T('Memperbarui harga…','Updating prices…')}</span>`;
  const t=S.pxAt?new Date(S.pxAt):null;return`<span class="note" style="margin:0;${pxErr?'color:var(--neg)':''}">${pxErr?esc(pxErr):t?T('Diperbarui ','Updated ')+pad(t.getHours())+'.'+pad(t.getMinutes()):T('Belum diperbarui','Not updated yet')}</span><button class="lnk" data-pxr aria-label="${T('Perbarui harga','Refresh prices')}">⟳ ${T('Perbarui','Refresh')}</button>`}
const fmtQ=(a)=>{const q=a.qty;return(Math.round(q*1e8)/1e8).toLocaleString('id-ID',{maximumFractionDigits:8})+' '+akU(a.kind)};
const pctS=p=>(p>=0?'+':'−')+Math.abs(p*100).toLocaleString('id-ID',{maximumFractionDigits:2,minimumFractionDigits:2})+'%';
const rpS=v=>(v>=0?'+':'−')+rp(Math.abs(v));
function invBody(){const L=S.inv||[];const t=invTotals();
  if(!L.length)return`<div class="box" style="text-align:center;padding:28px 18px"><div style="font-weight:800;font-size:20px">${T('Belum ada investasi','No investments yet')}</div><p class="note" style="margin:6px 0 14px">${T('Tambahkan crypto, saham, emas, valas, atau reksa dana. Harga bisa diperbarui otomatis.','Add crypto, stocks, gold, foreign cash or funds. Prices can update automatically.')}</p><button class="go" id="addInv2">${T('Tambah aset','Add asset')}</button></div>`;
  const kinds=Object.entries(t.by).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]);
  const up=t.pl>=0;
  return`<section class="ihero"><small>${T('Nilai portofolio','Portfolio value')}</small><div class="big num">${rp(t.v)}</div>
   <div class="irow"><span class="ipl ${up?'up':'dn'}">${rpS(t.pl)} (${pctS(t.plp)})</span><span>${T('total','total')}</span>${t.day?`<span class="ipl ${t.day>=0?'up':'dn'}">${rpS(t.day)}</span><span>${T('hari ini','today')}</span>`:''}</div>
   ${kinds.length?`<div class="comp">${kinds.map(([k,v])=>`<i style="width:${(v/t.v*100).toFixed(2)}%;background:${AK[k].c}"></i>`).join('')}</div><div class="cleg">${kinds.map(([k,v])=>`<span><i style="background:${AK[k].c}"></i>${esc(akL(k))} ${Math.round(v/t.v*100)}%</span>`).join('')}</div>`:''}</section>
   <div class="h2r"><h2>${T('Aset saya','My assets')} <span class="note" style="font-weight:600">(${L.length})</span></h2><div id="pxs" class="pxs">${pxStatusHTML()}</div></div>
   <div class="grp">${[...L].map(a=>[a,invVal(a)]).sort((x,y)=>y[1].v-x[1].v).map(([a,x])=>{const code=(a.kind==='gold'?'Au':a.kind==='silver'?'Ag':String(a.code||a.name||'?').toUpperCase().replace(/[-.].*$/,'').slice(0,4));
     return`<button class="inv" data-inv="${esc(a.id)}">${assetBadge(a)}<span class="im"><b>${esc(a.name||code)}</b><small>${esc(fmtQ(a))}${a.where?' · '+esc(a.where):''} · <span class="num">${x.pr.none?T('harga belum ada','no price yet'):rp(x.pr.p)}</span>${x.pr.dayp!=null?` <span class="${x.pr.dayp>=0?'up':'dn'}">${pctS(x.pr.dayp)}</span>`:''}${x.pr.auto===false?' · '+T('manual','manual'):''}</small></span><span class="iv"><b class="num">${rp(x.v)}</b><small class="num ${x.pl>=0?'up':'dn'}">${a.avg?rpS(x.pl)+' · '+pctS(x.plp):''}</small></span></button>`}).join('')}</div>
   <button class="ghost" id="addInv2">+ ${T('Tambah aset','Add asset')}</button>
`}
function vAssets(){const nw=netWorth();const seg=ui.aseg||'inv';
  return`<div class="top"><h1>${T('Aset','Assets')}</h1><div style="display:flex;gap:8px"><span class="tb">${MODEB()}${EYE()}</span><button class="rb" id="${seg==='inv'?'addInv':'addGoal'}" aria-label="${seg==='inv'?T('Tambah aset','Add asset'):T('Tambah target','Add goal')}" style="width:44px;height:44px">${IC.plus}</button></div></div>
  <div class="nw"><div><small>${T('Total kekayaan','Net worth')}</small><b class="num">${rp(nw.net)}</b></div><div class="nwb"><span>${T('Kas & kartu','Cash & cards')} <b class="num">${sh(nw.cash)}</b></span><span>${T('Investasi','Investments')} <b class="num">${sh(nw.inv)}</b></span><span>${T('Target','Goals')} <b class="num">${sh(nw.goals)}</b></span>${nw.debt?`<span>${T('Utang kartu','Card debt')} <b class="num dn">−${sh(nw.debt)}</b></span>`:''}</div></div>
  <div class="seg" style="margin:14px 0 4px"><button data-aseg="inv" aria-pressed="${seg==='inv'}">${T('Investasi','Investments')}</button><button data-aseg="goal" aria-pressed="${seg==='goal'}">${T('Target','Goals')}</button></div>
  ${seg==='inv'?invBody():goalsBody()}`}
function invSheet(a){const ed=!!a;let kind=a?a.kind:'crypto',sres=[],st=null,dCode=a?a.code||'':'',dName=a?a.name||'':'',dQ='';
  const draw=()=>{const K=AK[kind];
    sheet.innerHTML=`<div class="grab"></div><h3>${ed?T('Edit aset','Edit asset'):T('Tambah aset','Add asset')}</h3>
    ${ed?'':`<div class="f"><label for="iQs">${T('Cari aset','Find an asset')}</label><input id="iQs" type="search" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${T('Ketik nama atau kode, mis. bitcoin, BBCA, apple','Type a name or code, e.g. bitcoin, BBCA, apple')}" value="${esc(dQ)}"><div class="sug" id="iS2" role="listbox"></div>
      ${pxBase()?'':`<p class="note" style="margin:6px 0 0">${T('Pencarian dan harga otomatis butuh sumber harga.','Search and live prices need a price source.')} <button type="button" class="lnk" data-pxin style="color:var(--acc);padding:0;min-height:0">${T('Atur sekarang','Set up now')} ›</button></p>`}</div>
      <p class="note" style="margin:-2px 0 8px">${T('Atau pilih jenis dan isi sendiri:','Or choose a type and fill it in:')}</p>`}<form id="fi" novalidate>
    <div class="cats" id="iK" ${ed?'style="pointer-events:none;opacity:.6"':''}>${Object.keys(AK).map(k=>`<button type="button" data-ik="${k}" aria-pressed="${k===kind}"><i style="background:${AK[k].c}"></i>${esc(akL(k))}</button>`).join('')}</div>
    ${K.code?`<div class="f"><label for="iC">${kind==='idx'?T('Kode saham','Stock code'):kind==='crypto'?T('Kode koin','Coin symbol'):kind==='fx'?T('Kode mata uang','Currency code'):T('Kode (ticker)','Ticker')}</label><input id="iC" autocomplete="off" autocapitalize="characters" placeholder="${T('mis. ','e.g. ')+K.ph}" value="${esc(dCode)}"><div class="sug" id="iS3" role="listbox"></div></div>`:''}
    <div class="f"><label for="iN">${T('Nama','Name')} ${K.code?'<span style="font-weight:500">('+T('opsional','optional')+')</span>':''}</label><input id="iN" maxlength="40" autocomplete="off" placeholder="${kind==='manual'?T('mis. Reksa Dana Pasar Uang','e.g. Money market fund'):kind==='gold'?T('mis. Emas Antam','e.g. Gold bar'):''}" value="${esc(dName)}"></div>
    <div class="row2"><div class="f"><label for="iQ">${T('Jumlah','Quantity')} (${esc(akU(kind))})</label><input id="iQ" inputmode="decimal" autocomplete="off" placeholder="0" value="${a?String(a.qty).replace('.',','):''}"></div>
    <div class="f"><label for="iA">${T('Harga beli rata-rata','Average buy price')} / ${kind==='idx'?T('lembar','share'):esc(akU(kind).replace(/s$/,''))}</label><input id="iA" inputmode="decimal" autocomplete="off" placeholder="Rp" value="${a&&a.avg?a.avg.toLocaleString('id-ID',{maximumFractionDigits:8}):''}"></div></div>
    ${kind==='idx'?`<p class="note" style="margin:-6px 0 10px">${T('1 lot = 100 lembar saham.','1 lot = 100 shares.')}</p>`:''}
    <div class="row2"><div class="f"><label for="iM">${kind==='manual'?T('Harga/nilai per unit sekarang','Current price per unit'):T('Harga manual','Manual price')} <span style="font-weight:500">(${kind==='manual'?T('wajib','required'):T('opsional','optional')})</span></label><input id="iM" inputmode="decimal" autocomplete="off" placeholder="${kind==='manual'?'Rp':T('Kosongkan = otomatis','Empty = automatic')}" value="${a&&a.manual?a.manual.toLocaleString('id-ID',{maximumFractionDigits:8}):''}"></div>
    <div class="f"><label for="iW">${T('Disimpan di','Held at')} <span style="font-weight:500">(${T('opsional','optional')})</span></label><input id="iW" maxlength="24" autocomplete="off" placeholder="${T('mis. Bibit, Indodax','e.g. broker app')}" value="${esc(a?.where||'')}"></div></div>
    <div class="err" id="iE"></div><button class="go">${ed?T('Simpan perubahan','Save changes'):T('Tambah','Add')}</button>
    ${ed?`<div class="act" style="grid-template-columns:1fr;margin-top:8px"><button type="button" class="go del" id="iDel">${T('Hapus aset','Delete asset')}</button></div>`:''}</form>`;
    const q=x=>sheet.querySelector(x);
    q('#iK').onclick=e=>{const b=e.target.closest('[data-ik]');if(b){kind=b.dataset.ik;draw()}};
    const money=el=>el&&el.addEventListener('input',()=>{let v=el.value;if(/\.$/.test(v)&&!v.includes(','))v=v.slice(0,-1)+',';const i=v.indexOf(',');let ip=(i<0?v:v.slice(0,i)).replace(/\D/g,'').replace(/^0+(?=\d)/,'').slice(0,15),dp=i<0?null:v.slice(i+1).replace(/\D/g,'').slice(0,8);if(dp!==null&&!ip)ip='0';el.value=(ip?Number(ip).toLocaleString('id-ID'):'')+(dp!==null?','+dp:'')});money(q('#iA'));money(q('#iM'));
    q('#iQ').addEventListener('input',e=>{e.target.value=e.target.value.replace(/[^\d.,]/g,'')});
    const iC=q('#iC');
    q('#iC')?.addEventListener('input',e=>{dCode=e.target.value});q('#iN').addEventListener('input',e=>{dName=e.target.value});
    sheet.querySelector('[data-pxin]')?.addEventListener('click',()=>pxSheet());
    const qs=q('#iQs'),box=q('#iS2');
    const kindOf=x=>/\.JK$/i.test(x.s)?'idx':x.t==='CRYPTOCURRENCY'?'crypto':x.t==='CURRENCY'?'fx':(x.s==='GC=F'?'gold':x.s==='SI=F'?'silver':'global');
    const codeOf=(x,k)=>k==='idx'?x.s.replace(/\.JK$/i,''):k==='crypto'?x.s.replace(/-USD$/i,''):k==='fx'?(/IDR=X$/i.test(x.s)?x.s.replace(/IDR=X$/i,''):x.s):x.s;
    const pick=x=>{const k=kindOf(x);kind=k;dCode=(k==='gold'||k==='silver')?'':codeOf(x,k);dName=x.n;dQ='';draw();const nq=sheet.querySelector('#iQ');if(nq)nq.focus()};
    const hook=(inp,bx,isQ)=>{if(!inp||!bx||!pxBase())return;let res=[],tm=null;
      const run=async()=>{const v=inp.value.trim();if(isQ)dQ=v;if(v.length<2){bx.classList.remove('on');return}
        bx.innerHTML=`<small>${T('Mencari…','Searching…')}</small>`;bx.classList.add('on');
        try{const r=await fetch(pxBase()+'/search?q='+encodeURIComponent(v));const j=await r.json();
          let L=(j.r||[]).filter(x=>['EQUITY','ETF','MUTUALFUND','CRYPTOCURRENCY','CURRENCY','INDEX'].includes(x.t)||x.s==='GC=F'||x.s==='SI=F');
          const local=/^(emas|gold|antam|logam mulia|xau)/i.test(v)?[{s:'GC=F',n:T('Emas (harga spot per gram)','Gold (spot price per gram)'),t:'GOLD',e:'Spot'}]:/^(perak|silver|xag)/i.test(v)?[{s:'SI=F',n:T('Perak (harga spot per gram)','Silver (spot price per gram)'),t:'SILVER',e:'Spot'}]:[];
          L=local.concat(L.filter(x=>x.s!=='GC=F'&&x.s!=='SI=F'));
          if(!isQ)L.sort((x,y)=>(kindOf(y)===kind)-(kindOf(x)===kind));
          res=L.slice(0,10);
          if(inp.value.trim()!==v)return;
          bx.innerHTML=res.length?res.map((x,i)=>{const k=kindOf(x);return`<button type="button" data-si="${i}"><i style="background:${AK[k].c}"></i><span style="min-width:0"><b>${esc(k==='gold'||k==='silver'?x.n:x.s)}</b>${k==='gold'||k==='silver'?'':' · '+esc(x.n)}<small style="display:block;color:var(--mut);font-weight:500">${esc(akL(k))}${x.e?' · '+esc(x.e):''}</small></span></button>`}).join(''):`<small>${isQ?T('Tidak ditemukan. Coba kata lain, atau pilih jenis di bawah dan isi kodenya sendiri.','Nothing found. Try another word, or choose a type below and type the code.'):T('Tidak ada saran. Kode tetap bisa disimpan apa adanya.','No suggestions. The code can still be saved as typed.')}</small>`}
        catch(e){bx.innerHTML=`<small>${T('Gagal mencari. Cek internet.','Search failed. Check your connection.')}</small>`}};
      inp.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(run,350)});
      inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&isQ){e.preventDefault();clearTimeout(tm);run()}});
      inp.addEventListener('blur',()=>setTimeout(()=>bx.classList.remove('on'),250));
      bx.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-si]');if(!b)return;e.preventDefault();const sw=ev=>{ev.stopPropagation();ev.preventDefault()};document.addEventListener('click',sw,{capture:true,once:true});setTimeout(()=>document.removeEventListener('click',sw,true),600);pick(res[+b.dataset.si])});
      bx.addEventListener('click',e=>{const b=e.target.closest('[data-si]');if(b)pick(res[+b.dataset.si])});};
    hook(qs,box,true);if(!ed&&!['gold','silver','manual'].includes(kind))hook(iC,q('#iS3'),false);
    q('#iDel')?.addEventListener('click',()=>{const old=JSON.stringify(S.inv);S.inv=S.inv.filter(x=>x.id!==a.id);save();close();render();toast(T('Aset dihapus','Asset deleted'),()=>{S.inv=JSON.parse(old);save();render()})});
    q('#fi').addEventListener('submit',e=>{e.preventDefault();const n=v=>Number(String(v||'').replace(/\D/g,''));const err=m=>{q('#iE').textContent=m};
      const code=iC?iC.value.trim().toUpperCase():'';const qr=(q('#iQ').value||'').trim();const qv=qr.includes(',')?parseFloat(qr.replace(/\./g,'').replace(',','.'))||0:parseFloat(qr)||0;
      const nd=v=>{const t=String(v||'').replace(/\./g,'').replace(',','.');return parseFloat(t)||0};const avg=nd(q('#iA').value),manual=nd(q('#iM').value),name=q('#iN').value.trim(),where=q('#iW').value.trim();
      if(AK[kind].code&&!code)return err(T('Isi kode aset.','Enter the asset code.'));if(!AK[kind].code&&!name&&kind==='manual')return err(T('Isi nama aset.','Enter the asset name.'));
      if(!(qv>0))return err(T('Isi jumlah lebih dari 0.','Enter a quantity above 0.'));if(kind==='manual'&&!manual)return err(T('Isi harga/nilai per unit sekarang.','Enter the current price per unit.'));
      const d={kind,code,name:name||(kind==='gold'?T('Emas','Gold'):kind==='silver'?T('Perak','Silver'):''),qty:qv,avg,manual,where};
      if(ed)Object.assign(a,d);else{S.inv=S.inv||[];S.inv.push({id:'i'+uid(),...d})}
      save();close();render();toast(ed?T('Aset diperbarui','Asset updated'):T('Aset ditambahkan','Asset added'));fetchPx(true)})};
  draw();scrim.classList.add('open')}
function pxSheet(){sheet.innerHTML=`<div class="grab"></div><h3>${T('Harga otomatis','Live prices')}</h3>
  <p style="margin:0 0 12px;color:var(--mut)">${T('Tempel alamat Cloudflare Worker Anda (lihat panduan di chat). Tanpa ini, harga bisa diisi manual.','Paste your Cloudflare Worker address (see the guide in chat). Without it, enter prices manually.')}</p>
  <div class="f"><label for="pxU">${T('Alamat sumber harga','Price source URL')}</label><input id="pxU" inputmode="url" autocomplete="off" autocapitalize="none" placeholder="https://dompet-harga.namaanda.workers.dev" value="${esc(S.pxUrl||'')}"></div>
  <div class="err" id="pxE"></div><div id="pxR"></div>
  <div class="act" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin:0"><button class="go" id="pxT" style="background:var(--sf);color:var(--ink)">${T('Tes koneksi','Test')}</button><button class="go" id="pxS">${T('Simpan','Save')}</button></div>`;
  scrim.classList.add('open');const q=x=>sheet.querySelector(x);
  const val=()=>{let u=q('#pxU').value.trim();if(u&&!/^https:\/\//i.test(u))u='https://'+u.replace(/^\w+:\/\//,'');return u.replace(/\/+$/,'')};
  q('#pxT').onclick=async()=>{const u=val();q('#pxE').textContent='';q('#pxR').innerHTML=`<p class="note">${T('Menghubungi…','Connecting…')}</p>`;
    try{const r=await fetch(u+'/q?s=BBCA.JK,BTC-USD,GC%3DF');const j=await r.json();const x=j.q||{};const f=k=>x[k]&&x[k].idr?rp(x[k].idr*(k==='GC=F'?1/OZ:1)):'–';
      q('#pxR').innerHTML=`<div class="grp" style="margin-bottom:12px"><div class="kv" style="margin:10px 0"><span>BBCA</span><span></span><span class="num">${f('BBCA.JK')}</span><span>Bitcoin</span><span></span><span class="num">${f('BTC-USD')}</span><span>${T('Emas / gram','Gold / gram')}</span><span></span><span class="num">${f('GC=F')}</span></div></div><p class="note" style="color:var(--pos);font-weight:700;margin:-4px 0 12px">✓ ${T('Terhubung','Connected')}</p>`}
    catch(e){q('#pxR').innerHTML='';q('#pxE').textContent=T('Tidak bisa terhubung. Cek alamatnya, atau pastikan Worker sudah di-deploy.','Could not connect. Check the address and that the Worker is deployed.')}};
  q('#pxS').onclick=()=>{S.pxUrl=val();S.pxAt=0;save();close();render();toast(S.pxUrl?T('Sumber harga disimpan','Price source saved'):T('Harga otomatis dimatikan','Live prices turned off'));fetchPx(true)}}
applyMode();
function render(){
  if(!Array.isArray(S.cats))S.cats=[];syncCats();
  app.innerHTML=ui.v==='budget'?vBudget():ui.v==='spend'?vSpend():ui.v==='cards'?vCards():vAssets();
  if(ui.v==='budget'&&S.budget?.total)drawTrend();
  document.querySelectorAll('.tabs [data-v]').forEach(b=>b.dataset.v===ui.v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  ui.deal=false;
  if(ui.v==='goals'&&(ui.aseg||'inv')==='inv'){if(!pxTimer)pxLoop()}else if(pxTimer){clearInterval(pxTimer);pxTimer=null}
  if(ui.v==='cards')bindStack();
  if(ui.open)drawDetail(false);
  moveInd();
  if(ui.anim){ui.anim=false;requestAnimationFrame(()=>animIn(app))}
}
const VIEWS=['budget','spend','cards','goals'];
// swipe left/right on the page to move between the four tabs
(()=>{let d=null;const W=()=>app.clientWidth||innerWidth;
  const blocked=t=>{if(scrim.classList.contains('open')||ui.open||document.getElementById('splash')?.style.display==='')return true;
    if(t.closest('input,textarea,select,[contenteditable],.seg,.icg,[data-noswipe]'))return true;
    for(let e=t;e&&e!==app;e=e.parentElement){if(e.scrollWidth>e.clientWidth+2){const o=getComputedStyle(e).overflowX;if(o==='auto'||o==='scroll')return true}}return false};
  const swallow=()=>{const f=ev=>{ev.stopPropagation();ev.preventDefault()};document.addEventListener('click',f,{capture:true,once:true});setTimeout(()=>document.removeEventListener('click',f,true),400)};
  app.addEventListener('touchstart',e=>{if(e.touches.length>1||blocked(e.target)){d=null;return}const t=e.touches[0];d={x0:t.clientX,y0:t.clientY,t0:performance.now(),on:false,dx:0}},{passive:true});
  app.addEventListener('touchmove',e=>{if(!d)return;const t=e.touches[0],dx=t.clientX-d.x0,dy=t.clientY-d.y0;
    if(!d.on){if(Math.abs(dx)<10&&Math.abs(dy)<10)return;if(Math.abs(dx)>Math.abs(dy)*1.3){d.on=true;d.x0=t.clientX-Math.sign(dx)*10}else{d=null;return}}
    e.preventDefault();let x=t.clientX-d.x0;const i=VIEWS.indexOf(ui.v);if((x>0&&i===0)||(x<0&&i===VIEWS.length-1))x=x/3.5;d.dx=x;
    app.style.transition='none';app.style.transform=`translateX(${x}px)`;app.style.opacity=String(1-Math.min(.35,Math.abs(x)/W()*.6))},{passive:false});
  const end=()=>{if(!d)return;const x=d;d=null;if(!x.on)return;swallow();const i=VIEWS.indexOf(ui.v),dir=x.dx<0?1:-1,v=Math.abs(x.dx)/Math.max(1,performance.now()-x.t0),n=VIEWS[i+dir];
    if(n&&(Math.abs(x.dx)>W()*.22||(v>.45&&Math.abs(x.dx)>40))){app.style.transition='transform .16s cubic-bezier(.4,0,1,1),opacity .16s';app.style.transform=`translateX(${-dir*W()*.4}px)`;app.style.opacity='0';
      setTimeout(()=>{app.style.transition='none';app.style.transform='';app.style.opacity='';go(n)},150)}
    else{app.style.transition='transform .3s cubic-bezier(.2,.9,.25,1),opacity .3s';app.style.transform='';app.style.opacity='';setTimeout(()=>{app.style.transition=''},320)}};
  app.addEventListener('touchend',end);app.addEventListener('touchcancel',()=>{if(d&&d.on){app.style.transition='transform .3s';app.style.transform='';app.style.opacity=''}d=null})})();
function go(v){const dir=Math.sign(VIEWS.indexOf(v)-VIEWS.indexOf(ui.v));ui.v=v;ui.deal=true;ui.anim=true;try{history.replaceState(null,'','#'+v)}catch(e){}app.scrollTop=0;render();
  if(dir&&motionOK())app.animate([{opacity:0,transform:`translateX(${dir*22}px)`},{opacity:1,transform:'none'}],{duration:340,easing:'cubic-bezier(.2,.8,.2,1)'})}

const scrim=document.getElementById('scrim'),sheet=document.getElementById('sheet');
let closeT=null;
// back to a clean Pengeluaran screen; used when the splash plays again after a long break
function goHome(){try{if(scrim.classList.contains('open')){sheet.onclick=null;sheet.innerHTML='';sheet.classList.remove('closing');scrim.classList.remove('open','closing')}}catch(e){}
  ui.open=null;ui.hi=null;ui.day=null;ui.cal=false;ui.m=null;ui.kind='debit';ui.v='spend';ui.deal=true;try{det.innerHTML=''}catch(e){}
  try{history.replaceState(null,'','#spend')}catch(e){}try{app.scrollTop=0;scrollTo(0,0)}catch(e){}render()}
const close=()=>{sheet.onclick=null;if(!scrim.classList.contains('open')){sheet.innerHTML='';return}sheet.classList.add('closing');scrim.classList.add('closing');clearTimeout(closeT);
  closeT=setTimeout(()=>{closeT=null;sheet.classList.remove('closing');scrim.classList.remove('open','closing');sheet.innerHTML=''},220)};
new MutationObserver(()=>{if(closeT&&sheet.childElementCount){clearTimeout(closeT);closeT=null;sheet.classList.remove('closing');scrim.classList.remove('closing');scrim.classList.add('open');sheet.style.animation='none';void sheet.offsetWidth;sheet.style.animation=''}}).observe(sheet,{childList:true});
scrim.addEventListener('click',e=>{if(e.target===scrim)close()});
// swipe a sheet down to dismiss it; the sheet follows the finger
(()=>{let d=null;const H=()=>sheet.getBoundingClientRect().height||1;
  const reset=()=>{sheet.style.transition='';sheet.style.transform='';scrim.style.backgroundColor=''};
  sheet.addEventListener('touchstart',e=>{if(!scrim.classList.contains('open')||e.touches.length>1)return;const t=e.touches[0];
    const top=t.clientY-sheet.getBoundingClientRect().top<52||!!e.target.closest('.grab');
    if(sheet.scrollTop>2&&!top){d=null;return}
    d={y0:t.clientY,x0:t.clientX,t0:performance.now(),on:false,dy:0,top}},{passive:true});
  sheet.addEventListener('touchmove',e=>{if(!d)return;const t=e.touches[0],dy=t.clientY-d.y0,dx=t.clientX-d.x0;
    if(!d.on){if(Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>8){d=null;return}
      if(dy<-6){d=null;return}
      if(dy>8&&(sheet.scrollTop<=0||d.top)){d.on=true;d.y0=t.clientY;d.t0=performance.now();const a=document.activeElement;if(a&&sheet.contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))a.blur()}else return}
    e.preventDefault();d.dy=Math.max(0,t.clientY-d.y0);const r=Math.min(1,d.dy/H());
    sheet.style.transition='none';sheet.style.transform=`translateY(${d.dy}px)`;scrim.style.backgroundColor=`rgb(0 0 0/${(.28*(1-r)).toFixed(3)})`},{passive:false});
  const end=()=>{if(!d)return;const x=d;d=null;if(!x.on)return;const v=x.dy/Math.max(1,performance.now()-x.t0);
    if(x.dy>H()*.28||(v>.55&&x.dy>40)){const h=H();sheet.style.transition='transform .22s cubic-bezier(.4,0,1,1)';sheet.style.transform=`translateY(${h+40}px)`;scrim.style.transition='background-color .22s';scrim.style.backgroundColor='rgb(0 0 0/0)';
      setTimeout(()=>{sheet.style.opacity='0';close();setTimeout(()=>{reset();sheet.style.opacity='';scrim.style.transition=''},320)},210)}
    else{sheet.style.transition='transform .32s cubic-bezier(.2,.9,.25,1)';sheet.style.transform='';scrim.style.transition='background-color .32s';scrim.style.backgroundColor='';setTimeout(()=>{sheet.style.transition='';scrim.style.transition=''},340)}};
  sheet.addEventListener('touchend',end);sheet.addEventListener('touchcancel',end)})();
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(scrim.classList.contains('open'))close();else closeDetail()});
const opts=(list,sel)=>list.map(c=>`<option value="${esc(c.id)}" ${c.id===sel?'selected':''}>${esc(c.bank+' '+c.name)}</option>`).join('');

/* ---------- notification parser ---------- */
const NKW=[['makan',/gofood|grabfood|shopeefood|kopi|coffee|caf[eé]|kafe|resto|restoran|warung|warteg|bakso|\bmie\b|ayam|pizza|burger|mcd|mcdonald|kfc|starbucks|kenangan|janji jiwa|\bfore\b|chatime|bakery|\broti\b|martabak|\bsate\b|\bnasi\b|solaria|hokben|richeese|makan|food/],
 ['transport',/\bgrab\b|grabcar|grabbike|gojek|goride|gocar|maxim|bluebird|taksi|taxi|\bkrl\b|commuter|\bmrt\b|\blrt\b|transjakarta|\btol\b|e-?toll|spbu|pertamina|shell|\bparkir|bensin|\bkai\b|kereta|traveloka|tiket\.com|garuda|citilink|lion air|airasia/],
 ['belanja',/tokopedia|shopee(?!\s?pay|\s?food)|lazada|blibli|tiktok shop|indomaret|alfamart|alfamidi|superindo|hypermart|transmart|ikea|ace hardware|uniqlo|zara|matahari|erafone|ibox|belanja/],
 ['tagihan',/\bbriva\b|virtual account|\bpln\b|listrik|token listrik|pdam|bpjs|indihome|telkom|biznet|first media|myrepublic|pulsa|paket data|kuota|internet|cicilan|angsuran|asuransi|tagihan|iuran|\bsewa\b|\bkos\b|pajak|samsat/],
 ['langganan',/netflix|spotify|youtube|disney|vidio|apple\.com|icloud|google one|google play|chatgpt|openai|canva|prime video|\bviu\b|wetv|langganan|subscription/],
 ['hiburan',/bioskop|\bxxi\b|\bcgv\b|cinepolis|cinema|steam|playstation|\bgame|konser|loket|timezone|karaoke/],
 ['kesehatan',/apotek|apotik|kimia farma|k-24|guardian|watsons|klinik|rumah sakit|\brs\b|hospital|dokter|halodoc|alodokter|prodia/],
 ['gaji',/\bgaji|salary|payroll|\bthr\b/]];
const NMON={jan:1,feb:2,mar:3,apr:4,mei:5,may:5,jun:6,jul:7,agu:8,agt:8,aug:8,sep:9,okt:10,oct:10,nov:11,des:12,dec:12};
const EWN=['gopay','ovo','dana','linkaja','shopeepay','shopee pay','sakuku','i.saku','isaku','jenius','flazz','doku'];
const nnum=s=>{s=String(s).replace(/[.,]+$/,'');if(/[.,]\d{3}[.,]\d{2}$/.test(s)||/^\d{1,3}[.,]\d{2}$/.test(s))s=s.slice(0,-3);return Number(s.replace(/\D/g,''))};
const ACR=/^(pt|cv|tbk|pln|bca|bri|bni|bsi|btn|kfc|xxi|cgv|mrt|lrt|krl|spbu|bpjs|pdam|ovo|ri|atm|qris)$/;
const titleC=s=>s===s.toUpperCase()&&/[A-Z]/.test(s)?s.toLowerCase().replace(/[a-z0-9']+/g,w=>ACR.test(w)?w.toUpperCase():w[0].toUpperCase()+w.slice(1)):s;
const nkey=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim();
function parseNotif(raw){
  const t=String(raw||'').replace(/\s+/g,' ').trim(),lo=t.toLowerCase();const r={};if(!t)return r;
  // amount: first Rp amount that is not a balance
  const am=[];const re=/(?:rp\.?|idr)\s*:?\s*([0-9][0-9.,]*)/gi;let m;
  while(m=re.exec(t)){const pre=lo.slice(Math.max(0,m.index-24),m.index);am.push({v:nnum(m[1]),bal:/saldo|sisa|balance|limit|tersedia|available/.test(pre)})}
  let pick=am.find(x=>!x.bal&&x.v>0)||am.find(x=>x.v>0);
  if(!pick){const m2=t.match(/(?:sebesar|senilai|nominal|jumlah|amount)\s*:?\s*([0-9][0-9.,]*)/i);if(m2)pick={v:nnum(m2[1])}}
  if(pick&&pick.v)r.amt=pick.v;
  // cards mentioned
  const hit=S.cards.map(c=>{let sc=0;const b=nkey(c.bank);if(b&&lo.includes(b))sc+=2;if(c.preset&&lo.replace(/\s/g,'').includes(c.preset))sc+=2;if(c.last4&&t.includes(c.last4))sc+=3;return[c,sc,b?lo.indexOf(b):-1]}).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
  const ew=hit.filter(x=>x[0].kind==='ewallet'),bk=hit.filter(x=>x[0].kind!=='ewallet');
  // type
  const topup=/top ?-?up|isi saldo|isi ulang saldo/.test(lo);
  const inc=/dana masuk|uang masuk|transfer masuk|diterima|menerima|terima uang|kiriman dari|refund|pengembalian dana|cashback|incoming|received|\bcr\b|\bkredit\b/.test(lo)&&!/kartu kredit|credit card|tagihan kartu/.test(lo);
  if(topup&&ew.length){r.type='tf';r.to=ew[0][0].id;r.card=(bk[0]&&bk[0][0].kind!=='credit'?bk[0][0].id:(S.cards.find(c=>c.kind==='debit')||{}).id);r.note='Top up '+ew[0][0].bank}
  else if(topup&&!ew.length&&EWN.some(w=>lo.includes(w))){r.type='out';const w=EWN.find(w=>lo.includes(w));r.note='Top up '+titleC(w.toUpperCase());if(bk[0])r.card=bk[0][0].id}
  else{r.type=inc?'in':'out';if(hit[0])r.card=hit[0][0].id}
  // merchant / counterpart
  if(!r.note){const stop='(?=\\s+(?:(?:sebesar|senilai|pada|tgl|tanggal|berhasil|telah|dengan|via|menggunakan|melalui|ref|no\\.|sukses|dari|ke)\\b|rp\\.?\\s*\\d|idr\\b)|\\s*[,;:!\\n()`\'"]|\\.(?:\\s|$)|$)';
    const kw=r.type==='in'?/(?:\bdari|\bfrom|pengirim)\s*:?\s+/gi:/(?:\bdi|\bke|kepada|\bat|merchant|toko|penerima|tujuan|pembayaran)\s*:?\s+/gi;
    const cap=new RegExp('^([A-Za-z0-9][A-Za-z0-9&\'.\\-\\/ ]{1,40}?)'+stop,'i');
    for(const km of t.matchAll(kw)){const mm=t.slice(km.index+km[0].length).match(cap);if(!mm)continue;let n=mm[1].trim().replace(/^((?:ke|di|kepada|untuk|rekening|rek\.?|akun|merchant)\s+)+/i,'');const nl=nkey(n);
      if(n.length>1&&!/^(rp|idr|\d)/i.test(n)&&!S.cards.some(c=>nkey(c.bank)===nl)&&!EWN.includes(nl)){r.note=titleC(n);break}}}
  // category
  if(r.type!=='tf'){const L=S.learn||{};const k=nkey(r.note);if(k&&L[k]&&CATS[L[k]])r.cat=L[k];
    else if(!r.cat){const GEN=/^(tagihan|belanja|makan|food|langganan|subscription|internet|pulsa|game|bensin|parkir|kereta|asuransi|cicilan|angsuran|iuran|sewa|pajak)$/;
      for(const[c,rx]of NKW){const all=lo.match(new RegExp(rx.source,'g'));if(all){if(r.type==='in'&&c!=='gaji')continue;if(r.type==='out'&&c==='gaji')continue;r.cat=c;if(!r.note){const sp=all.find(w=>!GEN.test(w.trim()))||all[0];r.note=titleC(sp.trim().toUpperCase())}break}}}
    if(!r.cat)r.cat=r.type==='in'?'masuk':'lainnya'}
  // date
  let d=null;const dm=t.match(/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})\b/);
  if(dm){let y=+dm[3];if(y<100)y+=2000;d=new Date(y,+dm[2]-1,+dm[1])}
  else{const dn=lo.match(/\b(\d{1,2})\s+(jan|feb|mar|apr|mei|may|jun|jul|agu|agt|aug|sep|okt|oct|nov|des|dec)[a-z]*\.?\s+(\d{4})\b/);if(dn)d=new Date(+dn[3],NMON[dn[2]]-1,+dn[1])}
  if(d&&!isNaN(d)&&d<=today&&(today-d)<400*864e5)r.date=ds(d);
  return r;
}

/* ---------- notifikasi bank (iOS 27 Shortcuts) ---------- */
const newInq=()=>{const a=new Uint8Array(18);crypto.getRandomValues(a);return Array.from(a,b=>'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'[b%56]).join('')};
const INQ_URL=c=>DEF_PX+'/inbox/'+S.inq+(c?'?c='+encodeURIComponent(c):'');
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(e){}
  try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';document.body.appendChild(ta);ta.focus();ta.select();ta.setSelectionRange(0,t.length);const ok=document.execCommand('copy');ta.remove();return ok}catch(e){return false}}
const isTxN=t=>{const lo=String(t).toLowerCase();if(!/(?:rp\.?|idr)\s*:?\s*\d/.test(lo)&&!/(?:sebesar|senilai|nominal|jumlah)\s*:?\s*\d/.test(lo))return false;
  const tx=/berhasil|sukses|telah|received|menerima|diterima|terima|masuk|transfer|pembayaran|payment|purchase|transaksi|debit|kredit|tarik tunai|top ?-?up|qris|dibayar|refund|sent|paid/.test(lo);
  const promo=/promo|diskon|voucher|kupon|dapatkan|nikmati|ayo|yuk|hemat|spesial|special offer|hingga rp|s\.?d\.? rp|cashback hingga|min\.? (?:transaksi|belanja)|berlaku/.test(lo);
  return tx&&!(promo&&!/berhasil|received|menerima|diterima|telah/.test(lo))};
function inParse(x){const sp=String(x.text).split(' — '),body=sp.length>1?sp.slice(1).join(' — '):x.text;let p=parseNotif(body);const pf=parseNotif(x.text);
  if(!p.amt)p=pf;else if(pf.type==='in'&&p.type==='out'){p.type='in';if(!IN.includes(p.cat))p.cat='masuk'}const c=x.c&&card(x.c);if(c&&p.type!=='tf')p.card=c.id;if(c&&p.type==='tf'&&!p.card)p.card=c.id;p.date=ds(new Date(x.t));if(x.cat&&p.type!=='tf')p.cat=x.cat;if(p.type!=='tf'&&!(p.type==='in'?IN:OUT).includes(p.cat))p.cat='';return p}
function inGroups(){const L=(S.inbox||[]).slice().sort((a,b)=>a.t-b.t).map(x=>({x,p:inParse(x)}));const used=new Set(),G=[];
  for(const a of L){if(used.has(a.x.id))continue;
    if(a.p.type==='out'||a.p.type==='in'){const b=L.find(y=>!used.has(y.x.id)&&y!==a&&y.p.type===(a.p.type==='out'?'in':'out')&&y.p.amt===a.p.amt&&y.p.card&&a.p.card&&y.p.card!==a.p.card&&Math.abs(y.x.t-a.x.t)<=15*6e4);
      if(b){used.add(a.x.id);used.add(b.x.id);const o=a.p.type==='out'?a:b,i=a.p.type==='out'?b:a;const fc=card(o.p.card);
        if(fc&&fc.kind!=='credit'){G.push({ids:[o.x.id,i.x.id],t:Math.max(a.x.t,b.x.t),texts:[o.x.text,i.x.text],p:{type:'tf',amt:a.p.amt,card:o.p.card,to:i.p.card,note:T('Transfer antar rekening','Between my accounts'),date:o.p.date}});continue}
        used.delete(a.x.id);used.delete(b.x.id)}}
    used.add(a.x.id);G.push({ids:[a.x.id],t:a.x.t,texts:[a.x.text],p:a.p})}
  return G.sort((a,b)=>b.t-a.t)}
let inqBusy=false,inqAt=0;
async function fetchInbox(force){if(!S.inq||inqBusy||!navigator.onLine)return;if(!force&&Date.now()-inqAt<15000)return;inqBusy=true;inqAt=Date.now();
  try{const r=await fetch(INQ_URL(),{cache:'no-store'});if(!r.ok)return;const j=await r.json();const items=Array.isArray(j.items)?j.items:[];if(!items.length)return;
    S.inbox=S.inbox||[];const have=new Set(S.inbox.map(x=>x.id));let n=0;
    for(const x of items)if(x&&x.id&&!have.has(x.id)&&isTxN(x.text)){S.inbox.push({id:String(x.id),t:+x.t||Date.now(),text:String(x.text).slice(0,400),c:x.c?String(x.c).slice(0,20):''});n++}
    S.inbox=S.inbox.slice(-60);save();fetch(INQ_URL()+'?ids='+items.map(x=>x.id).join(','),{method:'DELETE'}).catch(()=>{});
    if(n){render();if(scrim.classList.contains('open')&&sheet.querySelector('#ixList'))inboxSheet()}}
  catch(e){}finally{inqBusy=false}}
function inboxHTML(){const n=(S.inbox||[]).length?inGroups().length:0;if(!n)return'';
  return`<div class="warn" role="status" style="align-items:center"><span>📩</span><span style="flex:1;min-width:0"><b>${n} ${T('transaksi','transaction'+(n>1?'s':''))}</b> ${T('dari notifikasi bank perlu dicek','from bank notifications to review')}</span><button class="bpay" data-inbox>${T('Cek','Review')}</button></div>`}
function inSave(g){const p=g.p;if(!p.amt||!p.card||(p.type==='tf'?!p.to:!p.cat))return false;
  const t=p.type==='tf'?{id:uid(),type:'tf',cat:'transfer',card:p.card,to:p.to,amt:p.amt,note:p.note||'',date:p.date}:{id:uid(),type:p.type,cat:p.cat||(p.type==='in'?'masuk':OUT[0]),card:p.card,amt:p.amt,note:p.note||'',date:p.date};
  if(t.type!=='tf'&&!CATS[t.cat])t.cat=t.type==='in'?'masuk':OUT[0];S.tx.push(t);const s=new Set(g.ids);S.inbox=S.inbox.filter(x=>!s.has(x.id));if(t.note&&t.type!=='tf'){S.learn=S.learn||{};S.learn[nkey(t.note)]=t.cat}return t}
function inboxSheet(){const G=inGroups();if(!G.length){close();render();return}const sc=scrim.classList.contains('open')&&sheet.querySelector('#ixList')?sheet.scrollTop:0;
  const hm=t=>{const d=new Date(t);return d.getDate()+' '+BULAN[d.getMonth()].slice(0,3)+' · '+String(d.getHours()).padStart(2,'0')+'.'+String(d.getMinutes()).padStart(2,'0')};
  const okG=g=>g.p.amt&&g.p.card&&(g.p.type==='tf'?g.p.to:g.p.cat);const row=(g,i)=>{const p=g.p,ok=okG(g);const sign=p.type==='in'?'+':p.type==='tf'?'':'−';const col=p.type==='in'?'var(--pos)':'inherit';
    const what=p.type==='tf'?`⇄ ${esc(cardName(p.card))} → ${esc(cardName(p.to))}`:`<span class="ci" style="color:${CATS[p.cat]?.[1]||'var(--mut)'}">${catIco(p.cat||'lainnya')}</span>${esc(p.cat?CATS[p.cat][0]:T('Pilih kategori','Choose a category'))} · ${esc(p.card?cardName(p.card):T('Kartu belum dikenali','Card not recognised'))}`;
    return`<div class="box ixr" style="padding:12px 14px;margin-top:10px"><div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline"><b class="num" style="font-size:18px;color:${col}">${sign}${rp(p.amt||0)}</b><small style="color:var(--mut);white-space:nowrap">${hm(g.t)}</small></div>
    <div style="display:flex;align-items:center;gap:6px;font-weight:700;font-size:14px;margin-top:4px">${what}</div>${p.note&&p.type!=='tf'?`<div style="font-size:14px;margin-top:2px">${esc(p.note)}</div>`:''}
    ${p.type!=='tf'&&!p.cat?`<div class="ixc">${(p.type==='in'?IN:OUT).map(c=>`<button type="button" data-ixcat="${i}|${c}"><span class="ci" style="color:${CATS[c][1]}">${catIco(c)}</span>${esc(CATS[c][0])}</button>`).join('')}</div>`:''}
    ${g.ids.length>1?`<div style="font-size:12.5px;color:var(--mut);margin-top:4px">${T('Digabung dari 2 notifikasi (keluar & masuk rekening sendiri)','Merged from 2 notifications (out & in between your accounts)')}</div>`:''}
    <details style="margin-top:6px"><summary style="font-size:12.5px;color:var(--mut)">${T('Teks notifikasi','Notification text')}</summary>${g.texts.map(t=>`<div style="font-size:12.5px;color:var(--mut);margin-top:4px">${esc(t)}</div>`).join('')}</details>
    <div class="act" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.3fr);margin-top:10px"><button class="go" data-ixdel="${i}" style="background:var(--sf);color:var(--ink)">${T('Buang','Discard')}</button><button class="go" data-ixed="${i}" style="background:var(--sf);color:var(--ink)">${T('Ubah','Edit')}</button><button class="go" data-ixok="${i}"${ok?'':' disabled style="opacity:.4"'}>${T('Simpan','Save')}</button></div></div>`};
  const okN=G.filter(okG).length;
  sheet.innerHTML=`<div class="grab"></div><h3>${T('Dari notifikasi bank','From bank notifications')}</h3><p class="note" style="margin-top:-4px">${T('Periksa dulu. Simpan kalau sudah benar, Ubah untuk membetulkan, Buang kalau bukan transaksi.','Check each one. Save if correct, Edit to fix, Discard if it is not a transaction.')}</p>
  <div id="ixList">${G.map(row).join('')}</div>${okN>1?`<button class="go" data-ixall style="margin-top:14px">${T('Simpan semua yang terbaca','Save all recognised')} (${okN})</button>`:''}`;
  scrim.classList.add('open');sheet.scrollTop=sc;
  sheet.onclick=e=>{let b;
    if(b=e.target.closest('[data-ixdel]')){const g=G[+b.dataset.ixdel],s=new Set(g.ids),old=S.inbox.slice();S.inbox=S.inbox.filter(x=>!s.has(x.id));save();render();inboxSheet();toast(T('Dibuang','Discarded'),()=>{S.inbox=old;save();render()});return}
    if(b=e.target.closest('[data-ixok]')){const g=G[+b.dataset.ixok];const old=S.inbox.slice();const t=inSave(g);if(!t)return;save();render();inboxSheet();toast(T('Tersimpan','Saved'),()=>{S.tx=S.tx.filter(x=>x.id!==t.id);S.inbox=old;save();render()});return}
    if(b=e.target.closest('[data-ixcat]')){const[i,c]=b.dataset.ixcat.split('|');const g=G[+i];for(const x of S.inbox)if(g.ids.includes(x.id))x.cat=c;save();inboxSheet();return}
    if(e.target.closest('[data-ixall]')){let n=0;for(const g of G)if(inSave(g))n++;save();close();render();toast(T(n+' transaksi tersimpan',n+' transactions saved'));return}
    if(b=e.target.closest('[data-ixed]')){const g=G[+b.dataset.ixed];sheet.onclick=null;addSheet(g.p.card||null,null,g.p.type,g.ids.length>1?null:g.texts[0],{ids:g.ids,p:{...g.p}})}}}
function inqSheet(){if(!S.inq){S.inq=newInq();save()}
  const L=S.cards.slice().sort((a,b)=>(a.kind==='credit')-(b.kind==='credit'));
  sheet.innerHTML=`<div class="grab"></div><h3>${T('Notifikasi bank','Bank notifications')}</h3>
  <div class="bk-info"><span>ⓘ</span><span>${T('Butuh iOS 27. Setiap notifikasi transaksi dari app bank dikirim Shortcuts ke app ini, lalu muncul di Pengeluaran untuk dicek sebelum disimpan. Notifikasi promo diabaikan.','Needs iOS 27. Shortcuts sends each transaction notification from your bank app here; it shows up in Spending for you to check before saving. Promo notifications are ignored.')}</span></div>
  <h2 style="margin-top:4px">1. ${T('Salin alamat untuk kartunya','Copy the address for the card')}</h2>
  <p class="note" style="margin:0 0 8px">${T('Satu alamat per kartu/rekening. Alamat berisi kode pribadi, jangan dibagikan.','One address per card/account. It contains your private code, do not share it.')}</p>
  <div class="iqc">${L.map(c=>`<div class="iqr"><span class="n">${esc(c.bank+' '+c.name)}<small>${c.kind==='credit'?T('Kartu kredit','Credit card'):c.kind==='ewallet'?'E-wallet':T('Rekening','Account')}</small></span><button class="bpay sm" data-iqcp="${esc(c.id)}">${T('Salin alamat','Copy address')}</button></div>`).join('')}</div>
  <h2>2. ${T('Buat automation di Shortcuts','Create the automation in Shortcuts')}</h2>
  <ol class="iqs"><li>${T('Buka <b>Shortcuts</b> → tab <b>Automation</b> → ketuk <b>+</b> → pilih <b>Notification</b>.','Open <b>Shortcuts</b> → <b>Automation</b> tab → tap <b>+</b> → choose <b>Notification</b>.')}</li>
  <li>${T('Ketuk <b>App</b>, pilih app banknya (mis. myBCA).','Tap <b>App</b>, choose the bank app (e.g. myBCA).')}</li>
  <li>${T('<b>Enabled</b> nyala, <b>Notify</b> mati. Kalau ada pilihan, pilih <b>Run Immediately</b>.','<b>Enabled</b> on, <b>Notify</b> off. If offered, choose <b>Run Immediately</b>.')}</li>
  <li>${T('Buat shortcut kosong → <b>Add Action</b> → cari <b>Get Contents of URL</b>.','Create a blank shortcut → <b>Add Action</b> → search <b>Get Contents of URL</b>.')}</li>
  <li>${T('Tempel alamat yang tadi disalin di kolom URL.','Paste the copied address into the URL field.')}</li>
  <li>${T('Ketuk <b>›</b>: <b>Method</b> = <b>POST</b>, <b>Request Body</b> = <b>JSON</b>. Tambah field Text <code>title</code> → Select Variable → <b>Shortcut Input</b> → <b>Title</b>. Tambah field Text <code>body</code> → <b>Shortcut Input</b> → <b>Body</b>.','Tap <b>›</b>: <b>Method</b> = <b>POST</b>, <b>Request Body</b> = <b>JSON</b>. Add a Text field <code>title</code> → Select Variable → <b>Shortcut Input</b> → <b>Title</b>. Add a Text field <code>body</code> → <b>Shortcut Input</b> → <b>Body</b>.')}</li>
  <li>${T('Ketuk <b>Done</b>. Ulangi untuk app bank lain dengan alamat kartunya masing-masing.','Tap <b>Done</b>. Repeat for other bank apps with their own card address.')}</li></ol>
  <h2>3. ${T('Coba','Test')}</h2>
  <button class="go" id="iqTest" style="background:var(--sf);color:var(--ink)">${T('Kirim notifikasi uji','Send a test notification')}</button><p class="note" id="iqSt" style="margin:6px 0 0"></p>
  <button class="go del" id="iqOff" style="margin-top:18px">${T('Matikan & ganti kode','Turn off & reset code')}</button>`;
  scrim.classList.add('open');const q=x=>sheet.querySelector(x);
  sheet.onclick=async e=>{const b=e.target.closest('[data-iqcp]');if(!b)return;const ok=await copyText(INQ_URL(b.dataset.iqcp));b.textContent=ok?T('Tersalin ✓','Copied ✓'):T('Gagal','Failed');toast(ok?T('Alamat tersalin','Address copied'):T('Tidak bisa menyalin otomatis.','Could not copy automatically.'));setTimeout(()=>{if(b.isConnected)b.textContent=T('Salin alamat','Copy address')},2500)};
  q('#iqTest').onclick=async()=>{const st=q('#iqSt');st.style.color='';st.textContent=T('Mengirim…','Sending…');const c=L.find(x=>x.kind!=='credit')||L[0];
    try{const r=await fetch(INQ_URL(c&&c.id),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:'Uji Dompet',body:'Pembayaran Rp1.000,00 di Uji Coba Berhasil.'})});if(!r.ok)throw new Error(r.status);
      const before=(S.inbox||[]).length;await fetchInbox(true);if((S.inbox||[]).length>before){st.style.color='var(--pos)';st.textContent=T('✓ Berhasil. Transaksi uji masuk, buang saja di daftar cek.','✓ Works. The test arrived; discard it in the review list.')}else{st.textContent=T('Terkirim, tapi belum muncul. Coba lagi sebentar.','Sent but not received yet. Try again shortly.')}}
    catch(err){st.style.color='var(--neg)';st.textContent=T('Gagal. Pastikan kode Worker terbaru sudah di-deploy.','Failed. Make sure the latest Worker code is deployed.')}};
  q('#iqOff').onclick=()=>{if(!window.confirm(T('Matikan? Alamat lama berhenti berfungsi dan automation di Shortcuts harus dibuat ulang kalau mau dipakai lagi.','Turn off? The old addresses stop working and the Shortcuts automations must be recreated to use it again.')))return;S.inq='';save();close();render();toast(T('Notifikasi bank dimatikan','Bank notifications turned off'))}}
setTimeout(()=>fetchInbox(true),1500);document.addEventListener('visibilitychange',()=>{if(!document.hidden)fetchInbox(false)});addEventListener('online',()=>fetchInbox(true));
function addSheet(pre,ed,ptype,ptext,inb){
  let parsedNote=null;let type=ed?ed.type:(ptype||'out'),cat=ed?ed.cat:(OUT.includes('makan')?'makan':OUT[0]),ncOpen=false,ncCol=PAL[(S.cats||[]).length%PAL.length];
  const src=S.cards.filter(c=>c.kind!=='credit');
  const q=x=>sheet.querySelector(x);
  const def=ed?ed.card:((typeof pre==='string'&&pre)||ui.open||S.cards[0]?.id);
  const draw=()=>{const cs=type==='out'?OUT:IN;if(type!=='tf'&&!cs.includes(cat))cat=cs[0];
    q('#cats').innerHTML=type==='tf'?'':cs.map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===cat}"><span class="ci" style="color:${CATS[c][1]}">${catIco(c)}</span>${esc(CATS[c][0])}</button>`).join('')+`<button type="button" data-newc style="border-style:dashed;color:var(--mut)">+ Kategori</button><button type="button" data-mngc style="border-style:dashed;color:var(--mut)">Atur</button>`;
    q('#nc').style.display=type!=='tf'&&ncOpen?'':'none';
    q('#cats').style.display=type==='tf'?'none':'';
    sheet.querySelectorAll('#tseg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===type));
    q('#fToF').style.display=type==='tf'?'':'none';q('#fCardL').textContent=type==='tf'?'Dari':'Kartu';
    const cur=q('#fCard').value;const pool=type==='tf'?src:S.cards;q('#fCard').innerHTML=opts(pool,pool.some(c=>c.id===cur)?cur:(pool.some(c=>c.id===def)?def:pool[0]?.id));
    const from=q('#fCard').value,curTo=q('#fTo').value;const tos=S.cards.filter(c=>c.id!==from);q('#fTo').innerHTML=opts(tos,curTo&&curTo!==from&&tos.some(c=>c.id===curTo)?curTo:(tos.find(c=>c.kind==='ewallet')||tos[0])?.id);
    q('#fNote').placeholder=type==='tf'?'mis. Isi saldo e-wallet':type==='in'?'mis. Gaji, bonus':cat==='tagihan'?T('mis. Listrik, Internet','e.g. Power, Internet'):'mis. Makan siang';
    const rb=q('#rbW');if(rb){const on=type==='out'&&cat==='tagihan';rb.style.display=on?'':'none';q('#rbDW').style.display=on&&q('#rbOn').checked?'':'none'}};
  sheet.innerHTML=`<div class="grab"></div><h3>${ed?'Edit transaksi':'Transaksi baru'}</h3>${ed?'':`<button type="button" class="rowbtn" id="pnBtn" style="margin-bottom:12px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="12" height="17" rx="2.5"/><path d="M9 4.5V3h6v1.5M9 10h6M9 14h6M9 18h3"/></svg><span>Tempel notifikasi bank / e-wallet<small>Isi otomatis dari teks notifikasi, SMS, atau email</small></span></button>
  <div id="pn" style="display:none;margin-bottom:12px"><textarea class="bk-ta" id="pnT" style="min-height:84px;font-family:inherit;font-size:15px" placeholder="Tempel teks notifikasi di sini" aria-label="Teks notifikasi"></textarea>
  <div class="act" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr);margin-top:8px"><button type="button" class="go" id="pnClip" style="background:var(--sf);color:var(--ink)">Tempel</button><button type="button" class="go" id="pnGo">Baca</button></div></div>
  <div id="pnInfo"></div>`}<form id="fx" novalidate><div class="seg" id="tseg"><button type="button" data-t="out">Keluar</button><button type="button" data-t="in">Masuk</button><button type="button" data-t="tf">Transfer</button></div>
  <div class="amt"><span>Rp</span><input id="fAmt" inputmode="numeric" autocomplete="off" placeholder="0" aria-label="Jumlah" value="${ed?ed.amt.toLocaleString('id-ID'):''}"></div><div class="err" id="fErr"></div>
  <div class="cats" id="cats"></div>
  <div class="nc" id="nc" style="display:none"><div class="r"><input id="ncN" maxlength="18" placeholder="Nama kategori baru" aria-label="Nama kategori baru"><button type="button" class="go" id="ncAdd">Tambah</button></div><div class="dots2" id="ncP" style="margin-bottom:0"></div></div>
  <div class="row2"><div class="f"><label for="fCard" id="fCardL">Kartu</label><select id="fCard"></select></div><div class="f" id="fToF"><label for="fTo">Ke</label><select id="fTo"></select></div></div>
  ${ed?'':`<label class="tgl" id="rbW" style="display:none"><span>${T('Tagihan rutin tiap bulan','Repeats every month')}<small>${T('Diingatkan sehari sebelum jatuh tempo','Reminder the day before it is due')}</small></span><input type="checkbox" id="rbOn"></label>
  <div class="f" id="rbDW" style="display:none;margin-top:-4px"><label for="rbD">${T('Jatuh tempo tiap tanggal','Due every month on')}</label><select id="rbD">${Array.from({length:31},(_,i)=>`<option value="${i+1}" ${today.getDate()===i+1?'selected':''}>${i+1}</option>`).join('')}</select></div>`}
  <div class="row2"><div class="f"><label for="fNote">Catatan</label><input id="fNote" maxlength="60" value="${esc(ed?.note||'')}"></div><div class="f"><label for="fDate">Tanggal</label><input id="fDate" type="date" value="${ed?ed.date:ds(today)}" max="${ds(today)}"></div></div>
  <button class="go">${ed?'Simpan perubahan':'Simpan'}</button></form>`;
  q('#fCard').innerHTML=opts(S.cards,def);if(ed?.to)q('#fTo').innerHTML=opts(S.cards,ed.to);
  draw();scrim.classList.add('open');
  const a=q('#fAmt');if(!ed)setTimeout(()=>a.focus(),60);
  a.addEventListener('input',()=>{const d=a.value.replace(/\D/g,'').slice(0,13);a.value=d?Number(d).toLocaleString('id-ID'):''});
  q('#fCard').addEventListener('change',draw);q('#rbOn')?.addEventListener('change',draw);q('#fDate').addEventListener('change',()=>{const r=q('#rbD');if(r&&!q('#rbOn').checked)r.value=String(pd(q('#fDate').value||ds(today)).getDate())});
  q('#tseg').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){type=b.dataset.t;draw()}});
  const drawP=()=>{q('#ncP').innerHTML=PAL.map(c=>`<button type="button" data-col="${c}" aria-pressed="${c===ncCol}" style="background:${c}" aria-label="Warna ${c}"></button>`).join('')};drawP();
  q('#ncP').addEventListener('click',e=>{const b=e.target.closest('[data-col]');if(b){ncCol=b.dataset.col;drawP()}});
  const addNc=()=>{const n=q('#ncN').value.trim();if(!n){q('#ncN').focus();return}
    const ex=Object.entries(CATS).find(([k,v])=>v[0].toLowerCase()===n.toLowerCase()&&(type==='in'?IN:OUT).includes(k));
    if(ex){cat=ex[0]}else{const id='u'+uid();S.cats.push({id,name:n,color:ncCol,type:type==='in'?'in':'out',icon:guessIcon(n)});syncCats();save();cat=id}
    ncOpen=false;q('#ncN').value='';draw();toast('Kategori '+n+' ditambahkan')};
  q('#ncAdd').addEventListener('click',addNc);
  q('#ncN').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();addNc()}});
  q('#cats').addEventListener('click',e=>{if(e.target.closest('[data-mngc]')){catSheet();return}if(e.target.closest('[data-newc]')){ncOpen=!ncOpen;draw();if(ncOpen)q('#ncN').focus();return}const b=e.target.closest('[data-c]');if(b){cat=b.dataset.c;draw()}});
  const applyP=(txt,pp)=>{const p=pp||parseNotif(txt);const info=q('#pnInfo');
    if(!p.amt){info.innerHTML=`<div class="warn" style="margin:0 0 12px"><span>⚠</span><span>Nominal tidak ditemukan. Pastikan teks berisi jumlah seperti "Rp 50.000".</span></div>`;return}
    a.value=p.amt.toLocaleString('id-ID');type=p.type;if(p.cat)cat=p.cat;draw();
    if(p.card&&[...q('#fCard').options].some(o=>o.value===p.card)){q('#fCard').value=p.card;draw()}
    if(p.to&&[...q('#fTo').options].some(o=>o.value===p.to))q('#fTo').value=p.to;
    q('#fNote').value=p.note||'';if(p.date)q('#fDate').value=p.date;parsedNote=p.note||null;
    const parts=[rp(p.amt),type==='tf'?'Transfer':type==='in'?'Masuk':'Keluar'];if(type!=='tf')parts.push(CATS[cat][0]);if(p.note)parts.push(p.note);
    info.innerHTML=`<div class="bk-info" style="border-color:color-mix(in srgb,var(--pos) 40%,transparent)"><span style="color:var(--pos);font-weight:800">✓</span><span><b>Terbaca:</b> ${esc(parts.join(' · '))}${p.card?'':'<br><span style="color:var(--mut)">Kartu tidak dikenali, pilih manual.</span>'}<br><span style="color:var(--mut)">Periksa dulu, lalu Simpan.</span></span></div>`;
    q('#pn').style.display='none'};
  if(!ed){q('#pnBtn').addEventListener('click',()=>{const o=q('#pn').style.display==='none';q('#pn').style.display=o?'':'none';if(o)q('#pnT').focus()});
    q('#pnGo').addEventListener('click',()=>{const v=q('#pnT').value.trim();if(!v){q('#pnT').focus();return}applyP(v)});
    q('#pnT').addEventListener('paste',()=>setTimeout(()=>{const v=q('#pnT').value.trim();if(v)applyP(v)},0));
    q('#pnClip').addEventListener('click',async()=>{try{const v=await navigator.clipboard.readText();if(v){q('#pnT').value=v;applyP(v);return}}catch(e){}q('#pnT').focus();toast('Tekan lama di kotak teks lalu pilih Tempel')});
    if(ptext||inb){if(ptext)q('#pnT').value=ptext;applyP(ptext,inb&&inb.p)}}
  q('#fx').addEventListener('submit',e=>{e.preventDefault();const amt=Number(a.value.replace(/\D/g,''));const date=q('#fDate').value||ds(today);const err=m=>{q('#fErr').textContent=m};
    if(!amt){err('Isi jumlahnya dulu.');a.focus();return}
    if(!S.cards.length)return err('Tambah kartu atau e-wallet dulu.');
    const card=q('#fCard').value,to=q('#fTo').value,note=q('#fNote').value.trim();
    if(type==='tf'&&(!card||!to||card===to))return err('Pilih kartu asal dan tujuan yang berbeda.');
    if(type!=='in'){const c=S.cards.find(x=>x.id===card);if(c){let av=avail(c);if(ed&&ed.card===card&&ed.type!=='in')av+=ed.amt;const sig=card+'|'+amt;
      if(amt>av&&q('#fx').dataset.neg!==sig){q('#fx').dataset.neg=sig;return err(c.kind==='credit'?T('Melebihi sisa limit '+c.bank+' ('+rp(Math.max(0,av))+'). Tekan Simpan lagi untuk tetap mencatat.','Exceeds the available credit on '+c.bank+' ('+rp(Math.max(0,av))+'). Press Save again to record anyway.'):T('Saldo '+c.bank+' '+c.name+' tidak cukup (sisa '+rp(av)+'), nanti jadi minus. Tekan Simpan lagi untuk tetap mencatat.','Not enough balance in '+c.bank+' '+c.name+' ('+rp(av)+'). Press Save again to record anyway.'))}}}
    const key=x=>x[0]+(x[1]>=1?'!':'');const before=budgetWarn().map(key);
    const data=type==='tf'?{type,cat:'transfer',card,to,amt,note,date}:{type,cat,card,amt,note,date};
    let nb=null;if(ed){delete ed.to;Object.assign(ed,data)}else{const nt={id:uid(),...data};S.tx.push(nt);if(inb&&S.inbox){const g=new Set(inb.ids);S.inbox=S.inbox.filter(x=>!g.has(x.id))}
      if(type==='out'&&cat==='tagihan'&&q('#rbOn')?.checked){const day=+q('#rbD').value;const dd=pd(date);nb={id:'b'+uid(),name:note||CATS.tagihan[0],amt,day,card:card,paid:{}};nb.paid[mk(dueIn(nb,dd.getFullYear(),dd.getMonth()))]=nt.id;nt.bill=nb.id;S.bills.push(nb)}}
    if(type!=='tf'&&note&&(parsedNote||ed)){S.learn=S.learn||{};S.learn[nkey(note)]=cat}
    save();close();if(ui.v==='spend')ui.m=periodOf(pd(date)).s;render();
    const nw=budgetWarn().filter(x=>!before.includes(key(x)));
    if(type==='out'&&nw.length){const x=nw[0];toast(x[1]>=1?`⚠ Anggaran ${x[0]} terlewati (${Math.round(x[1]*100)}%)`:`⚠ Anggaran ${x[0]} sudah ${Math.round(x[1]*100)}%`)}
    else toast(nb?T('Tersimpan. '+nb.name+' diingatkan tiap tanggal '+nb.day,'Saved. '+nb.name+' repeats on day '+nb.day):ed?'Transaksi diperbarui':type==='tf'?'Transfer tercatat':'Transaksi tersimpan')});
}
function txSheet(id){const t=S.tx.find(x=>x.id===id);if(!t)return;if(t.type==='sv'||t.type==='sw')return goalSheet(t.goal);const x=pd(t.date);const tf=t.type==='tf';const[c,col]=tf?['Transfer','#64748b']:(CATS[t.cat]||CATS.lainnya);
  sheet.innerHTML=`<div class="grab"></div><span class="ic" style="background:${col}22;color:${col};width:48px;height:48px;font-size:${tf?22:16}px;margin-bottom:10px">${tf?'⇄':catIco(t.cat)}</span><h3>${esc(t.note||c)}</h3><div class="big num ${t.type==='in'?'in':''}">${tf?'':t.type==='in'?'+':'−'}${rp(t.amt)}</div>
  <div class="kv" style="margin:14px 0 18px">${tf?`<span>Dari</span><span></span><span>${esc(cardName(t.card))}</span><span>Ke</span><span></span><span>${esc(cardName(t.to))}</span>`:`<span>Kategori</span><span></span><span>${esc(c)}</span><span>Kartu</span><span></span><span>${esc(cardName(t.card))}</span>`}<span>Tanggal</span><span></span><span>${HARI[x.getDay()]}, ${x.getDate()} ${BULAN[x.getMonth()]} ${x.getFullYear()}</span></div>
  <div class="act" style="margin:0"><button class="go" id="edt">Edit transaksi</button><button class="go del" id="del" style="padding-inline:18px">Hapus</button></div>`;scrim.classList.add('open');
  sheet.querySelector('#edt').addEventListener('click',()=>addSheet(null,t));
  sheet.querySelector('#del').addEventListener('click',()=>{const i=S.tx.indexOf(t);S.tx.splice(i,1);const pb=[];for(const b of S.bills)for(const k in b.paid)if(b.paid[k]===t.id){pb.push([b,k]);delete b.paid[k]}save();close();render();toast('Transaksi dihapus',()=>{S.tx.splice(i,0,t);for(const[b,k]of pb)b.paid[k]=t.id;save();render()})});
}
function cardSheet(c){
  const ed=!!c;let kind=c?c.kind:ui.kind,theme=c?c.theme:THEMES[S.cards.length%THEMES.length];
  let pre=c?(c.preset||'lain'):'gopay';
  const num=v=>Number(String(v).replace(/\D/g,''));
  sheet.innerHTML=`<div class="grab"></div><h3>${ed?'Edit kartu':'Tambah kartu'}</h3><form id="fc" novalidate>
  <div class="prev" id="cPrev"></div>
  <div class="seg" id="cKind" style="margin-bottom:14px">${Object.entries(KIND).map(([k,l])=>`<button type="button" data-kd="${k}" ${ed&&k!==kind?'disabled style="opacity:.35"':''}>${l}</button>`).join('')}</div>
  <div id="cPreF"><div class="f"><label>Pilih e-wallet</label></div><div class="cats" id="cPre">${Object.entries(PRE).map(([k,[n,t]])=>`<button type="button" data-pre="${k}"><i class="${t}"></i>${n}</button>`).join('')}<button type="button" data-pre="lain"><i style="background:var(--mut)"></i>Lainnya</button></div></div>
  <div class="f" id="cBF"><label for="cB" id="cBl">Nama bank</label><input id="cB" maxlength="20" autocomplete="off" placeholder="Ketik atau pilih bank" role="combobox" aria-autocomplete="list" aria-controls="cSug" value="${esc(c&&!c.preset?c.bank:'')}"><div class="sug" id="cSug" role="listbox"></div></div>
  <div class="rowa"><div class="f"><label for="cN">Nama kartu / akun</label><input id="cN" maxlength="22" autocomplete="off" value="${esc(c?.name||'')}"></div><div class="f" id="cLF"><label for="cL">4 digit akhir no. HP</label><input id="cL" inputmode="numeric" maxlength="4" placeholder="Opsional" autocomplete="off" value="${esc(c?.last4||'')}"></div></div>
  <div class="rowa"><div class="f"><label for="cA" id="cAl">Saldo saat ini (Rp)</label><input id="cA" inputmode="numeric" autocomplete="off" value="${c?Math.max(0,Math.round(c.kind==='credit'?c.limit:bal(c))).toLocaleString('id-ID'):''}"></div><div class="f" id="cDueF"><label for="cD">Tgl jatuh tempo</label><input id="cD" type="number" min="1" max="28" value="${c?.due||25}"></div></div>
  <div id="cSwF"><div class="f"><label>Warna kartu</label></div><div class="swat" id="cSw"></div></div>
  <div class="err" id="cErr"></div><button class="go">${ed?'Simpan perubahan':'Tambah'}</button></form>`;
  const q=x=>sheet.querySelector(x);
  if(!THEMES.includes(theme)&&!String(theme).startsWith('b:'))theme=THEMES[S.cards.length%THEMES.length];
  const usePre=()=>kind==='ewallet'&&PRE[pre];
  const cur=()=>usePre()?{bank:PRE[pre][0],theme:PRE[pre][1],preset:pre}:{bank:q('#cB').value.trim(),theme,preset:''};
  const show=(id,on)=>{q(id).style.display=on?'':'none'};
  const upd=()=>{const e=kind==='ewallet',cr=kind==='credit';
    sheet.querySelectorAll('[data-kd]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.kd===kind));
    const bk=kind!=='ewallet'?bankKey(q('#cB').value):null;
    const sw=(bk?['b:'+bk]:[]).concat(THEMES);
    q('#cSw').innerHTML=sw.map((t,i)=>t.startsWith('b:')?`<button type="button" class="bkx" style="--a:${BANKS[bk][1]};--b:${BANKS[bk][2]}" data-th="${t}" aria-pressed="${t===theme}" aria-label="Warna ${esc(BANKS[bk][0])}"></button>`:`<button type="button" class="${t}" data-th="${t}" aria-pressed="${t===theme}" aria-label="Warna ${i+1}"></button>`).join('');
    sheet.querySelectorAll('[data-pre]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pre===pre));
    show('#cPreF',e);show('#cBF',!usePre());show('#cLF',e);show('#cDueF',cr);show('#cSwF',!usePre());
    q('#cBl').textContent=e?'Nama e-wallet':'Nama bank';
    q('#cAl').textContent=cr?'Limit (Rp)':'Saldo saat ini (Rp)';
    const a=num(q('#cA').value),k=cur();
    q('#cPrev').innerHTML=face({id:'__p',kind,theme:k.theme,bank:k.bank||(e?'E-Wallet':'Bank'),name:q('#cN').value.trim()||(e?'Akun saya':'Kartu saya'),last4:q('#cL').value,start:a,limit:a,due:1})};
  upd();scrim.classList.add('open');
  q('#cKind').addEventListener('click',e=>{const b=e.target.closest('[data-kd]');if(b&&!b.disabled){kind=b.dataset.kd;upd()}});
  q('#cPre').addEventListener('click',e=>{const b=e.target.closest('[data-pre]');if(b){pre=b.dataset.pre;upd();if(pre==='lain')q('#cB').focus()}});
  q('#cSw').addEventListener('click',e=>{const b=e.target.closest('[data-th]');if(b){theme=b.dataset.th;upd()}});
  q('#cA').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,13);e.target.value=d?Number(d).toLocaleString('id-ID'):''});
  q('#cL').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,4)});
  const sug=q('#cSug'),cB=q('#cB');
  const drawSug=()=>{if(kind==='ewallet'){sug.classList.remove('on');return}const v=cB.value.trim().toLowerCase();
    let ks=Object.keys(BANKS);if(v)ks=ks.filter(k=>BANKS[k][0].toLowerCase().includes(v)).sort((a,b)=>BANKS[b][0].toLowerCase().startsWith(v)-BANKS[a][0].toLowerCase().startsWith(v));
    if(v&&ks.length===1&&BANKS[ks[0]][0].toLowerCase()===v){sug.classList.remove('on');return}
    sug.innerHTML=ks.map(k=>`<button type="button" role="option" data-bk="${k}"><i class="bkx" style="--a:${BANKS[k][1]};--b:${BANKS[k][2]}"></i>${esc(BANKS[k][0])}</button>`).join('')+(v&&!ks.length?`<small>Tidak ada di daftar, "${esc(cB.value.trim())}" akan dipakai sebagai nama bank.</small>`:'');
    sug.classList.add('on')};
  cB.addEventListener('focus',drawSug);
  cB.addEventListener('input',()=>{const k=bankKey(cB.value);if(k)theme='b:'+k;else if(String(theme).startsWith('b:'))theme=THEMES[0];drawSug()});
  cB.addEventListener('blur',()=>setTimeout(()=>sug.classList.remove('on'),120));
  cB.addEventListener('keydown',e=>{if(e.key==='Escape'&&sug.classList.contains('on')){e.stopPropagation();sug.classList.remove('on')}});
  sug.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-bk]');e.preventDefault();if(b){cB.value=BANKS[b.dataset.bk][0];theme='b:'+b.dataset.bk;sug.classList.remove('on');upd()}});
  sug.addEventListener('click',e=>{const b=e.target.closest('[data-bk]');if(!b)return;cB.value=BANKS[b.dataset.bk][0];theme='b:'+b.dataset.bk;sug.classList.remove('on');upd();q('#cN').focus()});
  q('#fc').addEventListener('input',upd);
  q('#fc').addEventListener('submit',e=>{e.preventDefault();
    const k=cur(),name=q('#cN').value.trim(),amt=num(q('#cA').value),due=Math.max(1,Math.min(28,Number(q('#cD').value)||1)),l4=kind==='ewallet'?q('#cL').value:'';
    const err=m=>{q('#cErr').textContent=m};
    if(!k.bank)return err(kind==='ewallet'?'Isi nama e-wallet.':'Isi nama bank.');
    if(l4&&!/^\d{4}$/.test(l4))return err('Nomor HP harus 4 digit, atau kosongkan saja.');
    if(kind==='credit'&&!amt)return err('Isi limit kartu kredit.');
    const base={...k,name:name||(kind==='ewallet'?'Akun saya':'Kartu saya'),last4:l4};
    if(ed){Object.assign(c,base);if(kind==='credit'){c.limit=amt;c.due=due}else{c.start=(c.start||0)+amt-bal(c)}}
    else{const n={id:uid(),kind,...base};if(kind==='credit'){n.limit=amt;n.due=due}else n.start=amt;S.cards.push(n);ui.kind=kind;ui.deal=true}
    save();close();render();toast(ed?'Kartu diperbarui':(kind==='ewallet'?'E-wallet ditambahkan':'Kartu ditambahkan'))});
}
function catSheet(editId){
  const ed=(S.cats||[]).find(c=>c.id===editId);let col=ed?ed.color:PAL[(S.cats||[]).length%PAL.length],typ=ed?ed.type:'out',icn=ed?(ed.icon||guessIcon(ed.name)):'tag',icnSet=!!ed;
  const cnt=id=>S.tx.filter(t=>t.cat===id).length;
  const row=(id,custom)=>{const[n,c]=CATS[id];return`<div class="kl"><span class="ic" style="background:${c}22;color:${c}">${catIco(id)}</span><span><div style="font-weight:700">${esc(n)}</div><div style="font-size:13px;color:var(--mut)">${custom?'Kategori saya':'Bawaan'} · ${cnt(id)} transaksi</div></span>${custom?`<button type="button" class="rb" data-ke="${id}" aria-label="Edit ${esc(n)}">${IC.ed}</button><button type="button" class="rb" data-kd2="${id}" aria-label="Hapus ${esc(n)}">${IC.del}</button>`:`<span></span><button type="button" class="rb" data-kh="${id}" aria-label="Hapus ${esc(n)}">${IC.del}</button>`}</div>`};
  const hrow=id=>{const[n,c]=CATS[id];return`<div class="kl" style="opacity:.7"><span class="ic" style="background:${c}22;color:${c}">${catIco(id)}</span><span><div style="font-weight:700">${esc(n)}</div><div style="font-size:13px;color:var(--mut)">Dihapus · ${cnt(id)} transaksi lama tetap tersimpan</div></span><span></span><button type="button" class="lnk" data-kr="${id}" style="font-weight:700">Pulihkan</button></div>`};
  sheet.innerHTML=`<div class="grab"></div><h3>${ed?'Edit kategori':'Kelola kategori'}</h3><form id="fk" novalidate>
  <div class="seg" id="kT" style="margin-bottom:12px"><button type="button" data-kt="out">Pengeluaran</button><button type="button" data-kt="in">Pemasukan</button></div>
  <div class="nc" style="margin:0 0 6px"><div class="r"><input id="kN" maxlength="18" placeholder="Nama kategori baru" value="${esc(ed?.name||'')}" aria-label="Nama kategori"><button class="go">${ed?'Simpan':'Tambah'}</button></div><div class="dots2" id="kP" style="margin-bottom:0"></div><div style="font-size:13px;font-weight:700;color:var(--mut);margin:12px 0 6px">Ikon</div><div class="icg" id="kI"></div></div>
  <div class="err" id="kE" style="margin:6px 0"></div></form>${ed?`<button class="go" id="kBack" style="background:var(--sf);color:var(--ink)">Batal edit</button>`:`<div id="kL"></div>`}`;
  const q=x=>sheet.querySelector(x);
  const upd=()=>{sheet.querySelectorAll('[data-kt]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.kt===typ);if(ed)b.disabled=b.dataset.kt!==typ});
    q('#kP').innerHTML=PAL.map(c=>`<button type="button" data-col="${c}" aria-pressed="${c===col}" style="background:${c}" aria-label="Warna ${c}"></button>`).join('');
    q('#kI').innerHTML=CI_KEYS.filter(k=>!['swap'].includes(k)).map(k=>`<button type="button" data-icn="${k}" aria-pressed="${k===icn}" style="--c:${col}" aria-label="Ikon ${k}">${cic(k)}</button>`).join('');
    if(q('#kL')){const ids=typ==='in'?IN:OUT;const mine=ids.filter(id=>id.startsWith('u'));q('#kL').innerHTML=(mine.length?`<h2 style="margin-top:14px">Kategori saya</h2>`+mine.map(id=>row(id,1)).join(''):`<p class="note" style="margin-top:12px">Belum ada kategori buatan sendiri untuk ${typ==='in'?'pemasukan':'pengeluaran'}.</p>`)+`<h2>Bawaan</h2>`+ids.filter(id=>!id.startsWith('u')).map(id=>row(id,0)).join('')+(()=>{const H=((S.hcats)||[]).filter(k=>(typ==='in'?BASE_IN:BASE_OUT).includes(k));return H.length?`<h2>Dihapus</h2>`+H.map(hrow).join(''):''})()}};
  upd();scrim.classList.add('open');
  q('#kT').addEventListener('click',e=>{const b=e.target.closest('[data-kt]');if(b&&!b.disabled){typ=b.dataset.kt;upd()}});
  q('#kP').addEventListener('click',e=>{const b=e.target.closest('[data-col]');if(b){col=b.dataset.col;upd()}});
  q('#kI').addEventListener('click',e=>{const b=e.target.closest('[data-icn]');if(b){icn=b.dataset.icn;icnSet=true;upd()}});
  q('#kN').addEventListener('input',()=>{if(icnSet)return;const g=guessIcon(q('#kN').value);if(g!==icn){icn=g;sheet.querySelectorAll('[data-icn]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.icn===icn))}});
  q('#kBack')?.addEventListener('click',()=>catSheet());
  q('#kL')?.addEventListener('click',e=>{let b;
    if(b=e.target.closest('[data-ke]'))catSheet(b.dataset.ke);
    else if(b=e.target.closest('[data-kh]')){const id=b.dataset.kh;const pool=typ==='in'?IN:OUT;if(pool.length<=1){q('#kE').textContent='Minimal harus ada satu kategori.';return}
      S.hcats=[...new Set([...(S.hcats||[]),id])];if(S.budget?.cats)delete S.budget.cats[id];if(ui.hi===id)ui.hi=null;syncCats();save();render();catSheet();
      toast(`${CATS[id][0]} dihapus`,()=>{S.hcats=(S.hcats||[]).filter(k=>k!==id);syncCats();save();render();if(scrim.classList.contains('open'))catSheet()})}
    else if(b=e.target.closest('[data-kr]')){const id=b.dataset.kr;S.hcats=(S.hcats||[]).filter(k=>k!==id);syncCats();save();render();catSheet();toast(`${CATS[id][0]} dipulihkan`)}
    else if(b=e.target.closest('[data-kd2]')){const id=b.dataset.kd2,k=S.cats.find(c=>c.id===id);if(!k)return;const old=JSON.stringify(S);const n=cnt(id);const to=k.type==='in'?'masuk':'lainnya';
      for(const t of S.tx)if(t.cat===id)t.cat=to;if(S.budget?.cats)delete S.budget.cats[id];S.cats=S.cats.filter(c=>c.id!==id);if(ui.hi===id)ui.hi=null;syncCats();save();render();catSheet();
      toast(`${k.name} dihapus${n?', '+n+' transaksi dipindah ke '+CATS[to][0]:''}`,()=>{S=JSON.parse(old);syncCats();save();render();if(scrim.classList.contains('open'))catSheet()})}});
  q('#fk').addEventListener('submit',e=>{e.preventDefault();const n=q('#kN').value.trim();if(!n){q('#kE').textContent='Isi nama kategori.';return}
    const hidN=Object.entries(CATS).find(([k,v])=>((S.hcats)||[]).includes(k)&&v[0].toLowerCase()===n.toLowerCase());if(hidN&&!ed){S.hcats=S.hcats.filter(k=>k!==hidN[0]);syncCats();save();render();catSheet();toast(hidN[1][0]+' dipulihkan');return}
    const dup=Object.entries(CATS).some(([k,v])=>k!==editId&&v[0].toLowerCase()===n.toLowerCase());if(dup){q('#kE').textContent='Nama kategori sudah ada.';return}
    if(ed)Object.assign(ed,{name:n,color:col,icon:icn});else S.cats.push({id:'u'+uid(),name:n,color:col,type:typ,icon:icn});
    syncCats();save();render();catSheet();toast(ed?'Kategori diperbarui':'Kategori '+n+' ditambahkan')});
}
function animDel(id){if(flyBusy)flyBusy();ui.open=null;const sec=det.querySelector('.detail'),dim=det.querySelector('.dim'),fl=sec&&sec.querySelector('.flip');
  const before=new Map([...app.querySelectorAll('.stack [data-card]')].map(b=>[b.dataset.card,b.getBoundingClientRect().top]));
  const fin=()=>{det.innerHTML='';det.style.pointerEvents='';render();let i=0;
    for(const b of app.querySelectorAll('.stack [data-card]')){const y0=before.get(b.dataset.card);if(y0==null)continue;const dy=y0-b.getBoundingClientRect().top;if(Math.abs(dy)<1)continue;
      b.animate([{transform:`translateY(${dy}px)`},{transform:'none'}],{duration:560,delay:i++*45,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})}};
  if(!sec||!fl||matchMedia('(prefers-reduced-motion: reduce)').matches){fin();return}
  det.style.pointerEvents='none';
  for(const x of sec.querySelectorAll(':scope > *'))if(!x.contains(fl))x.animate([{opacity:1},{opacity:0}],{duration:180,easing:'ease-out',fill:'forwards'});
  for(let x=fl.parentElement;x&&x!==sec;x=x.parentElement)for(const y of x.children)if(y!==fl&&!y.contains(fl))y.animate([{opacity:1},{opacity:0}],{duration:180,easing:'ease-out',fill:'forwards'});
  sec.style.background='transparent';sec.style.boxShadow='none';sec.style.backdropFilter='none';sec.style.webkitBackdropFilter='none';
  const a=fl.animate([{transform:'none',opacity:1,filter:'blur(0px)'},{transform:'scale(.97)',opacity:1,filter:'blur(0px)',offset:.25},{transform:'translateY(-8px) scale(.9)',opacity:0,filter:'blur(3px)'}],{duration:480,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
  if(dim)dim.animate([{opacity:getComputedStyle(dim).opacity},{opacity:0}],{duration:480,delay:80,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
  let done=false;const go=()=>{if(done)return;done=true;fin()};a.onfinish=go;setTimeout(go,750)}
function delSheet(c){
  const n=S.tx.filter(t=>touches(t,c.id)).length;
  sheet.innerHTML=`<div class="grab"></div><h3>Hapus ${esc(c.bank+' '+c.name)}?</h3><p style="color:var(--mut);margin:0 0 16px">${n?n+' transaksi di kartu ini ikut terhapus.':'Belum ada transaksi di kartu ini.'}</p><button class="go del" id="cdel">Hapus kartu</button><button class="go" id="ccan" style="background:var(--sf);color:var(--ink);margin-top:8px">Batal</button>`;
  scrim.classList.add('open');
  sheet.querySelector('#ccan').addEventListener('click',close);
  sheet.querySelector('#cdel').addEventListener('click',()=>{const old=JSON.stringify(S);const gone=new Set(S.tx.filter(t=>touches(t,c.id)).map(t=>t.id));
    S.cards=S.cards.filter(x=>x.id!==c.id);S.tx=S.tx.filter(t=>!gone.has(t.id));for(const b of S.bills)for(const k in b.paid)if(gone.has(b.paid[k]))delete b.paid[k];
    save();close();animDel(c.id);toast('Kartu dihapus',()=>{S=JSON.parse(old);save();ui.anim=true;render()})});
}
det.addEventListener('click',e=>{const t=e.target;const c=card(ui.open);if(!c)return;let b;
  if(t.closest('[data-x]'))closeDetail();
  else if(b=t.closest('[data-flip]'))b.classList.toggle('back');
  else if(t.closest('[data-edit]'))cardSheet(c);
  else if(t.closest('[data-delc]'))delSheet(c);
  else if(t.closest('[data-addtx]'))addSheet(c.id);
  else if(t.closest('[data-tf]')){if(c.kind==='credit'){const s0=S.cards.find(x=>x.kind!=='credit');addSheet(s0?.id,null,'tf');const to=sheet.querySelector('#fTo');if(to&&s0)to.innerHTML=opts(S.cards.filter(x=>x.id!==s0.id),c.id)}else addSheet(c.id,null,'tf')}
  else if(b=t.closest('[data-tx]'))txSheet(b.dataset.tx);
});
let tt;const tEl=document.getElementById('toast');let undoFn=null;
function toast(msg,undo){document.getElementById('toastT').textContent=msg;undoFn=undo||null;document.getElementById('toastU').style.display=undo?'':'none';tEl.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>tEl.classList.remove('on'),4500)}
document.getElementById('toastU').addEventListener('click',()=>{if(undoFn)undoFn();undoFn=null;tEl.classList.remove('on')});

document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;if(motionOK())b.querySelector('svg')?.animate([{transform:'scale(1)'},{transform:'scale(.78)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:420,easing:'ease-out'});if(b.dataset.v!==ui.v)go(b.dataset.v)});
document.getElementById('addBtn').addEventListener('click',()=>addSheet());
app.addEventListener('click',e=>{
  const t=e.target;let b;
  if(t.closest('[data-inbox]')){inboxSheet()}
  else if(t.closest('[data-bkopen]')){backupSheet()}
  else if(b=t.closest('[data-ccpay]')){const c=card(b.dataset.ccpay),s0=S.cards.find(x=>x.kind!=='credit');if(!c||!s0){toast(T('Tambah rekening atau e-wallet dulu.','Add an account or e-wallet first.'));return}addSheet(s0.id,null,'tf');const to=sheet.querySelector('#fTo');if(to)to.innerHTML=opts(S.cards.filter(x=>x.id!==s0.id),c.id);const a=sheet.querySelector('#fAmt')||sheet.querySelector('input[inputmode=numeric]');const ow=ccDue(c).owe;if(a&&ow){a.value=ow.toLocaleString('id-ID');a.dispatchEvent(new Event('input',{bubbles:true}))}}
  else if(t.closest('[data-bknow]')){S.bkSnooze=ds(today);save();render()}
  else if(b=t.closest('[data-paybill]')){payBillNow(b.dataset.paybill)}
  else if(b=t.closest('[data-bill]')){billSheet(b.dataset.bill)}
  else if(t.closest('#addBill')){billSheet()}
  else if(b=t.closest('[data-pstart]')){pStartSheet()}
  else if(t.closest('[data-calv]')){ui.cal=!ui.cal;if(!ui.cal)ui.day=null;render()}
  else if(b=t.closest('[data-day]')){ui.day=ui.day===b.dataset.day?null:b.dataset.day;render();if(ui.day)setTimeout(()=>document.getElementById('txh')?.scrollIntoView({behavior:'smooth',block:'start'}),60)}
  else if(b=t.closest('[data-m]')){const d=Number(b.dataset.m);const n=periodShift(periodOf(ui.m||today),d).s;if(n<=today){ui.m=n;ui.hi=null;ui.day=null;ui.anim=true;render()}}
  else if(b=t.closest('[data-hi]')){ui.hi=ui.hi===b.dataset.hi?null:b.dataset.hi;render();if(ui.hi&&b.classList.contains('cat'))document.getElementById('txh')?.scrollIntoView({behavior:'smooth',block:'start'})}
  else if(t.closest('#mngCat'))catSheet();
  else if(b=t.closest('path[data-c],circle[data-c]')){ui.hi=ui.hi===b.dataset.c?null:b.dataset.c;render()}
  else if(b=t.closest('[data-k]')){ui.kind=b.dataset.k;ui.deal=true;ui.anim=true;render()}
  else if(b=t.closest('[data-card]')){b.classList.add('lift');const id=b.dataset.card;setTimeout(()=>openDetail(id),120)}
  else if(t.closest('#addCard,#addCard2'))cardSheet();
  else if(b=t.closest('[data-tx]'))txSheet(b.dataset.tx);
  else if(t.closest('[data-eye]')){S.hide=!S.hide;save();render()}
  else if(t.closest('button[data-themebtn]'))modeSheet();
  else if(t.closest('#setB,#setB2,#setB3'))budgetSheet();
  else if(t.closest('#openRecap'))recapSheet();
  else if(b=t.closest('[data-goal]'))goalSheet(b.dataset.goal);
  else if(t.closest('#addGoal,#addGoal2'))goalForm();
  else if(b=t.closest('[data-aseg]')){ui.aseg=b.dataset.aseg;ui.anim=true;render()}
  else if(t.closest('#addInv,#addInv2'))invSheet();
  else if(b=t.closest('[data-inv]'))invSheet((S.inv||[]).find(x=>x.id===b.dataset.inv));
  else if(t.closest('[data-pxr]'))fetchPx(true);
  else if(t.closest('[data-pxset]'))pxSheet();
  else if(t.closest('#clr')){const old=JSON.stringify(S);S={cards:S.cards,tx:[],bills:[],sample:false,v:8,inv:[],px:{},pxUrl:S.pxUrl,budget:S.budget,hide:S.hide,mode:S.mode,lang:S.lang,motion:S.motion,learn:S.learn,cats:S.cats,goals:S.goals.map(g=>({...g}))};save();render();toast('Data contoh dihapus',()=>{S=JSON.parse(old);save();render()})}
});
applyLang();applyMotion();
ui.anim=true;render();
/* ---------- splash (coin drop) ---------- */
(function(){const sp=document.getElementById('splash');if(!sp)return;const q=x=>sp.querySelector(x),qa=x=>sp.querySelectorAll(x);
  let run=0;const done=k=>{if(k!==run||sp.style.display==='none')return;window.__spOn=false;sp.style.display='none';document.documentElement.style.background='';document.documentElement.style.overflow='';try{syncTC()}catch(e){}};
  if(!sp.animate){sp.remove();window.__spOn=false;document.documentElement.style.background='';return}
  const dust=q('#spDust');for(let i=0;i<18;i++){const d=document.createElement('div');d.className='sp-dust';d.style.left=(6+Math.random()*88)+'%';d.style.top=(8+Math.random()*84)+'%';d.dataset.z=(1+Math.random()*1.6).toFixed(2);dust.appendChild(d)}
  const spk=q('#spSpk');for(let i=0;i<8;i++){const d=document.createElement('div');d.className='sp-spk';d.dataset.a=i*45;spk.appendChild(d)}
  const E='cubic-bezier(.22,.9,.24,1)',H=320,A=(el,k,o)=>el.animate(k,Object.assign({fill:'both',easing:E},o,{delay:((o&&o.delay)||0)+H}));
  function play(){const me=++run;window.__spT=performance.now();sp.getAnimations({subtree:true}).forEach(a=>a.cancel());sp.style.top=(window.scrollY||0)+'px';document.documentElement.style.overflow='hidden';try{__fh()}catch(e){}sp.style.display='';window.__spOn=true;document.documentElement.style.background=__spC();try{syncTC()}catch(e){}
  requestAnimationFrame(()=>{
  A(q('.sp-a1'),[{opacity:0,transform:'translate(0,0)'},{opacity:.9,transform:'translate(34px,24px)'}],{duration:1800,easing:'ease-out'});
  A(q('.sp-a2'),[{opacity:0,transform:'translate(0,0)'},{opacity:.6,transform:'translate(-28px,-18px)'}],{duration:1800,easing:'ease-out'});
  A(q('.sp-a3'),[{opacity:0},{opacity:.5}],{duration:1600,easing:'ease-out'});
  qa('.sp-gc').forEach((g,i)=>{const r=getComputedStyle(g).getPropertyValue('--r').trim()||'0deg',dy=[14,-12,-16,12][i],dx=[10,-8,6,-10][i];
    A(g,[{opacity:0,transform:`rotate(${r}) translate(0,${dy}px)`},{opacity:1,transform:`rotate(${r}) translate(${dx}px,0)`}],{duration:1500,delay:80*i,easing:'cubic-bezier(.3,.7,.3,1)'})});
  qa('.sp-dust').forEach(d=>{const z=d.dataset.z;A(d,[{opacity:0,transform:`scale(${z}) translateY(6px)`},{opacity:.9,transform:`scale(${z}) translateY(-4px)`,offset:.5},{opacity:0,transform:`scale(${z}) translateY(-14px)`}],{duration:1100+Math.random()*500,delay:150+Math.random()*700,easing:'ease-in-out'})});
  const ic=q('.sp-ic');A(ic,[{opacity:0,transform:'translateY(16px) scale(.88)'},{opacity:1,transform:'none'}],{duration:600});
  A(q('.sp-halo'),[{opacity:0,transform:'scale(.7)'},{opacity:.7,transform:'scale(1)'}],{duration:700,delay:150,easing:'ease-out'});
  A(q('.sp-coin'),[{opacity:0,transform:'translateY(0) scale(.8) rotateY(0deg)'},{opacity:1,transform:'translateY(50px) scale(1) rotateY(180deg)',offset:.45},{opacity:1,transform:'translateY(118px) scale(.92) rotateY(320deg)',offset:.82},{opacity:0,transform:'translateY(132px) scale(.5) rotateY(360deg)'}],{duration:800,delay:380,easing:'cubic-bezier(.5,0,.65,1)'});
  const L=1080;
  A(ic,[{transform:'none'},{transform:'scale(1.07)'},{transform:'scale(.98)'},{transform:'none'}],{duration:420,delay:L,easing:'ease-out',fill:'none'});
  A(q('.sp-ripple'),[{opacity:.9,transform:'scale(1)'},{opacity:0,transform:'scale(1.55)'}],{duration:700,delay:L,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'});
  A(q('.sp-halo'),[{opacity:.7,transform:'scale(1)'},{opacity:1,transform:'scale(1.18)'},{opacity:.6,transform:'scale(1)'}],{duration:600,delay:L,easing:'ease-out',fill:'none'});
  qa('.sp-spk').forEach(d=>{const a=+d.dataset.a;A(d,[{opacity:0,transform:`rotate(${a}deg) translateY(-62px) scaleY(.4)`},{opacity:1,transform:`rotate(${a}deg) translateY(-76px) scaleY(1)`,offset:.35},{opacity:0,transform:`rotate(${a}deg) translateY(-90px) scaleY(.3)`}],{duration:520,delay:L,easing:'ease-out'})});
  A(q('.sp-dots'),[{opacity:0},{opacity:1}],{duration:300,delay:500});
  qa('.sp-dots i').forEach((d,i)=>A(d,[{opacity:.3,transform:'scale(.8)'},{opacity:1,transform:'scale(1.15)'},{opacity:.3,transform:'scale(.8)'}],{duration:600,delay:500+i*140,iterations:2,easing:'ease-in-out',fill:'none'}));
  const T=1650,sysL=true,appL=(()=>{try{return S.mode==='light'||(S.mode!=='dark'&&sysL)}catch(e){return sysL}})(),lt=sysL!==appL;
  let wash=q('.sp-wash');if(!wash){wash=document.createElement('i');wash.className='sp-wash';sp.appendChild(wash)}
  const cy=Math.round(innerHeight/2-20);
  if(lt){A(wash,[{opacity:1,clipPath:`circle(0px at 50% ${cy}px)`},{opacity:1,clipPath:`circle(${Math.ceil(Math.hypot(innerWidth,Math.max(innerHeight,screen.height)))}px at 50% ${cy}px)`}],{duration:560,delay:T,easing:'cubic-bezier(.55,0,.25,1)'})}
  else A(wash,[{opacity:0},{opacity:0}],{duration:1});
  const TO=lt?T+560:T;
  setTimeout(()=>{if(me!==run)return;window.__spOn=false;try{syncTC()}catch(e){}},H+(lt?T+420:T));
  setTimeout(()=>{if(me===run)document.documentElement.style.background=''},H+TO);
  const out=A(sp,[{opacity:1,transform:'none'},{opacity:0,transform:lt?'none':'scale(1.06)'}],{duration:lt?360:440,delay:TO,easing:'cubic-bezier(.4,0,.2,1)'});
  const ap=document.querySelector('.app');if(ap)ap.animate([{transform:'scale(.97)',opacity:lt?1:.6},{transform:'none',opacity:1}],{duration:540,delay:H+TO,easing:E,fill:'backwards'});
  out.onfinish=()=>done(me);setTimeout(()=>done(me),5000)})}
  play();
  let hid=0;const back=()=>{if(hid&&Date.now()-hid>=120000){if(window.__upd){location.reload();return}play();requestAnimationFrame(()=>{try{goHome()}catch(e){}});try{navigator.serviceWorker.controller&&navigator.serviceWorker.controller.postMessage('check')}catch(e){}}hid=0};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hid=Date.now();else back()});
  addEventListener('pagehide',()=>{if(!hid)hid=Date.now()});addEventListener('pageshow',e=>{if(e.persisted)back()});
  window.__splash=play})();
try{const qp=new URLSearchParams(location.search).get('catat');if(qp){history.replaceState(null,'',location.pathname+location.hash);setTimeout(()=>addSheet(null,null,null,qp),300)}}catch(e){}
try{if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')&&!/(^|\.)claude\.ai$/.test(location.hostname)&&window.self===window.top){const sw=navigator.serviceWorker;sw.register('sw.js',{updateViaCache:'none'}).catch(()=>{});sw.addEventListener('message',e=>{if(!e.data||e.data.type!=='updated')return;window.__upd=true;if(window.__spOn&&performance.now()-(window.__spT||0)<1100)location.reload()})}}catch(e){}
}
