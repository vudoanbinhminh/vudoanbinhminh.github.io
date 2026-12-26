(function(){
"use strict";
var CSS="@@CSS@@",PB="1.3.0",TRANG="https://tailieu.vudoanbinhminh.id.vn",TRO_LY="https://iofficeapp.misa.vn/oneai/chatbot/ae8c2ac8-613d-4579-ac72-8cd6d6da387b",KG="https://vudoanbinhminh.id.vn/khung-tai-lieu/",CH={};
var MA=document.currentScript,NGUON=MA&&MA.src||"",doc=document,LS=null;try{LS=window.localStorage}catch(e){}
var IT=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
var HINH={home:"M4 11l8-7 8 7v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM9 15h6",ds:"M4 6h1M4 12h1M4 18h1M9 6h11M9 12h11M9 18h11",ban:"M4 5h6v5H4zM14 14h6v5h-6zM7 10v4a3 3 0 0 0 3 3h4",mau:"M9 4h10v12H9zM5 8v12h10",tich:"M5 12.5l4.5 4.5L19 7.5",mat:"M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",den:"M12 4l9 16H3zM12 10v4M12 17v.1",phat:"M8 5l11 7-11 7z",dung:"M8 5v14M16 5v14",lai:"M5 12a7 7 0 1 0 2-5L5 9M5 4v5h5",kinh:"M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM15.5 15.5L20 20",trai:"M14 6l-6 6 6 6",phai:"M10 6l6 6-6 6",chep:"M9 9h10v11H9zM5 15V4h10",tai:"M12 4v11M7 11l5 5 5-5M5 20h14",loa:"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11",tay:"M6 4l12 8.5-5.2 1.2L10.5 19z",phim:"M3 7h18v10H3zM7 10.5h.1M11 10.5h.1M15 10.5h.1M8 14h8",chon:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM8.5 12l2.5 2.5 4.5-4.5",bat:"M8 7h8a5 5 0 0 1 0 10H8A5 5 0 0 1 8 7zM16 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5",but:"M5 19l1-4L16 5l3 3L9 18zM14 7l3 3",nguoi:"M12 5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M5 20c.5-4 3.500-5.500 7-5.500s6.500 1.500 7 5.500",giay:"M7 3h7l4 4v14H7zM10 11h5M10 15h5",gui:"M4 12l16-8-6 16-3-6.500z",bang:"M4 5h16v14H4zM4 10h16M4 14.500h16M10 5v14",anh:"M4 5h16v14H4zM8.500 9h.1M5 17l5-5 4 4 2.500-2.500L20 17",hoi:"M5 5h14v11H11l-4 4v-4H5zM9 9h6M9 12h4",chia:"M12 15V4M8 8l4-4 4 4M5 12v8h14v-8",co:"M6 21V4h11l-2 4 2 4H6",khoa:"M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z",lich:"M4 6h16v14H4zM4 10h16M8 4v4M16 4v4",rang:"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M18.400 5.600l-2.100 2.100M7.700 16.300l-2.100 2.100",bong:"M9 18h6M10 21h4M8 15a6 6 0 1 1 8 0l-.5 1.500h-7z"};
var LAM={nhan:["Nhấn vào đây","tay","Nhấn chuột"],"nhan-dup":["Nhấn đúp vào đây","tay","Nhấn đúp"],nhap:["Nhập ở đây","phim","Gõ chữ"],chon:["Chọn ở đây","chon","Chọn"],bat:["Bật ở đây","bat","Bật, tắt"],xem:["Xem chỗ này","mat","Đọc và xem"]};
function ic(n){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="'+(HINH[n]||HINH.giay)+'"/></svg>'}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function md(s){return esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\[cần bổ sung[^\]]*\]/g,'<span class="cho">$&</span>')}
function tron(s){return String(s||"").replace(/\*\*/g,"")}
function bo(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")}
function mang(x){return Array.isArray(x)?x:x==null||x===""?[]:[x]}
function kep(a,b,c){return Math.max(a,Math.min(b,c))}

/* ===== doc du lieu, tu sua loi hay gap khi AI viet JSON ===== */
function docJson(t){
 t=String(t).trim().replace(/^\ufeff/,"");
 var thu=[function(s){return s},function(s){return s.replace(/&quot;/g,'"').replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#39;/g,"'").replace(/&amp;/g,"&")},vaJson],loi;
 for(var i=0;i<thu.length;i++)try{return JSON.parse(t=thu[i](t))}catch(e){loi=e}
 throw loi}
function vaJson(t){ /* xuong dong tho trong chuoi, dau phay thua, ngoac kep chua thoat, thieu hoac thua ngoac dong */
 var o="",trong=false,i,c,n,ng=[],DONG={"{":"}","[":"]"};
 for(i=0;i<t.length;i++){c=t[i];
  if(!trong){if(c=='"')trong=true;if(c==","){n=t.slice(i+1).match(/^\s*(.)/);if(!n||n[1]=="}"||n[1]=="]"||n[1]==",")continue}
   if(DONG[c])ng.push(DONG[c]);
   else if(c=="}"||c=="]"){if(ng.indexOf(c)<0)continue;while(ng[ng.length-1]!=c)o+=ng.pop();ng.pop();o+=c;if(!ng.length)return o;continue}
   o+=c;continue}
  if(c=="\\"){o+=c+(t[++i]||"");continue}
  if(c=="\n"){o+="\\n";continue}if(c=="\r")continue;if(c=="\t"){o+=" ";continue}
  if(c=='"'){n=t.slice(i+1).match(/^\s*(.)/);if(!n||",:]}".indexOf(n[1])>=0){trong=false;o+=c}else o+="”";continue}
  o+=c}
 if(!trong&&ng.length&&/[}\]]\s*$/.test(o))while(ng.length)o+=ng.pop();
 return o}
function layTrongVanBan(t){ /* nhan ca file .html lan khoi JSON */
 var m=t.match(/<script[^>]*(?:id=["']du-lieu["']|type=["']application\/json["'])[^>]*>([\s\S]*?)<\/script>/i);if(m)return docJson(m[1]);
 var a=t.indexOf("{"),b=t.lastIndexOf("}");if(a<0||b<a)throw new Error("Không thấy dữ liệu tài liệu");return docJson(t.slice(a,b+1))}
var D,B,theoId;
function chuan(d){
 if(!d||typeof d!="object")throw new Error("Dữ liệu trống");
 d.ten=d.ten||"Tài liệu hướng dẫn";d.moTa=d.moTa||"";d.anhs=d.anhs||{};d.tiengs=d.tiengs||{};
 d.vai=mang(d.vai).map(function(v,i){return typeof v=="string"?{id:"v"+i,ten:v}:Array.isArray(v)?{id:v[0],ten:v[1]||v[0],moTa:v[2]}:{id:String(v.id||v.ten),ten:v.ten||v.id,moTa:v.moTa}});
 d.chang=mang(d.chang).map(function(c){return typeof c=="string"?c:c.ten||""});
 d.tuDien=mang(d.tuDien).map(function(t){return Array.isArray(t)?t:[t.tu,t.nghia]}).filter(function(t){return t[0]});
 d.bai=mang(d.bai).filter(function(b){return b&&typeof b=="object"&&mang(b.buoc).length});
 if(!d.bai.length)throw new Error("Tài liệu chưa có bài nào");
 if(!d.chang.length)d.chang=["Các bài hướng dẫn"];
 var dem={};
 d.bai.forEach(function(b,i){
  b.ten=b.ten||"Bài "+(i+1);b.ngan=b.ngan||b.ten;b.chang=kep(1,parseInt(b.chang)||1,d.chang.length);
  b.vai=mang(b.vai).map(String).map(function(x){var v=d.vai.filter(function(q){return q.id==x||bo(q.ten)==bo(x)})[0];return v&&v.id}).filter(Boolean);
  b.buoc=mang(b.buoc).map(function(s){if(typeof s=="string")s={viec:s};s.viec=s.viec||s.ngan||"";s.lam=Object.prototype.hasOwnProperty.call(LAM,s.lam)?s.lam:"nhan";if(s.vung&&!Array.isArray(s.vung))s.vung=[s.vung.x,s.vung.y,s.vung.w,s.vung.h];if(s.vung&&(s.vung=s.vung.map(Number)).some(isNaN))delete s.vung;
   if(!s.ngan){var m=/\*\*(.+?)\*\*/.exec(s.viec);s.ngan=m?m[1]:tron(s.viec).split(/[.,]/)[0].slice(0,40)}if(typeof s.mh=="string"||Array.isArray(s.mh))s.mh={nd:mang(s.mh)};return s});
  b.loi=mang(b.loi).map(function(l){return Array.isArray(l)?l:[l.trieuChung||l.loi,l.cachXuLy||l.xuLy]});b.id=i});
 return d}
function danhSo(){var dem={};B.forEach(function(b,i){b.id=i;b.so=b.chang+"."+(dem[b.chang]=(dem[b.chang]||0)+1)})}
function nhanDl(d){D=chuan(d);B=D.bai;B.sort(function(a,b){return a.chang-b.chang});danhSo();KHOA="tl-"+bo(D.ten).replace(/\W+/g,"-").slice(0,50);luu={x:{},vai:null,cuoi:null};try{var s=JSON.parse(LS.getItem(KHOA));if(s&&s.x)luu=s}catch(e){}
 if(luu.vai&&!D.vai.some(function(v){return v.id==luu.vai}))luu.vai=null;doc.documentElement.dataset.mau=/^(xanh|luc|tim|do)$/.test(D.mauSac)?D.mauSac:"cam";doc.title=D.ten}
var KHOA,luu,nay={t:"nha",b:0,s:0},app,dangSua=false,ban=false;
function ghi(){try{LS.setItem(KHOA,JSON.stringify(luu))}catch(e){}}
function ds(){return B.filter(function(b){return !luu.vai||!b.vai.length||b.vai.indexOf(luu.vai)>=0})}
function khoaBai(b){return bo(b.ten)}
function daXong(b){return luu.x[khoaBai(b)]}
function tenVai(i){var v=D.vai.filter(function(q){return q.id==i})[0];return v?v.ten:""}
var TU=[["giay|van ban|soan|cong van|to trinh|bao cao","giay"],["gui|trinh duyet|phat hanh|nop","gui"],["bang|so lieu|excel|danh sach|thong ke|luong","bang"],["anh|hinh|infographic","anh"],["dang nhap|mat khau|phan quyen|bao mat|khoa","khoa"],["lich|hop|cong tac|ca truc|cham cong","lich"],["thiet lap|cai dat|cau hinh","rang"],["hoi|tro chuyen|tra loi","hoi"],["tai|xuat|in ","tai"],["tim|tra cuu","kinh"],["nguoi|ho so|nhan vien|hoc sinh|benh nhan","nguoi"]];
function btBai(b){var t=bo(b.ten);for(var i=0;i<TU.length;i++)if(new RegExp("\\b("+TU[i][0]+")").test(t))return TU[i][1];return "giay"}

/* ===== anh ===== */
function tenAnh(a){return String(a).trim()}
function anhCua(s){if(s.anh==null||s.anh==="")return null;var k=tenAnh(s.anh);if(D.anhs[k])return D.anhs[k];return /^(https?:|data:image|\.?\/?[\w\-\/]+\.(png|jpe?g|webp|gif|svg)$)/i.test(k)&&/^(https?:|data:)/i.test(k)?k:null}

/* ===== man hinh mo phong ===== */
function mhCua(b,s){if(s.mh&&(mang(s.mh.nd).length||mang(s.mh.menu).length))return s.mh;
 var m=[],r=/\*\*(.+?)\*\*/g,x;while(x=r.exec(s.viec))m.push(x[1]);
 if(!m.length)return {ten:b.ngan,nd:["# "+s.ngan,tron(s.thay||"")]};
 return {ten:b.ngan,nd:m.map(function(t,i){return (i==m.length-1?"*":"")+(s.lam=="nhap"?"{"+t+"}":s.lam=="bat"?"( ) "+t:"["+t+"]")})}}
function veMh(b,s){
 var m=mhCua(b,s),coDich=false,xl=mang(m.menu).some(function(x){return /^[*>]?\s*(Trang đầu|Home|Chèn|Insert)\s*$/i.test(x)}),bang=[],h="";
 function dich(co){if(co&&!coDich){coDich=true;return ' data-dich="1"'}return ""}
 function xaBang(){if(!bang.length)return;
  var tach=function(r){return r.replace(/^\||\|$/g,"").split("|").map(function(c){return c.trim()})},d0=tach(bang[0]),so=/^#?$/.test(d0[0]),cot=so?d0.slice(1):d0,o=cot.length>1&&cot.every(function(c){return /^[A-Z]{1,2}$/.test(c)});
  if(o)xl=true;
  h+='<div class="may-bang"><table'+(o?' class="o"':"")+">"+bang.map(function(r,i){var ca=r[0]=="*"&&(!o||so),t=tach(ca?r.slice(1).trim():r),dau=!i&&bang.length>1;
   if(o&&!so)t.unshift(i?String(i):"");if(o&&!i)t[0]="";if(o)while(t.length<cot.length+1)t.push("");
   return "<tr"+dich(ca)+">"+t.map(function(c,n){var th=dau||o&&!n,s1=/^\*(?!\*)/.test(c);if(s1)c=c.slice(1).trim();return (th?"<th":"<td"+(o&&/^-?[\d.,]+%?$/.test(c)?' class="phai-o"':""))+dich(s1)+">"+esc(c)+(th?"</th>":"</td>")}).join("")+"</tr>"}).join("")+"</table></div>";bang=[]}
 var menu=mang(m.menu).map(function(x){x=String(x);var sao=/^\*|\*$/.test(x),dang=/^>/.test(x);return "<span"+(sao||dang?' class="dang"':"")+dich(sao)+">"+esc(x.replace(/^[*>]\s*|\*$/g,""))+"</span>"}).join("");
 mang(m.nd).forEach(function(x){
  x=String(x).trim();if(!x)return;
  if((x.indexOf("|")>0||/^\|.+\|/.test(x))&&!/^\*?[\[{]/.test(x)){if(!/^[|\s:-]+$/.test(x))bang.push(x);return}xaBang();
  var sao=x[0]=="*"&&x[1]!="*",y=sao?x.slice(1).trim():x,q;
  if(y[0]=="#")h+="<h3"+dich(sao)+">"+esc(y.replace(/^#+\s*/,""))+"</h3>";
  else if(q=/^\{(.+?)(?::\s*(.*))?\}$/.exec(y))h+='<label class="may-o'+(/^(fx|[A-Z]{1,2}\d{1,5})$/.test(q[1])?" fx":"")+'"'+dich(sao)+"><small>"+esc(q[1])+'</small><input value="'+esc(q[2]||"")+'"'+(sao?"":" readonly tabindex=-1")+"></label>";
  else if(q=/^\(( |x|X|)\)\s*(.+)$/.exec(y))h+='<span class="may-bat'+(q[1].trim()?" bat":"")+'"'+dich(sao)+"><i></i>"+esc(q[2])+"</span>";
  else if(/^\[cần bổ sung/.test(y))h+="<p"+dich(sao)+">"+md(y)+"</p>";
  else if(/\[.+?\]/.test(x)){var r=/(\*?)\[(.+?)\]/g,z,g="";while(z=r.exec(x)){var dd=dich(!!z[1]);g+='<span class="may-nut'+(dd?" dich":"")+'"'+dd+">"+esc(z[2])+"</span>"}h+='<div class="may-hang">'+g+"</div>"}
  else h+="<p"+dich(sao)+">"+md(y)+"</p>"});
 xaBang();
 return '<div class="may'+(menu?" co-menu":"")+(xl?" xl":"")+'"><div class="may-dau"><i></i>'+esc(m.ten||D.phanMem||b.ngan)+"<small>Hình mô phỏng</small></div>"+(menu?'<div class="may-menu">'+menu+"</div>":"")+'<div class="may-nd">'+h+"</div></div>"}

/* ===== san khau ===== */
function khungAnh(b,s,i,tinh){
 var a=anhCua(s),duoi=tinh?"":'<div class="duoi-anh"><button class="phu" data-f="xem-lai">'+ic("lai")+'Xem lại thao tác</button><button class="phu" data-f="zoom" hidden>'+ic("mat")+'<span>Xem cả màn hình</span></button>'+(s.video&&/^https?:/.test(s.video)?'<button class="phu" data-f="video">'+ic("phat")+"Xem đoạn video</button>":"")+"</div>";
 return '<div class="c-anh"><div class="khung'+(a?"":" gm")+(a&&!s.vung?" chua":"")+'" data-b="'+i+'"'+(tinh?' data-tinh="1"':"")+">"+(a?'<img alt="Ảnh minh họa: '+esc(tron(s.viec))+'" src="'+esc(a)+'">':veMh(b,s))+'<button class="vung" data-f="vung" aria-label="'+LAM[s.lam][0]+'. Nhấn để sang bước tiếp"'+(tinh?' tabindex="-1"':"")+' hidden></button><svg class="mt" aria-hidden="true"></svg></div>'+duoi+"</div>"}
function dat(k,s,gan,ngay){
 var W=k.clientWidth,im=k.querySelector(":scope>img"),vg=k.querySelector(".vung"),r,H,nut=k.parentNode.querySelector('[data-f="zoom"]');
 k.classList.toggle("ngay",!!ngay);
 if(!im){
  var e=k.querySelector("[data-dich]");H=k.clientHeight;k.classList.toggle("xem",!e);vg.hidden=!e;if(!e)return null;
  var a=e.getBoundingClientRect(),c=k.getBoundingClientRect();r={x:a.left-c.left-k.clientLeft,y:a.top-c.top-k.clientTop,w:a.width,h:a.height};
 }else{
  var tl=(im.naturalHeight||594)/(im.naturalWidth||1000),LH1=W*tl,tran=Math.max(300,innerHeight*.72),v=s.vung,z0=k.dataset.tinh?1:Math.min(1,tran/LH1);H=LH1*z0;
  var toi=!v||z0<1?1:W>=620?(v[2]<24&&v[3]<34?1.38:v[2]<50&&v[3]<48?1.16:1):W>=440?1.6:2.1;if(v)toi=kep(1,toi,Math.max(1,92/v[2]));k.dataset.z=toi;
  if(nut){nut.hidden=toi<=1.05;nut.lastChild.textContent=k.dataset.ca?"Phóng to chỗ cần làm":"Xem cả màn hình"}
  if(W<620&&toi>1&&!k.dataset.ca)H=Math.min(LH1*toi,W*.84);
  var z=gan&&!k.dataset.ca?toi*z0:z0,LW=W*z,LH=LH1*z;k.style.height=H+"px";
  r=v?{x:v[0]*LW/100,y:v[1]*LH/100,w:v[2]*LW/100,h:v[3]*LH/100}:{x:LW/2,y:LH/2,w:0,h:0};
  var tx=LW<W?(W-LW)/2:Math.min(0,Math.max(W-LW,r.w>W-16?10-r.x:W/2-r.x-r.w/2)),ty=LH<H?(H-LH)/2:Math.min(0,Math.max(H-LH,H/2-r.y-r.h/2));
  im.style.width=W+"px";im.style.height=LH1+"px";im.style.transform="translate("+tx+"px,"+ty+"px) scale("+z+")";k._t={tx:tx,ty:ty,LW:LW,LH:LH};
  vg.hidden=!v;if(!v)return null;r.x+=tx;r.y+=ty}
 var p=4,x1=Math.max(3,r.x-p),y1=Math.max(3,r.y-p),x2=Math.min(W-5,r.x+r.w+p),y2=Math.min(H-5,r.y+r.h+p);
 vg.style.left=x1+"px";vg.style.top=y1+"px";vg.style.width=x2-x1+"px";vg.style.height=y2-y1+"px";
 return {x:x1,y:y1,w:x2-x1,h:y2-y1,W:W,H:H}}
var doCo=doc.createElement("canvas").getContext("2d");
function mui(k,s,r){
 var W=r.W,H=r.H,nho=W<440,co=nho?15:16;doCo.font="650 "+co+"px Inter,system-ui,Segoe UI,Roboto,sans-serif";
 var chu=LAM[s.lam][0],pw=doCo.measureText(chu).width+(nho?20:26),ph=nho?30:34,L=kep(58,W*.12,96),d=L*.72,g=9,ng=Math.min(r.w*.28,60);
 var uv=[[r.x+ng,r.y+r.h+g,-d,d],[r.x+r.w-ng,r.y+r.h+g,d,d],[r.x+ng,r.y-g,-d,-d],[r.x+r.w-ng,r.y-g,d,-d],[r.x+r.w/2,r.y+r.h+g,.1,L],[r.x+r.w/2,r.y-g,.1,-L],[r.x-g,r.y+r.h/2,-(L+pw/2),0],[r.x+r.w+g,r.y+r.h/2,L+pw/2,0]];
 var chon=null,best=1e9,o={x:r.x-6,y:r.y-6,X:r.x+r.w+6,Y:r.y+r.h+6},che=k.classList.contains("gm")?[].map.call(k.querySelectorAll(".may-nut,.may-o,.may-bat,.may-nd h3,.may-nd p,.may-menu span,tr,.may .o td"),function(e){var a=e.getBoundingClientRect(),c=k.getBoundingClientRect();return [a.left-c.left,a.top-c.top,a.right-c.left,a.bottom-c.top]}):[];
 uv.forEach(function(u){var cx=kep(pw/2+5,u[0]+u[2],W-pw/2-5),cy=u[1]+u[3];if(cy<ph/2+5||cy>H-ph/2-5)return;
  if(cx+pw/2>o.x&&cx-pw/2<o.X&&cy+ph/2>o.y&&cy-ph/2<o.Y)return;if(Math.hypot(cx-u[0],cy-u[1])<34)return;
  var q=Math.pow(cx-W/2,2)+Math.pow(cy-H/2,2)*1.6;che.forEach(function(c){if(cx+pw/2>c[0]&&cx-pw/2<c[2]&&cy+ph/2>c[1]&&cy-ph/2<c[3])q+=2e5});if(q<best){best=q;chon=[u[0],u[1],cx,cy]}});
 if(!chon){var a0=r.x+r.w*.5,b0=r.y+r.h*.4;chon=[a0,b0,kep(pw/2+6,a0+d,W-pw/2-6),kep(ph/2+6,b0+Math.min(d,r.h*.42),H-ph/2-6)]}
 var hx=chon[0],hy=chon[1],sx=chon[2],sy=chon[3],dx=hx-sx,dy=hy-sy,l=Math.hypot(dx,dy)||1,cx=(hx+sx)/2-dy*.18,cy=(hy+sy)/2+dx*.18,a=Math.atan2(hy-cy,hx-cx),c=nho?17:20,bx=hx-Math.cos(a)*c*.8,by=hy-Math.sin(a)*c*.8;
 var f=function(n){return n.toFixed(1)},tam=[[hx,hy],[hx-Math.cos(a-.5)*c,hy-Math.sin(a-.5)*c],[hx-Math.cos(a+.5)*c,hy-Math.sin(a+.5)*c]].map(function(q){return f(q[0])+","+f(q[1])}).join(" "),P="M"+f(sx)+" "+f(sy)+"Q"+f(cx)+" "+f(cy)+" "+f(bx)+" "+f(by),T="#d9480f",v=k.querySelector("svg.mt");
 v.setAttribute("viewBox","0 0 "+W+" "+H);
 v.innerHTML='<g class="nhun" style="--dx:'+f(-dx/l*7)+"px;--dy:"+f(-dy/l*7)+'px"><path class="than" pathLength="1" d="'+P+'" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><polygon points="'+tam+'" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path class="than" pathLength="1" d="'+P+'" fill="none" stroke="'+T+'" stroke-width="6" stroke-linecap="round"/><polygon points="'+tam+'" fill="'+T+'" stroke="'+T+'" stroke-width="2" stroke-linejoin="round"/><rect x="'+f(sx-pw/2)+'" y="'+f(sy-ph/2)+'" width="'+f(pw)+'" height="'+ph+'" rx="'+ph/2+'" fill="'+T+'" stroke="#fff" stroke-width="2.5"/><text x="'+f(sx)+'" y="'+f(sy+co*.35)+'" text-anchor="middle" fill="#fff" font-size="'+co+'" font-weight="650" font-family="Inter,system-ui,Segoe UI,Roboto,sans-serif">'+chu+"</text></g>";
 return {x:sx,y:sy}}
var hg=[];function sau(ms,f){hg.push(setTimeout(f,ms))}
function song(k,x,y){var s=doc.createElement("i");s.className="song";s.style.left=x+"px";s.style.top=y+"px";k.appendChild(s);setTimeout(function(){s.remove()},600)}
function dien(k,s,giu){
 hg.forEach(clearTimeout);hg=[];k.querySelectorAll(".chuot,.song").forEach(function(e){e.remove()});k.classList.remove("du");k.querySelector("svg.mt").innerHTML="";
 function xong(){var r=dat(k,s,true,true);if(!r)return;k.classList.add("du");return [r,mui(k,s,r)]}
 if(IT||giu)return xong();
 dat(k,s,false,true);var tre=+k.dataset.z>1.05&&!k.dataset.ca?1150:350;if(tre>400)sau(480,function(){dat(k,s,true)});
 sau(tre,function(){var q=xong();if(!q||s.lam=="xem")return;var r=q[0],t=q[1],c=doc.createElement("div");c.className="chuot";
  c.innerHTML='<svg viewBox="0 0 30 34" width="30" height="34"><path d="M3 2l22 17-10 1.5 5.5 10-4.5 2.3-5.3-10.2L3 29z" fill="#111827" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg>';k.appendChild(c);if(!c.animate)return;
  var dx=r.x+r.w*.55,dy=r.y+r.h*.55,x0=kep(8,t.x+(t.x>r.W/2?-70:70),r.W-34),y0=kep(8,t.y+(t.y>r.H/2?-60:60),r.H-40);
  c.animate([{transform:"translate("+x0+"px,"+y0+"px)",opacity:0},{opacity:1,offset:.2},{transform:"translate("+dx+"px,"+dy+"px)",opacity:1}],{duration:850,delay:350,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});
  sau(1280,function(){song(k,dx+2,dy+2)});if(s.lam=="nhan-dup")sau(1480,function(){song(k,dx+2,dy+2)});
  sau(2200,function(){c.animate([{opacity:1},{opacity:0}],{duration:300,fill:"forwards"})})})}
function sCua(k){return B[nay.b].buoc[+k.dataset.b]}
var ro=window.ResizeObserver?new ResizeObserver(function(es){es.forEach(function(e){var k=e.target;if(!k.isConnected)return ro.unobserve(k);if(Math.abs(+k.dataset.w-k.clientWidth)>1){k.dataset.w=k.clientWidth;dien(k,sCua(k),true)}})}):null;
function ganKhung(){if(dangSua&&anhCua(B[nay.b].buoc[nay.s]||{})&&!B[nay.b].buoc[nay.s].vung){var im0=app.querySelector(".khung>img");if(im0.complete)veVung();else im0.onload=veVung;return}app.querySelectorAll(".khung").forEach(function(k){var im=k.querySelector(":scope>img"),s=sCua(k);k.dataset.w=k.clientWidth;
 function chay(){if(!k.isConnected)return;if(k.dataset.tinh){var r=dat(k,s,true,true);if(r)mui(k,s,r)}else dien(k,s);if(ro)ro.observe(k)}
 if(im&&!im.complete){im.onload=chay;im.onerror=function(){k.outerHTML='<p class="hop luu">Không mở được ảnh của bước này.</p>'}}else chay()})}

/* ===== trang ===== */
function dauTrang(){
 var x=ds(),n=x.filter(daXong).length,chu=(D.phanMem||D.ten).trim();
 return '<header class="dau"><button class="hieu" data-f="nha" aria-label="Về Tổng quan"><i>'+(D.logo?'<img alt="" src="'+esc(D.logo)+'">':esc(chu[0].toUpperCase()))+"</i><b>"+esc(chu)+'</b></button><div class="tac-gia"><b>Tài liệu hướng dẫn có thể tương tác</b>'+esc([D.tacGia&&"Viết bởi "+D.tacGia,D.capNhat].filter(Boolean).join(" - "))+'</div><div class="tim">'+ic("kinh")+'<input type="search" placeholder="Tìm việc cần làm" aria-label="Tìm việc cần làm, gõ không dấu cũng được" autocomplete="off"><div class="kq" hidden></div></div>'+
 (D.vai.length&&nay.t!="vai"?'<button class="vien vt" data-f="doi-vai">'+ic("nguoi")+esc(tenVai(luu.vai)||"Tất cả vai trò")+" <u>Đổi</u></button>":"")+'<span class="vien td0">'+ic("tich")+"Đã học "+n+"/"+x.length+"</span>"+(D.khoa?"":'<button class="vien" data-f="sua" aria-pressed="'+dangSua+'" title="Chèn ảnh, sửa chữ, tải file">'+ic("but")+(dangSua?"Đang sửa":"Sửa")+"</button>"+(CH.chiaSe===false?"":'<button class="vien chia" data-f="chia">'+ic("chia")+"Chia sẻ</button>"))+"</header>"+
 (dangSua?'<div class="sua"><b>Chế độ sửa</b><button class="nut" data-f="tro-ly">'+ic("hoi")+'Nhờ trợ lý sửa</button><button class="nut" data-f="nhieu-anh">'+ic("anh")+'Chèn nhiều ảnh</button><button class="nut" data-f="lay-anh">'+ic("giay")+'Lấy ảnh từ tài liệu gốc</button><button class="nut" data-f="tieng">'+ic("loa")+'Giọng đọc</button><button class="nut" data-f="chung">'+ic("rang")+'Thông tin chung</button><button class="nut" data-f="ghep">'+ic("lai")+'Ghép bản mới</button><button class="nut chinh" data-f="tai">'+ic("tai")+"Tải file</button></div>":"")}
var MENU=[["nha","home","Tổng quan"],["hoc","ds","Hướng dẫn theo từng bước"],["ban","ban","Quy trình"],["mau","mau","Câu lệnh, mẫu sao chép"]];
function coMau(){return B.some(function(b){return b.buoc.some(function(s){return s.chep})})}
function khungTrang(nd){return '<div class="trang"><nav class="menu" aria-label="Chính">'+MENU.filter(function(m){return m[0]!="mau"||coMau()}).map(function(m){return '<button data-f="'+m[0]+'"'+(m[0]==nay.t?' aria-current="page"':"")+">"+ic(m[1])+"<span>"+m[2]+"</span></button>"}).join("")+'</nav><main class="nd">'+nd+"</main></div>"}
function theBai(b){return '<button class="the" data-f="bai" data-b="'+b.id+'"><span class="o-bt">'+ic(daXong(b)?"tich":btBai(b))+"</span><span><b>"+b.so+". "+esc(b.ngan)+"</b><span>"+esc(tron(b.dung||b.ten))+"</span></span></button>"}
function veNha(){
 var x=ds(),c=luu.cuoi&&x.filter(function(b){return khoaBai(b)==luu.cuoi[0]})[0],v=tenVai(luu.vai);
 return khungTrang((D.bia?'<img class="bia" alt="" src="'+esc(D.bia)+'">':"")+"<h1>"+esc(D.ten)+'</h1><p class="dan">'+md(D.moTa)+"</p>"+
 (c?'<div class="o-the tiep-hoc"><p><strong>Học tiếp bài '+c.so+"?</strong> "+esc(c.ten)+'</p><button class="phu" data-f="lam-lai">Học lại từ đầu</button><button class="nut chinh" data-f="hoc-tiep">Học tiếp</button></div>':"")+
 '<section class="o-the khoi tim-lon"><label for="tim2">Bạn đang cần làm việc gì?</label><div class="tim">'+ic("kinh")+'<input id="tim2" type="search" placeholder="Gõ việc cần làm, không dấu cũng được" autocomplete="off"><div class="kq" hidden></div></div></section>'+
 '<section class="o-the khoi"><h2>'+(v?"Nên học trước, dành cho "+esc(/^.[A-ZĐ]/.test(v)?v:v[0].toLowerCase()+v.slice(1)):"Các việc hay làm")+'</h2><div class="luoi3">'+x.filter(function(b){return !b.phu}).slice(0,6).map(theBai).join("")+"</div></section>"+
 '<div class="hai"><div class="o-the"><b>Tôi mới dùng lần đầu</b><p>Làm theo từng bước. Bấm “Tự chạy” để vừa xem vừa nghe đọc như video.</p><button class="nut chinh" data-f="hoc">Bắt đầu học</button></div><div class="o-the"><b>Tôi muốn xem cả quy trình</b><p>Các việc xếp theo thứ tự trước sau, nhấn vào ô nào là mở hướng dẫn ô đó.</p><button class="nut vienx" data-f="ban">Xem quy trình</button></div></div>'+
 (D.tuDien.length?'<section class="o-the khoi tu"><h2>Từ hay gặp</h2><dl>'+D.tuDien.map(function(t){return "<div><dt>"+esc(t[0])+"</dt><dd>"+md(t[1])+"</dd></div>"}).join("")+"</dl></section>":"")+(D.ghiChu?'<p class="chan">'+md(D.ghiChu)+"</p>":"")+(CH.xem?'<p class="chan">Tài liệu do người dùng tạo. <button class="phu" data-f="bao-cao">'+ic("co")+"Báo vi phạm</button></p>":""))}
function veVai(){return '<main class="chon-vai"><h1>Xin chào, anh chị đang làm công việc gì ạ?</h1><p class="dan">Tài liệu chỉ hiện các bài đúng với công việc của anh chị. Chọn nhầm thì đổi lại được.</p><div class="luoi3">'+D.vai.map(function(v){return '<button class="the" data-f="vai" data-v="'+esc(v.id)+'"><span class="o-bt">'+ic("nguoi")+"</span><span><b>"+esc(v.ten)+"</b><span>"+esc(v.moTa||B.filter(function(b){return !b.vai.length||b.vai.indexOf(v.id)>=0}).length+" bài")+"</span></span></button>"}).join("")+'</div><button class="nut" data-f="vai" data-v="">Xem tất cả</button></main>'}
function veBan(){return khungTrang('<h1>Quy trình</h1><p class="dan">Các việc theo thứ tự trước sau. Nhấn vào ô để mở hướng dẫn. Ô viền nét đứt là việc không bắt buộc.</p>'+D.chang.map(function(c,i){var l=ds().filter(function(b){return b.chang==i+1});return l.length?'<section class="o-the hang-ban"><b><span class="o-bt">'+(i+1)+"</span><span><small>Chặng "+(i+1)+"</small>"+esc(c)+"</span></b><ol>"+l.map(function(b){return '<li><button class="'+(b.phu?"phu-tro":"")+'" data-f="bai" data-b="'+b.id+'"><em>'+b.so+"</em> "+esc(b.ngan)+(daXong(b)?" ✓":"")+"</button></li>"}).join("")+"</ol></section>":""}).join(""))}
function veMau(){var h="";ds().forEach(function(b){b.buoc.forEach(function(s,i){if(s.chep)h+='<section class="o-the khoi chep"><h2>'+esc(b.so+". "+b.ngan)+", bước "+(i+1)+"</h2><pre>"+cho(s.chep)+'</pre><button class="nut vienx" data-f="chep" data-b="'+b.id+'" data-s="'+i+'">'+ic("chep")+"Sao chép</button></section>"})});return khungTrang('<h1>Câu lệnh, mẫu sao chép</h1><p class="dan">Chỗ tô vàng là chỗ cần thay bằng thông tin của bạn.</p>'+h)}
function cho(t){return esc(t).replace(/\[[^\]\n]+\]/g,'<span class="cho">$&</span>')}
function hop(c,n,t,x){return x?'<div class="hop '+c+'"><b class="td">'+ic(n)+t+"</b>"+md(x)+"</div>":""}
function hopChep(b,s,i){return s.chep?'<div class="hop chep"><b class="td">'+ic("chep")+"Chép và dùng</b><pre>"+cho(s.chep)+'</pre><button class="nut vienx" data-f="chep" data-b="'+b.id+'" data-s="'+i+'">Sao chép</button></div>':""}
function dauBuoc(s,i,n){return '<p class="buoc-so">Bước '+(i+1)+"/"+n+'<span class="kieu">'+ic(LAM[s.lam][1])+LAM[s.lam][2]+"</span></p>"}
function veHet(b){var m=b.buoc.filter(function(s){return s.meo});return '<div class="het o-the"><div class="dau-het"><i>'+ic("tich")+'</i><div><h2>Kết quả bạn cần thấy</h2><p class="kqua">'+md(b.ketQua||"Bạn đã làm xong: "+b.ten+".")+"</p></div></div>"+(m.length?"<section><h2>Mẹo cần nhớ</h2><ul>"+m.map(function(s){return "<li>"+ic("bong")+"<span>"+md(s.meo)+"</span></li>"}).join("")+"</ul></section>":"")+(b.loi.length?"<section><h2>Nếu gặp trục trặc</h2><dl>"+b.loi.map(function(l){return "<dt>"+md(l[0])+"</dt><dd>"+md(l[1])+"</dd>"}).join("")+"</dl></section>":"")+"</div>"}
function veHoc(){
 var b=B[nay.b],n=b.buoc.length,l=ds(),tat=nay.s=="tat",het=nay.s===n,s=b.buoc[nay.s];
 var cot=D.chang.map(function(c,i){var x=l.filter(function(q){return q.chang==i+1});if(!x.length)return "";var dem="<small>"+x.filter(daXong).length+"/"+x.length+"</small>",t="<span>"+(i+1)+". "+esc(c)+"</span>"+dem;
  if(b.chang!=i+1)return '<div class="nhom-bai"><button class="ten-nhom" data-f="bai" data-b="'+x[0].id+'">'+t+"</button></div>";
  return '<div class="nhom-bai"><div class="ten-nhom">'+t+'</div><ol class="thang">'+x.map(function(q){var d=q==b,k=daXong(q);return '<li class="'+(k?"xong ":"")+(d?"day":"")+'"><button data-f="bai" data-b="'+q.id+'"'+(d?' aria-current="true"':"")+'><span class="so">'+(k&&!d?ic("tich"):q.so)+"</span>"+esc(q.ngan)+"</button>"+(d?'<ol class="con">'+q.buoc.map(function(z,j){return '<li><button data-f="buoc" data-s="'+j+'"'+(nay.s===j?' aria-current="step"':"")+">"+(j+1)+". "+esc(tron(z.ngan))+"</button></li>"}).join("")+"</ol>":"")+"</li>"}).join("")+"</ol></div>"}).join("");
 var h='<article class="bai"><div class="vet"><span>'+esc(b.vai.map(tenVai).join(", ")||"Mọi người")+"</span><span>›</span><span>"+esc(D.chang[b.chang-1])+"</span>"+(b.phut?'<span class="nhan">Khoảng '+esc(b.phut)+" phút</span>":"")+(b.phu?'<span class="nhan">Không bắt buộc</span>':"")+'</div><div class="hd"><span class="o-bt">'+ic(btBai(b))+'</span><h1 tabindex="-1"><em>'+b.so+"</em> "+esc(b.ten)+'</h1><button class="nut" data-f="tat" aria-label="'+(tat?"Từng bước":"Tất cả bước")+'">'+ic("ds")+"<span>"+(tat?"Từng bước":"Tất cả bước")+"</span></button>"+(tat?'<button class="nut" data-f="in">In, lưu PDF</button>':"")+"</div>"+((nay.s===0||tat)&&b.dung?'<div class="bc"><b>Dùng khi nào</b>'+md(b.dung)+"</div>":"");
 if(tat)h+='<ol class="tatca">'+b.buoc.map(function(z,i){return '<li class="o-the">'+dauBuoc(z,i,n)+'<p class="viec">'+md(z.viec)+"</p>"+khungAnh(b,z,i,true)+hop("thay","mat","Bạn sẽ thấy",z.thay)+hop("luu","den","Lưu ý",z.luuY)+hop("meo","bong","Mẹo",z.meo)+hopChep(b,z,i)+"</li>"}).join("")+"</ol>"+veHet(b);
 else if(het)h+=veHet(b);
 else h+='<div class="san"><div class="c-chu">'+dauBuoc(s,nay.s,n)+'<div class="doan" aria-hidden="true">'+b.buoc.map(function(_,i){return '<i class="'+(i<=nay.s?"r":"")+'"></i>'}).join("")+"</div>"+(dangSua?oSua(s):'<p class="viec">'+md(s.viec)+"</p>")+"</div>"+khungAnh(b,s,nay.s)+'<div class="c-duoi">'+(dangSua?"":hop("thay","mat","Bạn sẽ thấy",s.thay)+hop("luu","den","Lưu ý",s.luuY)+hop("meo","bong","Mẹo",s.meo)+hopChep(b,s,nay.s))+"</div></div>";
 var k=ke(1),tb=l[l.indexOf(b)+1];
 h+='</article><div class="day-nut"><i class="chay"></i>'+(typeof nay.s=="number"&&!het?'<button class="nut tu-chay" data-f="tu-chay" aria-pressed="'+tuChay+'" aria-label="'+(tuChay?"Tạm dừng":"Tự chạy")+'">'+ic(tuChay?"dung":"phat")+"<span>"+(tuChay?"Tạm dừng":"Tự chạy")+"</span></button>":"")+(tat?"":'<button class="nut nghe" data-f="nghe" aria-label="Nghe đọc" aria-pressed="'+ngheBat+'">'+ic("loa")+"<span>"+(ngheBat?"Dừng đọc":"Nghe đọc")+"</span></button>")+'<span class="phim">Bấm phím ← → để chuyển bước</span><button class="nut cach" data-f="lui"'+(ke(-1)?"":" disabled")+'>Quay lại</button><button class="nut chinh" data-f="tiep">'+(!k?"Hoàn thành":het||tat?"Bài tiếp":"Tiếp tục")+"</button></div>";
 return '<div class="hoc"><aside class="cot'+(moDs?" mo-ra":"")+'" aria-label="Danh sách bài"><button class="mo-ds" data-f="mo-ds"><span>Bài '+b.so+": "+esc(b.ngan)+"</span>"+ic("phai")+'</button><div class="trong"><button class="ve-nha" data-f="nha">'+ic("trai")+"Về Tổng quan</button>"+cot+'</div></aside><div class="phai">'+h+"</div></div>"}
var moDs=false;
function ke(d){var l=ds(),b=B[nay.b],n=b.buoc.length,i=l.indexOf(b),s=nay.s;
 if(s!="tat"){s+=d;if(s>=0&&s<=n)return [nay.b,s]}
 var q=l[i+d];return q?[q.id,d>0?0:q.buoc.length]:null}
function ve(giuCuon){
 var c0=app.querySelector(".cot"),cuon=c0?c0.scrollTop:0;
 hg.forEach(clearTimeout);hg=[];
 app.className=nay.t=="nha"?"o-nha":"";
 if(nay.t=="hoc"){var b=B[nay.b];if(nay.s===b.buoc.length||nay.s=="tat")luu.x[khoaBai(b)]=1;luu.cuoi=[khoaBai(b),nay.s=="tat"?0:nay.s];ghi()}
 app.innerHTML=dauTrang()+(nay.t=="vai"?veVai():nay.t=="hoc"?veHoc():nay.t=="ban"?veBan():nay.t=="mau"?veMau():veNha());
 if(nay.t=="hoc"){var c=app.querySelector(".cot");c.scrollTop=cuon;var h=c.querySelector(".con [aria-current]");if(h&&innerWidth>860){var t=h.getBoundingClientRect().top-c.getBoundingClientRect().top;if(t<60||t>c.clientHeight-90)c.scrollTop+=t-c.clientHeight/2}ganKhung();if(!giuCuon)scrollTo(0,0)}else if(!giuCuon)scrollTo(0,0);
 if(!CH.khongHash&&/^(https?|file):$/.test(location.protocol)&&window==top)try{history.replaceState(0,"",nay.t=="hoc"?"#"+B[nay.b].so+(nay.s=="tat"?"":"/"+(nay.s+1)):location.pathname+location.search)}catch(e){}
 if(nay.t=="hoc")henTu();else dungHet()}
function moBai(b,s){nay={t:"hoc",b:+b,s:s||0};moDs=false;if(luu.vai&&ds().indexOf(B[b])<0)luu.vai="";ve();phatNeu()}
function di(d){var k=ke(d);if(!k){dungHet();nay.t="nha";ve();bao("Đã học hết tài liệu.");return}moBai(k[0],k[1])}

/* ===== doc tieng, tu chay ===== */
var tuChay=false,ngheBat=false,hTu,loa=new Audio(),TTS=window.speechSynthesis,luot=0;
function giongViet(){var v=TTS?TTS.getVoices().filter(function(g){return /^vi/i.test(g.lang)}):[];return v.filter(function(g){return /natural|online/i.test(g.name)})[0]||v[0]}
if(TTS){TTS.getVoices();TTS.onvoiceschanged=function(){}}
function loiDoc(){var b=B[nay.b],s=b.buoc[nay.s],t=s?tron(s.viec)+" "+(s.thay?"Bạn sẽ thấy: "+tron(s.thay):"")+(s.luuY?" Lưu ý: "+tron(s.luuY):""):"Kết quả cần thấy: "+tron(b.ketQua);Object.keys(D.phatAm||{}).forEach(function(k){t=t.split(k).join(D.phatAm[k])});return t}
function imLang(){luot++;loa.pause();if(TTS)TTS.cancel()}
function phat(){imLang();var ma=luot,b=B[nay.b],m=D.tiengs[b.so+"-"+(nay.s<b.buoc.length?nay.s+1:"xong")];
 function het(){if(ma!=luot)return;if(tuChay&&nay.s<b.buoc.length){hTu=setTimeout(function(){di(1)},700)}else{ngheBat=false;capNut()}}
 if(m){loa.src=m;loa.onended=het;loa.play().catch(function(){ngheBat=false;capNut();bao("Trình duyệt chặn tự phát. Nhấn Nghe đọc để nghe.")});return true}
 var g=giongViet();if(!g){ngheBat=false;capNut();return false}
 var u=new SpeechSynthesisUtterance(loiDoc());u.voice=g;u.lang=g.lang;u.onend=het;TTS.speak(u);if(tuChay)hTu=setTimeout(het,loiDoc().length*110+6000);return true}
function phatNeu(){if(ngheBat)phat();else imLang()}
function capNut(){var n=app.querySelector(".nghe");if(n){n.setAttribute("aria-pressed",ngheBat);n.querySelector("span").textContent=ngheBat?"Dừng đọc":"Nghe đọc"}}
function henTu(){clearTimeout(hTu);if(!tuChay)return;if(nay.s=="tat"||nay.s>=B[nay.b].buoc.length){tuChay=false;return}if(ngheBat)return;
 var s=B[nay.b].buoc[nay.s],ms=4200+(tron(s.viec).length+tron(s.thay).length)*42,t=app.querySelector(".chay");if(t&&t.animate)t.animate([{width:"0%"},{width:"100%"}],{duration:ms,fill:"forwards"});hTu=setTimeout(function(){di(1)},ms)}
function dungHet(){tuChay=false;ngheBat=false;clearTimeout(hTu);imLang()}

/* ===== tim ===== */
function timKiem(o){
 var q=bo(o.value).trim(),k=o.parentNode.querySelector(".kq");if(!q){k.hidden=true;return}var tu=q.split(/\s+/),r=[];
 ds().forEach(function(b){var tb=bo(b.ten+" "+b.ngan+" "+(b.dung||"")),d=tu.filter(function(w){return tb.indexOf(w)>=0}).length;if(d)r.push([d/tu.length*2,b,0,b.dung||""]);
  b.buoc.forEach(function(s,i){var ts=bo(s.viec+" "+s.ngan+" "+(s.meo||"")+" "+(s.luuY||"")),e=tu.filter(function(w){return ts.indexOf(w)>=0||tb.indexOf(w)>=0}).length,co=tu.some(function(w){return ts.indexOf(w)>=0});if(co&&e==tu.length)r.push([1.5,b,i,"Bước "+(i+1)+": "+tron(s.viec)])})});
 r=r.filter(function(x){return x[0]>=1}).sort(function(a,b){return b[0]-a[0]}).slice(0,8);
 k.innerHTML=r.length?r.map(function(x){return '<button data-f="mo" data-b="'+x[1].id+'" data-s="'+x[2]+'"><b>'+x[1].so+". "+esc(x[1].ngan)+"</b><small>"+esc(tron(x[3]).slice(0,110))+"</small></button>"}).join(""):"<p>Không thấy bài phù hợp. Thử gõ từ ngắn hơn.</p>";k.hidden=false}

/* ===== che do sua ===== */
function o(n,t,v,k){return "<label>"+t+(k?'<input data-o="'+n+'" value="'+esc(v)+'">':'<textarea data-o="'+n+'" rows="2">'+esc(v)+"</textarea>")+"</label>"}
function oSua(s){return '<div class="o-sua"><button class="nut vienx" data-f="mot-anh">'+ic("anh")+(anhCua(s)?"Đổi ảnh":"Chèn ảnh")+' (hoặc Ctrl + V)</button><button class="nut" data-f="ve-vung"'+(anhCua(s)?"":" disabled")+'>Khoanh chỗ cần bấm</button>'+o("viec","Việc cần làm (in đậm bằng **chữ**)",s.viec)+o("thay","Bạn sẽ thấy",s.thay)+o("luuY","Lưu ý",s.luuY)+o("meo","Mẹo",s.meo)+o("chep","Chữ để sao chép",s.chep)+'<label>Kiểu thao tác<select data-o="lam">'+Object.keys(LAM).map(function(k){return '<option value="'+k+'"'+(k==s.lam?" selected":"")+">"+LAM[k][2]+"</option>"}).join("")+'</select></label><button class="nut" data-f="them-buoc">Thêm bước sau bước này</button><button class="nut" data-f="xoa-buoc"'+(B[nay.b].buoc.length<2?" disabled":"")+">Xóa bước này</button></div>"}
function docFile(f,kieu){return new Promise(function(x,l){var r=new FileReader();r.onload=function(){x(r.result)};r.onerror=l;r[kieu||"readAsDataURL"](f)})}
function nenAnh(f){return docFile(f).then(function(u){return new Promise(function(x){var i=new Image();i.onload=function(){var k=Math.min(1,1600/i.width),c=doc.createElement("canvas");c.width=i.width*k;c.height=i.height*k;var g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);var w=c.toDataURL("image/webp",.85);x(w.indexOf("data:image/webp")==0?w:c.toDataURL("image/jpeg",.85))};i.onerror=function(){x(null)};i.src=u})})}
function chonFile(nhan,nhieu,xong){var i=doc.createElement("input");i.type="file";i.accept=nhan;i.multiple=nhieu;i.style.display="none";doc.body.appendChild(i);i.onchange=function(){xong([].slice.call(i.files));i.remove()};i.click()}
var NG=(document.currentScript&&/^https?:.*\/1\.js/.test(document.currentScript.src)?document.currentScript.src.replace(/[^\/]*$/,""):KG);var hLay;function napLay(){return hLay||(hLay=new Promise(function(x,l){if(window.LAY_ANH)return x();var s=doc.createElement("script");s.charset="utf-8";s.crossOrigin="anonymous";s.src=NG+"lay-anh.js?v="+PB;s.onload=x;s.onerror=function(){hLay=null;l()};doc.head.appendChild(s)}))}
function layAnh(f){napLay().then(function(){LAY_ANH.mo(D,window.KHUNG,f,function(n,t){ban=true;if(!dangSua)dangSua=true;ve(true);bao("Đã đưa ảnh vào "+n+" bước."+(t?" Còn "+t+" bước chưa có mũi tên.":""))})}).catch(function(){bao("Chưa tải được bộ tách ảnh. Kiểm tra mạng rồi thử lại.")})}
function chenMot(f){var s=B[nay.b].buoc[nay.s];nenAnh(f).then(function(u){if(!u)return bao("Không đọc được ảnh này.");var k="tay-"+Date.now();if(s.anh==null)delete s.vung;else if(!anhCua(s))k=tenAnh(s.anh);else delete s.vung;s.anh=k;D.anhs[k]=u;ban=true;ve(true);bao(s.vung?"Đã chèn ảnh.":"Đã chèn ảnh. Kéo chuột trên ảnh để khoanh chỗ cần bấm.")})}
function boDuoi(t){return bo(t).replace(/\.[a-z0-9]{2,5}$/,"").trim()}
function chenNhieu(fs){ /* khop theo ten, roi theo so thu tu, con lai lap vao buoc chua co anh */
 fs.sort(function(a,b){return a.name.localeCompare(b.name,"vi",{numeric:true})});
 Promise.all(fs.map(nenAnh)).then(function(us){
  var can=[],them=0,con=[];B.forEach(function(b){b.buoc.forEach(function(s){if(s.anh!=null&&!anhCua(s)&&can.indexOf(tenAnh(s.anh))<0)can.push(tenAnh(s.anh))})});
  us.forEach(function(u,i){if(!u)return;var t=boDuoi(fs[i].name),so=(t.match(/(\d+)\D*$/)||[])[1];
   var k=can.filter(function(c){return boDuoi(c)==t})[0]||(so&&can.filter(function(c){return /^\D*0*(\d+)$/.test(boDuoi(c))&&+RegExp.$1==+so})[0]);
   if(!k)return con.push(u);D.anhs[k]=u;can.splice(can.indexOf(k),1);them++});
  con.slice().forEach(function(u){if(can.length){D.anhs[can.shift()]=u;con.shift();them++}});
  if(con.length)B.forEach(function(b){b.buoc.forEach(function(s,j){if(con.length&&s.anh==null){var k="anh-"+b.so+"-"+(j+1);s.anh=k;delete s.vung;D.anhs[k]=con.shift();them++}})});
  ban=true;ve(true);var thieu=0;B.forEach(function(b){b.buoc.forEach(function(s){if(anhCua(s)&&!s.vung)thieu++})});
  bao("Đã đặt "+them+" ảnh."+(thieu?" Còn "+thieu+" bước cần khoanh chỗ bấm.":"")+(con.length?" Thừa "+con.length+" ảnh.":""))})}
function veVung(){var k=app.querySelector(".khung"),s=B[nay.b].buoc[nay.s];if(!k||!k.querySelector(":scope>img"))return;k.dataset.ca=1;k.classList.add("keo");dat(k,s,false,true);k.querySelector("svg.mt").innerHTML="";var a=null,h=null,c0=k.getBoundingClientRect();if(c0.top<110||c0.bottom>innerHeight-60)k.scrollIntoView({block:"center"});
 function vt(e){var c=k.getBoundingClientRect(),t=k._t;return [kep(0,(e.clientX-c.left-k.clientLeft-t.tx)/t.LW*100,100),kep(0,(e.clientY-c.top-k.clientTop-t.ty)/t.LH*100,100),e.clientX-c.left,e.clientY-c.top]}
 k.onpointerdown=function(e){e.preventDefault();a=vt(e);h=doc.createElement("i");h.className="o-keo";k.appendChild(h);try{k.setPointerCapture(e.pointerId)}catch(q){}};
 k.onpointermove=function(e){if(!a)return;var b=vt(e);h.style.cssText="left:"+Math.min(a[2],b[2])+"px;top:"+Math.min(a[3],b[3])+"px;width:"+Math.abs(a[2]-b[2])+"px;height:"+Math.abs(a[3]-b[3])+"px"};
 k.onpointerup=function(e){if(!a)return;var b=vt(e),x=Math.min(a[0],b[0]),y=Math.min(a[1],b[1]),w=Math.abs(a[0]-b[0]),q=Math.abs(a[1]-b[1]);if(w<.8||q<.8){x=kep(0,a[0]-4,92);y=kep(0,a[1]-3,94);w=8;q=6}s.vung=[x,y,w,q].map(function(n){return Math.round(n*10)/10});ban=true;setTimeout(function(){ve(true)},0)}}
function lop(h){var d=doc.createElement("div");d.className="lop";d.innerHTML='<div role="dialog" aria-modal="true">'+h+"</div>";d.onclick=function(e){if(e.target==d||e.target.closest("[data-dong]"))d.remove()};(app&&app.isConnected?app:doc.body).appendChild(d);var f=d.querySelector("input,textarea,button");if(f)f.focus();return d}
function hopChung(){var d=lop('<h2>Thông tin chung</h2><div class="o-sua">'+o("ten","Tên tài liệu",D.ten,1)+o("phanMem","Tên phần mềm",D.phanMem,1)+o("tacGia","Người viết",D.tacGia,1)+o("moTa","Giới thiệu",D.moTa)+'<label>Màu<select data-o="mauSac">'+[["cam","Cam"],["xanh","Xanh dương"],["luc","Xanh lá"],["tim","Tím"],["do","Đỏ"]].map(function(m){return '<option value="'+m[0]+'"'+(m[0]==(D.mauSac||"cam")?" selected":"")+">"+m[1]+"</option>"}).join("")+'</select></label><button class="nut" data-logo>Chọn logo</button><button class="nut" data-bia>'+(D.bia?"Đổi ảnh bìa":"Chọn ảnh bìa")+'</button>'+(D.bia?'<button class="nut" data-bo-bia>Bỏ ảnh bìa</button>':"")+'</div><div class="hang"><button class="nut" data-dong>Hủy</button><button class="nut chinh" data-ok>Lưu</button></div>'),lg=D.logo,bi=D.bia;d.querySelector("[data-bia]").onclick=function(){chonFile("image/*",false,function(f){if(f[0])nenAnh(f[0]).then(function(u){if(!u)return bao("Không đọc được ảnh này.");bi=u;bao("Đã nhận ảnh bìa.")})})};var bb=d.querySelector("[data-bo-bia]");if(bb)bb.onclick=function(){bi=null;bao("Sẽ bỏ ảnh bìa khi lưu.")};
 d.querySelector("[data-logo]").onclick=function(){chonFile("image/*",false,function(f){if(f[0])nenAnh(f[0]).then(function(u){if(!u)return bao("Không đọc được ảnh này.");lg=u;bao("Đã nhận logo.")})})};
 d.querySelector("[data-ok]").onclick=function(){d.querySelectorAll("[data-o]").forEach(function(e){D[e.dataset.o]=e.value.trim()});D.logo=lg;if(bi)D.bia=bi;else delete D.bia;D.ten=D.ten||"Tài liệu hướng dẫn";doc.documentElement.dataset.mau=D.mauSac;ban=true;d.remove();ve(true)}}
function hopTieng(){var n=Object.keys(D.tiengs).length,g=giongViet(),d=lop("<h2>Giọng đọc</h2><p>"+(n?"Đã gắn "+n+" đoạn mp3. ":"")+(g?"Bước chưa có mp3 thì máy này đọc bằng giọng "+esc(g.name)+".":"Máy này chưa có giọng tiếng Việt. Mở bằng Microsoft Edge để nghe, hoặc gắn mp3.")+"</p><p>Muốn giọng hay và giống nhau trên mọi máy: tải lời đọc, đưa vào <strong>AI Studio, Tạo audio</strong> của OneAI, lưu mỗi đoạn thành mp3 đặt tên theo mã, ví dụ <strong>1.1-2.mp3</strong> là bài 1.1 bước 2, rồi chọn tất cả ở đây.</p><div class=\"hang\"><button class=\"nut\" data-dong>Đóng</button><button class=\"nut\" data-loi>Tải lời đọc</button><button class=\"nut chinh\" data-mp3>Chọn file mp3</button></div>");
 d.querySelector("[data-loi]").onclick=function(){var cu=nay,t="";B.forEach(function(b){for(var i=0;i<=b.buoc.length;i++){nay={t:"hoc",b:b.id,s:i};t+=b.so+"-"+(i<b.buoc.length?i+1:"xong")+"\r\n"+loiDoc()+"\r\n\r\n"}});nay=cu;taiVe("loi-doc.txt","\ufeff"+t,"text/plain")};
 d.querySelector("[data-mp3]").onclick=function(){chonFile("audio/*",true,function(fs){Promise.all(fs.map(function(f){return docFile(f)})).then(function(us){var x=0;fs.forEach(function(f,i){var m=/(\d+\.\d+)\s*-\s*(\d+|xong)/i.exec(f.name);if(m){D.tiengs[m[1]+"-"+m[2].toLowerCase()]=us[i];x++}});ban=true;d.remove();ve(true);bao("Đã gắn "+x+"/"+fs.length+" đoạn."+(x<fs.length?" Tên file cần có mã dạng 1.1-2.":""))})})}}
function ghepVao(t){var m=layTrongVanBan(t),cu=D,g=0;chuan(m);var kb={};cu.bai.forEach(function(b){b.buoc.forEach(function(s,i){kb[khoaBai(b)+"|"+bo(tron(s.viec))]=[s,cu.tiengs[b.so+"-"+(i+1)]]})});var tg={},vg={};
 cu.bai.forEach(function(b){b.buoc.forEach(function(s){if(s.anh!=null&&s.vung)vg[tenAnh(s.anh)+"|"+bo(tron(s.ngan))]=s.vung})});
 nhanDl(Object.assign(m,{anhs:Object.assign({},cu.anhs,m.anhs),logo:m.logo||cu.logo,bia:m.bia||cu.bia,tacGia:m.tacGia||cu.tacGia,mauSac:m.mauSac||cu.mauSac}));
 B.forEach(function(b){b.buoc.forEach(function(s,i){var c=kb[khoaBai(b)+"|"+bo(tron(s.viec))];if(!c){if(s.anh!=null&&!s.vung&&vg[tenAnh(s.anh)+"|"+bo(tron(s.ngan))])s.vung=vg[tenAnh(s.anh)+"|"+bo(tron(s.ngan))];return}g++;if(c[0].anh!=null&&(s.anh==null||cu.anhs[tenAnh(c[0].anh)])){s.anh=c[0].anh;if(c[0].vung)s.vung=c[0].vung}if(c[1])tg[b.so+"-"+(i+1)]=c[1]})});
 D.tiengs=tg;ban=true;nay={t:"nha",b:0,s:0};ve();var n=0;B.forEach(function(b){n+=b.buoc.length});bao("Đã ghép. Giữ nguyên "+g+"/"+n+" bước cũ.")}
function ganGhep(d){function lam(t){try{ghepVao(t);d.remove()}catch(e){bao("Chưa ghép được: "+e.message)}}
 d.querySelector("[data-ok]").onclick=function(){lam(d.querySelector("[data-ma]").value)};d.querySelector("[data-file]").onclick=function(){chonFile(".html,.htm,.json,.txt",false,function(f){if(f[0])docFile(f[0],"readAsText").then(lam)})}}
function hopGhep(){ganGhep(lop('<h2>Ghép bản mới từ trợ lý</h2><p>Ảnh, chỗ khoanh và giọng đọc đang có được giữ lại cho các bước trùng nhau.</p><textarea data-ma rows="5" placeholder="Dán mã trợ lý đưa" style="width:100%"></textarea><div class="hang"><button class="nut" data-dong>Hủy</button><button class="nut" data-file>Chọn file .html</button><button class="nut chinh" data-ok>Ghép</button></div>'))}
function maNguon(d){return '<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>'+esc(d.ten)+'</title></head><body><div id="khung">Đang mở tài liệu</div><script id="du-lieu" type="application/json">'+JSON.stringify(d).replace(/</g,"\\u003c")+'</scr'+'ipt><script src="'+KG+'1.js"></scr'+'ipt></body></html>'}
function duLieuGon(){var x=JSON.parse(JSON.stringify(D));delete x.anhs;delete x.tiengs;delete x.logo;delete x.bia;delete x.khoa;delete x.capNhat;x.bai.forEach(function(b){delete b.id;delete b.so;if(!b.vai.length)delete b.vai;if(!b.loi.length)delete b.loi});return x}
function hopTroLy(){var lk=TRO_LY;try{lk=LS.getItem("tl-tro-ly")||lk}catch(e){}
 var o1=nay.t=="hoc"&&typeof nay.s=="number"&&nay.s<B[nay.b].buoc.length?"bài "+B[nay.b].so+" bước "+(nay.s+1):"",d=lop('<h2>Nhờ trợ lý sửa</h2><label for="yc"><strong>1.</strong> Anh chị muốn sửa gì?</label><textarea id="yc" rows="3" style="width:100%" placeholder="Ví dụ: '+(o1?"ở "+o1+", ":"")+'viết ngắn lại, thêm một bước in ra giấy"></textarea><button class="nut chinh" data-mo>Chép yêu cầu và mở trợ lý</button><p><strong>2.</strong> Trong OneAI, nhấn vào khung chat, nhấn <strong>Ctrl + V</strong> rồi gửi.</p><p><strong>3.</strong> Trợ lý trả lời xong, nhấn <strong>Sao chép</strong> ở khối mã, dán vào đây.</p><textarea data-ma rows="3" style="width:100%" aria-label="Dán mã trợ lý trả về" placeholder="Dán mã trợ lý trả về"></textarea><div class="hang"><button class="nut" data-dong>Đóng</button><button class="nut" data-file>Chọn file .html</button><button class="nut chinh" data-ok>Ghép</button></div><details><summary>Dùng trợ lý khác</summary><input data-lk style="width:100%" aria-label="Đường dẫn trợ lý" value="'+esc(lk)+'"></details>');
 ganGhep(d);d.querySelector("[data-mo]").onclick=function(){var y=d.querySelector("#yc").value.trim();if(!y){d.querySelector("#yc").focus();return bao("Ghi điều muốn sửa trước đã.")}var l=d.querySelector("[data-lk]").value.trim();if(!/^https:\/\//.test(l))l=TRO_LY;try{if(l!=TRO_LY)LS.setItem("tl-tro-ly",l);else LS.removeItem("tl-tro-ly")}catch(e){}
  chep("Sửa tài liệu dưới đây theo yêu cầu: "+y+(o1?"\n(Tôi đang mở "+o1+".)":"")+"\nChỉ sửa phần được yêu cầu. Các bước khác giữ nguyên từng chữ, giữ nguyên khóa anh và vung. In lại đủ khối mã, không gọi công cụ tạo file.\n\n```html\n"+'<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>'+esc(D.ten)+'</title></head><body><div id="khung">Đang mở tài liệu</div><script id="du-lieu" type="application/json">'+JSON.stringify(duLieuGon()).replace(/</g,"\\u003c")+'<\/script><script src="'+KG+'1.js"><\/script></body></html>\n```');window.open(l,"_blank","noopener")}}
function chiaSe(){if(CH.chiaSe)return CH.chiaSe();
 var w=window.open(TRANG+"/#nhan","_blank");if(!w)return bao("Trình duyệt chặn mở trang. Tải bản để sửa tiếp rồi mở ở "+TRANG.slice(8)+".");
 bao("Đang chuyển tài liệu sang trang chia sẻ.");
 noiTuyen().then(function(x){delete x.khoa;function nhan(e){if(e.origin!=TRANG||e.source!=w||!e.data||e.data.tl!="san-sang")return;w.postMessage({tl:"du-lieu",duLieu:x},TRANG);removeEventListener("message",nhan)}addEventListener("message",nhan);w.postMessage({tl:"hoi"},TRANG)})}
function demXem(id){var k="";try{k=LS.getItem("tl-khach");if(!/^[a-z0-9]{20,40}$/.test(k||"")){k="";var a=crypto.getRandomValues(new Uint8Array(15));a.forEach(function(x){k+=("0"+x.toString(16)).slice(-2)});LS.setItem("tl-khach",k)}}catch(e){}setTimeout(function(){fetch("/api/xem",{method:"POST",body:JSON.stringify({id:id,k:k}),keepalive:true}).catch(function(){})},1500)}
function hopBaoCao(){var d=lop('<h2>Báo vi phạm</h2><label for="ld">Tài liệu này có vấn đề gì?</label><textarea id="ld" rows="4" style="width:100%" placeholder="Ví dụ: lộ thông tin cá nhân, giả mạo đơn vị"></textarea><div class="hang"><button class="nut" data-dong>Hủy</button><button class="nut chinh" data-ok>Gửi</button></div>');
 d.querySelector("[data-ok]").onclick=function(){var l=d.querySelector("#ld").value.trim();if(!l)return bao("Ghi lý do giúp nhé.");fetch("/api/bao-cao",{method:"POST",body:JSON.stringify({id:CH.xem,lyDo:l})}).then(function(r){return r.json()}).then(function(r){bao(r.loi||"Đã gửi tới người quản trị.");if(!r.loi)d.remove()}).catch(function(){bao("Chưa gửi được. Kiểm tra mạng rồi thử lại.")})}}
function hopTai(){var co=JSON.stringify(D).length/1048576,thieu=[];B.forEach(function(b){b.buoc.forEach(function(s,i){if(s.anh!=null&&!anhCua(s))thieu.push(b.so+" bước "+(i+1))})});var cb=(JSON.stringify(D).match(/\[cần bổ sung/g)||[]).length;
 var d=lop("<h2>Tải file tài liệu</h2>"+(cb?'<p class="hop luu">Còn '+cb+" chỗ ghi [cần bổ sung].</p>":"")+(thieu.length?'<p class="hop luu">Chưa có ảnh: '+esc(thieu.slice(0,8).join(", "))+(thieu.length>8?" và "+(thieu.length-8)+" bước khác":"")+". Các bước này dùng hình mô phỏng.</p>":"")+"<p>File mang sẵn khung và ảnh, mở được cả khi không có mạng. Nặng khoảng "+(co+.1).toFixed(1).replace(".",",")+" MB.</p><p class=\"dan\">Tài liệu đưa lên mạng thì ai có liên kết cũng xem được. Kiểm tra ảnh không có họ tên thật, số căn cước, số điện thoại.</p><div class=\"hang\"><button class=\"nut\" data-dong>Đóng</button><button class=\"nut\" data-t=\"0\">Bản để sửa tiếp</button><button class=\"nut chinh\" data-t=\"1\">Bản gửi mọi người</button></div>");
 d.querySelectorAll("[data-t]").forEach(function(n){n.onclick=function(){xuat(n.dataset.t=="1")}})}
function layMa(){return MA&&!NGUON?Promise.resolve(MA.textContent):fetch(NGUON).then(function(r){if(!r.ok)throw 0;return r.text()})}
function noiTuyen(){var x=Object.assign({},D,{anhs:Object.assign({},D.anhs),tiengs:Object.assign({},D.tiengs)}),v=[];function lay(o,k){if(/^(\/t\/|blob:)/.test(o[k]||""))v.push(fetch(o[k]).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){return docFile(b)}).then(function(u){o[k]=u}))}Object.keys(x.anhs).forEach(function(k){lay(x.anhs,k)});Object.keys(x.tiengs).forEach(function(k){lay(x.tiengs,k)});lay(x,"logo");lay(x,"bia");return Promise.all(v).then(function(){return x})}
function xuat(khoa){Promise.all([layMa(),noiTuyen()]).then(function(kq){var ma=kq[0],x=kq[1];
  var t=new Date(),h=function(n){return ("0"+n).slice(-2)};D.capNhat=h(t.getDate())+"/"+h(t.getMonth()+1)+"/"+t.getFullYear()+" "+h(t.getHours())+":"+h(t.getMinutes());
  var dung={};B.forEach(function(b){b.buoc.forEach(function(s){if(s.anh!=null)dung[tenAnh(s.anh)]=1})});Object.keys(D.anhs).forEach(function(k){if(!dung[k])delete D.anhs[k]});
  Object.keys(x.anhs).forEach(function(k){if(!dung[k])delete x.anhs[k]});x.capNhat=D.capNhat;if(khoa)x.khoa=1;else delete x.khoa;
  var f=bo(D.ten).replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,60)||"tai-lieu";
  taiVe(f+(khoa?"":"-ban-sua")+".html",'<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(D.ten)+'</title></head><body><div id="khung">Đang mở tài liệu</div><script id="du-lieu" type="application/json">'+JSON.stringify(x).replace(/</g,"\\u003c")+"<\/script><script>"+ma.replace(/<\/script/gi,"<\\/script")+"<\/script></body></html>","text/html");ban=false;bao("Đã tải "+(khoa?"bản gửi mọi người.":"bản để sửa tiếp."))
 }).catch(function(){bao("Chưa lấy đủ khung và ảnh. Kiểm tra mạng rồi thử lại.")})}
function taiVe(ten,nd,k){var a=doc.createElement("a");a.href=URL.createObjectURL(new Blob([nd],{type:k+";charset=utf-8"}));a.download=ten;doc.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},9e3)}
var hB;function bao(t){var c=doc.querySelector(".thong");if(c)c.remove();var d=doc.createElement("div");d.className="thong";d.setAttribute("role","status");d.textContent=t;doc.body.appendChild(d);clearTimeout(hB);hB=setTimeout(function(){d.remove()},3600)}
function chep(t){function cu(){var a=doc.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";doc.body.appendChild(a);a.select();var k=false;try{k=doc.execCommand("copy")}catch(e){}a.remove();bao(k?"Đã sao chép.":"Trình duyệt chặn sao chép. Bôi đen chữ rồi nhấn Ctrl + C.")}if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(function(){bao("Đã sao chép.")},cu);else cu()}

/* ===== su kien ===== */
var F={nha:function(){nay.t="nha";ve()},ban:function(){nay.t="ban";ve()},mau:function(){nay.t="mau";ve()},hoc:function(){var c=luu.cuoi&&ds().filter(function(b){return khoaBai(b)==luu.cuoi[0]})[0]||ds()[0];moBai(c.id,0)},
 "hoc-tiep":function(){var c=ds().filter(function(b){return khoaBai(b)==luu.cuoi[0]})[0];moBai(c.id,Math.min(luu.cuoi[1],c.buoc.length))},"lam-lai":function(){luu.x={};luu.cuoi=null;ghi();ve()},
 "doi-vai":function(){dungHet();nay.t="vai";ve()},vai:function(n){luu.vai=n.dataset.v||"";ghi();nay.t="nha";ve()},bai:function(n){if(+n.dataset.b==nay.b&&nay.t=="hoc"&&innerWidth<=860){moDs=false}moBai(n.dataset.b,0)},mo:function(n){moBai(n.dataset.b,+n.dataset.s)},buoc:function(n){moBai(nay.b,+n.dataset.s)},
 "mo-ds":function(){moDs=!moDs;app.querySelector(".cot").classList.toggle("mo-ra",moDs)},tat:function(){dungHet();nay.s=nay.s=="tat"?0:"tat";ve()},"in":function(){print()},tiep:function(){di(1)},lui:function(){di(-1)},
 vung:function(){if(!dangSua)di(1)},"xem-lai":function(){var k=app.querySelector(".khung");dien(k,sCua(k))},zoom:function(){var k=app.querySelector(".khung");if(k.dataset.ca)delete k.dataset.ca;else k.dataset.ca=1;dien(k,sCua(k),true)},video:function(){window.open(B[nay.b].buoc[nay.s].video,"_blank","noopener")},
 chep:function(n){chep(B[n.dataset.b].buoc[n.dataset.s].chep)},
 nghe:function(){if(ngheBat){ngheBat=false;imLang();capNut();henTu();return}ngheBat=true;clearTimeout(hTu);if(!phat())bao("Máy này chưa có giọng tiếng Việt. Mở bằng Microsoft Edge hoặc điện thoại để nghe.");else capNut()},
 "tu-chay":function(){if(tuChay){dungHet();ve(true);return}tuChay=true;ngheBat=!!(giongViet()||Object.keys(D.tiengs).length);ve(true);if(ngheBat&&!phat())henTu()},
 sua:function(){dungHet();dangSua=!dangSua;if(dangSua&&nay.t!="hoc")nay={t:"hoc",b:ds()[0].id,s:0};if(dangSua&&typeof nay.s!="number"||nay.s>=B[nay.b].buoc.length)nay.s=0;ve(true)},
 "lay-anh":function(){layAnh()},"nhieu-anh":function(){chonFile("image/*",true,function(f){if(f.length)chenNhieu(f)})},"mot-anh":function(){chonFile("image/*",false,function(f){if(f[0])chenMot(f[0])})},"ve-vung":function(){veVung();bao("Kéo chuột trên ảnh để khoanh chỗ cần bấm.")},
 "them-buoc":function(){B[nay.b].buoc.splice(nay.s+1,0,{ngan:"Bước mới",viec:"Nhấn **[tên nút]**.",lam:"nhan"});doiTieng(nay.b,nay.s+1,1);ban=true;nay.s++;ve(true)},
 "xoa-buoc":function(){var s=B[nay.b].buoc.splice(nay.s,1)[0];doiTieng(nay.b,nay.s,-1);ban=true;nay.s=Math.min(nay.s,B[nay.b].buoc.length-1);ve(true);bao("Đã xóa bước “"+tron(s.ngan)+"”.")},
 tieng:hopTieng,chung:hopChung,ghep:hopGhep,tai:hopTai,chia:chiaSe,"tro-ly":hopTroLy,"bao-cao":hopBaoCao};
function doiTieng(b,tu,d){var so=B[b].so,m={},x;Object.keys(D.tiengs).forEach(function(k){x=k.split("-");if(x[0]!=so||x[1]=="xong"||+x[1]<=tu)m[k]=D.tiengs[k];else if(d>0)m[so+"-"+(+x[1]+1)]=D.tiengs[k];else if(+x[1]>tu+1)m[so+"-"+(+x[1]-1)]=D.tiengs[k]});D.tiengs=m}
function ganSuKien(){
 app.addEventListener("click",function(e){
  var n=e.target.closest("[data-f]");if(n&&F[n.dataset.f]&&!n.disabled){e.preventDefault();F[n.dataset.f](n);return}
  if(!e.target.closest(".tim"))app.querySelectorAll(".kq").forEach(function(k){k.hidden=true});
  var k=e.target.closest(".khung");if(k&&!k.dataset.tinh&&!dangSua){if(e.target.closest("[data-dich]")){if(e.target.tagName!="INPUT")di(1);return}var v=k.querySelector(".vung");if(!v.hidden){v.classList.remove("lac");void v.offsetWidth;v.classList.add("lac")}}});
 app.addEventListener("input",function(e){var t=e.target;if(t.type=="search")timKiem(t);else if(t.dataset.o&&t.closest(".san")){var s=B[nay.b].buoc[nay.s],k=t.dataset.o;if(t.value)s[k]=t.value;else if(k!="viec")delete s[k];ban=true;if(k=="lam"){dien(app.querySelector(".khung"),s,true)}}});
 doc.addEventListener("keydown",function(e){if(e.key=="Escape"){var l=app.querySelector(".lop");if(l)return l.remove()}if(e.target.closest&&e.target.closest(".khung")&&e.target.tagName=="INPUT"&&e.key=="Enter")return di(1);if(nay.t!="hoc"||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.altKey||e.metaKey||app.querySelector(".lop"))return;if(e.key=="ArrowRight")di(1);if(e.key=="ArrowLeft"&&ke(-1))di(-1)});
 doc.addEventListener("paste",function(e){if(!dangSua||nay.t!="hoc")return;var f=[].filter.call(e.clipboardData&&e.clipboardData.files||[],function(x){return /^image/.test(x.type)});if(f[0]){e.preventDefault();chenMot(f[0])}});
 window.addEventListener("beforeunload",function(e){if(ban&&window==top&&!CH.khongHash){e.preventDefault();e.returnValue=""}})}

/* ===== mo dau ===== */
function moMan(loi){app.innerHTML='<main class="mo-dl"><h1>Mở tài liệu tương tác</h1><p class="dan">Chọn file .html trợ lý đã tạo, hoặc sao chép cả khối mã trong câu trả lời rồi dán vào đây.</p>'+(loi?'<p class="hop luu">'+esc(loi)+"</p>":"")+'<textarea aria-label="Dán mã trợ lý đưa" placeholder="Dán mã vào đây"></textarea><div class="may-hang"><button class="nut chinh" data-m="dan">Mở tài liệu</button><button class="nut" data-m="file">Chọn file</button></div><p class="dan">Tài liệu gốc là Word, Excel, PDF, PowerPoint có ảnh? Mở xong nhấn <strong>Sửa</strong>, <strong>Lấy ảnh từ tài liệu gốc</strong>, ảnh tự vào đúng bước.</p></main>';
 function nhan(t){try{nhanDl(layTrongVanBan(t));batDau()}catch(e){moMan("Chưa đọc được: "+e.message+". Nhờ trợ lý “in lại dữ liệu cho đúng JSON”.");app.querySelector("textarea").value=t}}
 app.querySelector('[data-m="dan"]').onclick=function(){nhan(app.querySelector("textarea").value)};app.querySelector('[data-m="file"]').onclick=function(){chonFile(".html,.htm,.json,.txt",false,function(f){if(f[0])docFile(f[0],"readAsText").then(nhan)})}}
var daGan=false;
function batDau(){if(!daGan){ganSuKien();daGan=true}
 var h=!CH.khongHash&&window==top&&/^#(\d+\.\d+)(?:\/(\d+))?/.exec(location.hash||""),b=h&&B.filter(function(x){return x.so==h[1]})[0];
 if(b)return moBai(b.id,kep(0,(+h[2]||1)-1,b.buoc.length));nay={t:D.vai.length>1&&luu.vai==null?"vai":"nha",b:0,s:0};ve()}
function napCss(){if(doc.getElementById("css-khung"))return;var st=doc.createElement("style");st.id="css-khung";st.textContent=CSS;doc.head.appendChild(st)}
function chay(){
 if(doc.getElementById("trang"))return napCss();
 var d=doc.getElementById("du-lieu")||doc.querySelector('script[type="application/json"]'),t=d&&d.textContent,g=doc.getElementById("khung"),xem=g&&g.dataset.xem;
 doc.querySelectorAll("style,link[rel=stylesheet]").forEach(function(e){e.remove()});napCss();
 if(!doc.querySelector("meta[name=viewport]")){var m=doc.createElement("meta");m.name="viewport";m.content="width=device-width,initial-scale=1";doc.head.appendChild(m)}
 doc.documentElement.lang="vi";doc.body.removeAttribute("class");doc.body.removeAttribute("style");
 [].slice.call(doc.body.children).forEach(function(e){if(e.tagName!="SCRIPT")e.remove()});
 app=doc.createElement("div");app.id="khung";doc.body.insertBefore(app,doc.body.firstChild);
 if(!t||!t.trim())return moMan();
 try{nhanDl(docJson(t))}catch(e){return moMan("Dữ liệu trong file bị lỗi: "+e.message+". Nhờ trợ lý “in lại dữ liệu cho đúng JSON” rồi dán vào đây.")}
 if(xem){CH.xem=xem;D.khoa=1;demXem(xem)}
 batDau()}
/* trang tailieu.vudoanbinhminh.id.vn dung chung khung qua doi tuong nay */
window.KHUNG={mo:function(d,goc,ch){CH=ch||{};if(app!==goc)daGan=daGan&&goc.dataset.gan;app=goc;goc.dataset.gan=1;ban=false;dangSua=false;nhanDl(d);if(D.vai.length>1&&luu.vai==null)luu.vai="";batDau();if(ch&&ch.sua)F.sua()},dong:function(){dungHet();nay.t="";if(app)app.innerHTML=""},lay:function(){return D},daDoi:function(v){if(v!=null)ban=v;return ban},veLai:function(){ve(true)},doc:layTrongVanBan,kiem:function(d){return chuan(JSON.parse(JSON.stringify(d)))},bao:bao,lop:lop,chep:chep,ic:ic,esc:esc,chonFile:chonFile,layAnh:layAnh,maNguon:maNguon,docFile:docFile,troLy:function(){try{return LS.getItem("tl-tro-ly")||TRO_LY}catch(e){return TRO_LY}}};
window.KHUNG_TAI_LIEU=PB;
if(doc.readyState=="loading")doc.addEventListener("DOMContentLoaded",chay);else chay();
})();
