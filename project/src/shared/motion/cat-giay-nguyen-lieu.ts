const NGUYEN_LIEU_CAT_GIAY_API = 1;
export const HUONG_DAN_VAT_GIAY_RIENG = `V\u1EADt ch\u01B0a c\xF3: catGiayVatRieng({id,x,y,z,co,goc,mau,duongVien:[[x,y],...],chiTiet:[{mau:'#RRGGBB',duongVien:[[x,y],...]}]}) tr\u1EA3 th\xE2n gi\u1EA5y v\xE0 t\u1EEB2chi ti\u1EBFt nh\u1EADn di\u1EC7n. M\u1ED7i \u0111\u01B0\u1EDDng3..80\u0111i\u1EC3mXYc\u1EE5c b\u1ED9; gi\u1EEF h\xECnh h\u1ECDc c\u1ED1 \u0111\u1ECBnh, chuy\u1EC3n b\u1EB1ngx/y/goc/co. T\u1EF1 thi\u1EBFt k\u1EBF \u0111\xFAng v\u1EADt, kh\xF4ng nh\u1EADn di\u1EC7n ch\u1EC9 b\u1EB1ngid. M\u1ED7i c\u1EA3nh m\u1EDBi c\u1EA7n ch\u1EE7 th\u1EC3 t\u1EEBcatGiayNhanVat/catGiayDaoCu/catGiayVatRieng; v\xE0i h\u1ED9p ho\u1EB7c ch\u1EC9 h\u1EADu c\u1EA3nh kh\xF4ng thay \u0111\u01B0\u1EE3c ch\u1EE7 th\u1EC3. \u0110\u01B0\u1EE3c th\xEAm h\xECnh h\u1ECDcAPIchung cho b\u1ED9 ph\u1EADn/h\xE0nh \u0111\u1ED9ng ph\u1EE5.`;
export const HUONG_DAN_NGUYEN_LIEU_CAT_GIAY = `NGUY\xCAN LI\u1EC6U GI\u1EA4Y C\xD3 S\u1EB4N TRONG QUICKJS, phi\xEAn b\u1EA3n${NGUYEN_LIEU_CAT_GIAY_API}, KH\xD4NG KHAI B\xC1O L\u1EA0I:
T\u01AF\u1EDAI C\xC2Y: d\xF9ng vat.push(...catGiayTuoiCay({nguoi:cfgNguoi,binh:cfgBinh,cay:cfgChau,t})). Helper t\u1EF1 d\xE0n ng\u01B0\u1EDDi \u0111\u1EE9ng b\xEAn tr\xE1i ch\u1EADu, gi\u1EEF ch\xE2n, t\xEDnh b\xECnh trong t\u1EA7m tay v\xE0 nghi\xEAng v\u1EC1 ch\u1EADu; d\u1EF1ng ng\u01B0\u1EDDi, b\xECnh, ch\u1EADu/c\xE2y v\xE0 d\xF2ng n\u01B0\u1EDBc theo t. AI ch\u1ECDn v\u1ECB tr\xED ch\u1EADu/c\u1EE1/cast/m\xE0u; v\u1ECB tr\xED tay/b\xECnh/ng\u01B0\u1EDDi b\xEAn trong \u0111\u1ED9ng t\xE1c do helper t\xEDnh; kh\xF4ng push l\u1EA1i t\u1EEBng ph\u1EA7n. Gi\u1EEF cfgBinh.kieu="binh-tuoi", cfgChau.kieu="chau-cay"; cfgChau.p \u0111i\u1EC1u khi\u1EC3n c\xE2y l\u1EDBn, kh\xF4ng t\u1EF1 th\xEAm k\u1EBFt qu\u1EA3. Ch\u1EADu m\u1EB7c \u0111\u1ECBnh t\u1EF1 neo tr\xEAn s\xE0n0: d\xF9ng matDat:0, ch\u1EC9 ch\u1ECDnx/co/p/m\xE0u, kh\xF4ng t\u1EF1 t\xEDnh t\xE2mY. Tr\xEAn b\xE0n d\xF9ng matDat=1.77*coB\xE0n v\xE0 v\u1EBD b\xE0n \u0111\u1EE1. Ch\u1EC9 neo:"tam" m\u1EDBi t\u1EF1 d\xF9ngy l\xE0m t\xE2m ch\u1EADu; khi \u0111\xF3 t\xE2m ph\u1EA3i cao h\u01A1n m\u1EB7t \u0111\u1EE1 .76*coCh\u1EADu. K\xEDnh hi\u1EC3n vi \u0111\u1EB7t t\xE2m cao h\u01A1n m\u1EB7t b\xE0n .8*co. C\xE1c v\u1EADt \u0111\u1EE9ng ph\u1EA3i c\xF3 \u0111i\u1EC3m t\u1EF1a, kh\xF4ng \u0111\u1EC3 ch\u1EADu/\u0111\xE8n treo l\u01A1 l\u1EEDng; treo:true ch\u1EC9 khi l\u1EDDi c\xF3 treo/bay.
catGiayNhanVat(o) tr\u1EA3 m\u1EA3ng vat: ng\u01B0\u1EDDi c\xF3 m\u1EB7t, t\xF3c, tai, m\u0169i, m\xE1, mi\u1EC7ng, c\u1ED5 \xE1o, t\xFAi/c\xFAc, tay \xE1o, qu\u1EA7n/v\xE1y v\xE0 gi\xE0y. o={id:'lan',x:0,y:0,z:.2,co:1,mauAo:'#6d9d83',mauDa:'#e3b58c',mauToc:'#574b40',mauQuan:'#526879',toc:'ngan',trangPhuc:'thuong',camXuc:'vui'}. toc=ngan|dai|xoan; mu=khong|vanh, mauMu t\xF9y ch\u1ECDn; trangPhuc=thuong|ao-khoac|ao-blouse|vay. Gi\u1EEF id/m\xE0u/t\xF3c/c\u1EE1 c\xF9ng vai. Kh\xF4ng d\xF9ng ng\u01B0\u1EDDi cho th\xFA v\u1EADt.
Nh\xE2n v\u1EADt cao3.65*co (c\xF3 m\u0169 t\u1EDBi3.9*co), y l\xE0 m\u1EB7t \u0111\u1EA5t d\u01B0\u1EDBi CH\xC2N, vai \u1EDFy+2.28*co. co=.35..2. \u0110\u1EE9ng d\xF9ngy=0, kh\xF4ng \u0111\u1EB7t ng\u01B0\u1EDDi l\xEAn b\xE0n. tayTrai/tayPhai=[g\xF3cTr\xEAn,g\xF3cD\u01B0\u1EDBi] RADIAN; tayTraiDen/tayPhaiDen=[x,y] TH\u1EBE GI\u1EDAI \u0111\u1EC3 v\u1EDBi/c\u1EA7m \u0111\xFAng \u0111i\u1EC3m, t\u1EA7m tay1.08*co, xa h\u01A1n ph\u1EA3i d\u1ECBch ng\u01B0\u1EDDi. chanTrai/chanPhai ho\u1EB7c chanTraiDen/chanPhaiDen, tuThe:'tu-do', nghieng, nhin v\xE0 chopMat theo b\u1ED9 kh\u1EDBp chung. B\u1ECF g\xF3c ch\xE2n khi \u0111\u1EE9ng. khopCatGiay(o) tr\u1EA3 {dau,tayTrai,tayPhai,chanTrai,chanPhai,khuuTrai,khuuPhai,goiTrai,goiPhai}, c\xE1c \u0111i\u1EC3m[x,y,z] \u0111\xFAng h\xECnh. camXuc=binh-tinh|vui|lo-lang|buon|ngac-nhien|quyet-tam. M\u1ED7i ng\u01B0\u1EDDi kho\u1EA3ng30\u201340m\u1EA3ng t\xF9y t\xF3c/m\u0169/trang ph\u1EE5c, th\u01B0\u1EDDng1\u20132ng\u01B0\u1EDDi/khung.
catGiayDaoCu(o) tr\u1EA3 m\u1EA3ng vat, o={id:'sach',kieu:'sach',x:0,y:2,z:.4,co:1,goc:0,mau:'#cb5f50',mo:1,p:1}. kieu=sach|coc|dien-thoai|vali|binh-tuoi|chau-cay|cay|ban|ghe|binh-thi-nghiem|kinh-hien-vi|dia-nuoi-cay|lo-thuoc|dong-ho|den-ban. \u0110\u1EA1o c\u1EE5 c\xF3 n\xE9t ri\xEAng, kh\xF4ng ph\u1EA3i m\u1ED9t h\u1ED9p \u0111\u1EA1i di\u1EC7n. Ch\u1EC9 d\xF9ng \u0111\xFAng v\u1EADt c\xF3 trong l\u1EDDi; v\u1EADt thi\u1EBFu t\u1EF1 thi\u1EBFt k\u1EBF b\u1EB1ng h\xECnh h\u1ECDcXY, kh\xF4ng \u0111\u1ED5i n\u1ED9i dung \u0111\u1EC3 d\xF9ng kho. co=.1..3,goc xoayXY; p=0..1ch\u1EC9 d\xF9ng cho c\xE2y l\u1EDBn l\xEAn, kim \u0111\u1ED3ng h\u1ED3 ho\u1EB7c n\u1EA5m lan, kh\xF4ng t\u1EF1 th\xEAm s\u1EF1 ki\u1EC7n.
\u0110\u1EA1o c\u1EE5 c\u1EA7m tay c\xF3 t\xE2m[x,y]. RI\xCANG ban/ghe/den-ban: [x,y] l\xE0 CH\xC2N tr\xEAn m\u1EB7t \u0111\u1EE1 (y=0\u0111\u1EB7t s\xE0n; \u0111\xE8n y=1.77\u0111\u1EB7t tr\xEAn b\xE0n chu\u1EA9n); neo:"tam" m\u1EDBi d\xF9ng t\xE2m. B\xE0n chu\u1EA9n m\u1EB7t tr\xEAny+1.77*co, kh\xF4ng \u0111\u1EB7t y=.9khi mu\u1ED1n ch\xE2n d\u01B0\u1EDBi s\xE0n0. K\xEDch th\u01B0\u1EDBc chu\u1EA9n: s\xE1ch.7x.9,c\u1ED1c.5x.6,vali.95x.9,b\xECnh t\u01B0\u1EDBi1x.8,ch\u1EADu c\xE2y.9x1.6,b\xE0n3.5x1.8(ch\xE2n d\u01B0\u1EDBi t\xE2m.9),gh\u1EBF1x1.8,b\xECnh th\xED nghi\u1EC7m.8x1.2,k\xEDnh hi\u1EC3n vi1x1.8,\u0111\u0129a1.7x1.1,l\u1ECD thu\u1ED1c.8x1.4,\u0111\u1ED3ng h\u1ED31.3x1.3,\u0111\xE8n1x1.7. T\u1EF1 \u0111\u1EB7t ch\xE2n b\xE0n/gh\u1EBF \u0111\xFAng s\xE0n v\xE0 m\u1EB7t b\xE0n \u0111\xFAng cao \u0111\u1ED9, kh\xF4ng d\u1EF1ng b\xE0n che c\u1EA3 ng\u01B0\u1EDDi.
C\u1EA6M/N\xC2NG/T\u01AF\u1EDAI B\u1EAET BU\u1ED8C \u01AFU TI\xCAN M\u1ED8T TAY, kh\xF4ng t\u1EF1 \u0111\u1EB7t hai tayDen: vat.push(...catGiayCamDaoCu({nguoi:cfgNguoi,daoCu:cfgDaoCu,tay:"phai"})); helper d\u1EF1ng c\u1EA3 ng\u01B0\u1EDDi v\xE0 v\u1EADt, tay ch\u1EA1m \u0111\xFAng \u0111i\u1EC3m n\u1EAFm. Cho cfgDaoCu.x/y/goc thay \u0111\u1ED5i theo m\u1ED1c l\u1EDDi \u0111\u1EC3 n\xE2ng/nghi\xEAng/t\u01B0\u1EDBi; kh\xF4ng push l\u1EA1i c\xF9ng ng\u01B0\u1EDDi/v\u1EADt. N\u1EBFu qu\xE1 t\u1EA7m th\xEC d\u1ECBch ng\u01B0\u1EDDi/ch\u1ECDn c\u1EE1/v\u1ECB tr\xED h\u1EE3p l\xFD, kh\xF4ng k\xE9o d\xE0i tay. KH\xD4NG ch\u1EC9 n\xE2ng v\u1ECB tr\xED v\u1EADt trong khi hai tay bu\xF4ng.
mocDaoCuCatGiay(o) tr\u1EA3 {tam,cam} l\xE0 \u0111i\u1EC3m n\u1EAFm TH\u1EBE GI\u1EDAI c\u1EE7a \u0111\u1EA1o c\u1EE5. Khi c\u1EA7m, d\xF9ng cam l\xE0m tayPhaiDen/tayTraiDen v\xE0 gi\u1EEF v\u1ECB tr\xED v\u1EADt theo c\xF9ng \u0111i\u1EC3m tay; kh\xF4ng ch\u1EC9 vi\u1EBFt \u201Cc\u1EA7m\u201D trong yTuong. V\u1EDBi b\xECnh t\u01B0\u1EDBi tay n\u1EAFm n\u1EB1m b\xEAn tr\xE1i th\xE2n, s\xE1ch/vali/c\u1ED1c c\xF3 \u0111i\u1EC3m n\u1EAFm theo quai/c\u1EA1nh.
catGiayBoiCanh(o) tr\u1EA3 c\xE1c l\u1EDBp m\xF4i tr\u01B0\u1EDDng, o={id:'phong',kieu:'phong',x:0,y:0,z:-1,co:1,mau:'#b9dce3',p:0}. kieu=pho|phong|vuon; d\xF9ng n\u01A1i ph\xF9 h\u1EE3p l\u1EDDi. Ph\u1ED1 c\xF3 nh\xE0/c\u1EEDa nhi\u1EC1u l\u1EDBp, ph\xF2ng c\xF3 c\u1EEDa s\u1ED5/r\xE8m/k\u1EC7, v\u01B0\u1EDDn c\xF3 \u0111\u1EA5t/l\xE1/m\xE2y/m\u1EB7t tr\u1EDDi. p l\xE0 v\u1ECB tr\xED chuy\u1EC3n \u0111\u1ED9ng m\xE2y0..1, t\xEDnh t\u1EEBt; kh\xF4ng t\u1EF1 l\u1EB7p to\xE0n c\u1EA3nh. M\u1ECDi l\u1EDBp n\u1EC1n l\xE0 trang-tri, AI t\u1EF1 th\xEAm v\u1EADt k\u1EC3 chuy\u1EC7n \u1EDF tr\u01B0\u1EDBc. C\xF3 th\u1EC3 t\u1EF1 v\u1EBD n\u01A1i kh\xE1c, kh\xF4ng \xE9p m\u1ECDi \u0111\u1EC1 v\xE0o ba n\u01A1i n\xE0y.
KI\u1EC2U THAM S\u1ED0: nguoi/daoCu/binh/cay trong helper h\xE0nh \u0111\u1ED9ng l\xE0 OBJECT C\u1EA4U H\xCCNH c\xF3id, kh\xF4ng ph\u1EA3i m\u1EA3ngvat \u0111\xE3 g\u1ECDi t\u1EEBcatGiayNhanVat/catGiayDaoCu. V\xCD D\u1EE4 C\u1EA6M \u0110\u1EA6Y \u0110\u1EE6: vat.push(...catGiayCamDaoCu({nguoi:{id:"lan",x:0,y:0,co:1},daoCu:{id:"sach",kieu:"sach",x:.8,y:2.2,co:1},tay:"phai"})); V\xCD D\u1EE4 T\u01AF\u1EDAI \u0110\u1EA6Y \u0110\u1EE6: vat.push(...catGiayTuoiCay({nguoi:{id:"lan",y:0,co:1},binh:{id:"binh",co:.8},cay:{id:"chau",x:1.2,matDat:0,co:.8,p:.2},t}));
V\xCD D\u1EE4 C\xC1CH GH\xC9P, kh\xF4ng sao ch\xE9p n\u1ED9i dung v\xED d\u1EE5: const vat=[...catGiayBoiCanh({id:'nen',kieu:'phong'}),...catGiayNhanVat({id:'lan',x:-1,camXuc:'vui'}),...catGiayDaoCu({id:'sach',kieu:'sach',x:1,y:2})];return {vat,mayQuay:{viTri:[0,2,12],nhin:[0,2,0]}}. T\u1ED1i \u0111a180v\u1EADt; kh\xF4ng g\u1ECDi l\u1EA1i ng\u01B0\u1EDDi/\u0111\u1EA1o c\u1EE5 \u0111\xE3 push. Kh\xF4ng import/URL/text/host, h\xECnh h\u1ECDc ph\u1EA3i c\u1ED1 \u0111\u1ECBnh khi chuy\u1EC3n \u0111\u1ED9ng.`;
const THU_VIEN_CAT_GIAY = String.raw`
const __tuongTacCG={nguoi:[],daoCu:[]};
function __butCG(o,loai){
 if(!o||typeof o.id!=='string'||!/^[-a-zA-Z0-9_]{1,30}$/.test(o.id))throw Error('Nguyên liệu giấy cần id riêng bằng chữ/số/gạch');
 const x=__soDA(o.x,0),y=__soDA(o.y,0),z=__soDA(o.z,loai==='bc'?-1:.4),co=__soDA(o.co,1),g=__soDA(o.goc,0),mo=__soDA(o.mo,1),vat=[];
 if(co<.1||co>3||mo<0||mo>1)throw Error('Cỡ giấy cần .1..3, độ hiện0..1');
 const mau=c=>{if(typeof c!=='string'||!/^#[a-f0-9]{6}$/i.test(c))throw Error('Màu giấy cần #RRGGBB');return {mau:c,nham:1,kimLoai:0,van:'tron'}};
 const diem=(a,b,d=0)=>[x+co*(a*Math.cos(g)-b*Math.sin(g)),y+co*(a*Math.sin(g)+b*Math.cos(g)),z+d];
 function them(ten,hinh,thamSo,ds,a,b,rx,ry,c,d=0,vai){vat.push({id:'cg-'+loai+'-'+o.id+'-'+ten,hinh,thamSo,...(ds?{diem:ds}:{}),viTri:diem(a,b,d),goc:[0,0,g],tiLe:[co*rx,co*ry,1],vatLieu:mau(c),mo,vaiTro:vai||(loai==='bc'?'trang-tri':'chinh')})}
 return {vat,diem,co,g,them,
  daGiac:(ten,ds,c,d=0,vai)=>them(ten,'extrude',[.02],ds,0,0,1,1,c,d,vai),
  tron:(ten,a,b,rx,ry,c,d=0,vai)=>them(ten,'sphere',[1],null,a,b,rx,ry,c,d,vai),
  hop:(ten,a,b,w,h,c,d=0,vai)=>them(ten,'box',[w,h,.02],null,a,b,1,1,c,d,vai),
  net:(ten,ds,c,r=.012,d=0)=>them(ten,'tube',[r],ds.map(p=>[p[0],p[1],0]),0,0,1,1,c,d),
  bang:(ten,p,q,rong,c,d=0)=>{const dx=q[0]-p[0],dy=q[1]-p[1],dai=Math.hypot(dx,dy);if(dai<.001)throw Error('Bộ phận giấy không được dài0');them(ten,'extrude',[.02],[[0,-.5],[1,-.43],[1,.43],[0,.5]],p[0],p[1],dai,rong,c,d);vat[vat.length-1].goc[2]+=Math.atan2(dy,dx)}
 };
}
function khopCatGiay(o){return khopNguoiQueDienAnh(o)}
function catGiayNhanVat(o){
 if(!o||Array.isArray(o)||typeof o.id!=='string')throw Error('catGiayNhanVat cần OBJECT cấu hình cóid,x,y,co; không truyền mảngvat/hình đã vẽ.');
 let k;try{k=__khopDA(o)}catch(e){throw Error(String(e.message||e)+' CẮT GIẤY: nếu đang cầm/nâng/tưới, dùng catGiayCamDaoCu({nguoi:cfgNguoi,daoCu:cfgDaoCu,tay:"phai"}) với MỘT tay; bỏ tayTraiDen/tayPhaiDen tự đặt và không push lại người/vật. Hai tay cùng với tới một vật bên phải thường làm tay trái vượt tầm. Không nới độ dài tay.');}
 const ao=o.mauAo||'#6d9d83',da=o.mauDa||'#e3b58c',toc=o.mauToc||'#574b40',quan=o.mauQuan||'#526879',trang=o.trangPhuc||'thuong',t=o.toc||'ngan',cx=o.camXuc||'binh-tinh';
 if(!['thuong','ao-khoac','ao-blouse','vay'].includes(trang)||!['ngan','dai','xoan'].includes(t)||!['khong','vanh'].includes(o.mu||'khong')||!['binh-tinh','vui','lo-lang','buon','ngac-nhien','quyet-tam'].includes(cx))throw Error('Trang phục/tóc/mũ/biểu cảm giấy chưa hỗ trợ');
 // Cùng phép quay quanh hông và cùng khớp/IK với facade dùng chung.
 const p=(a,b)=>[a,b-1.48],dich=k.diem([0,1.48]);
 const c=__butCG(Object.assign({},o,{x:dich[0],y:dich[1],goc:k.a}),'nv');
 const poly=(ten,ds,m,d=0,vai)=>c.daGiac(ten,ds.map(q=>p(q[0],q[1])),m,d,vai),oval=(ten,x,y,rx,ry,m,d=0,vai)=>c.tron(ten,x,y-1.48,rx,ry,m,d,vai),rect=(ten,x,y,w,h,m,d=0)=>c.hop(ten,x,y-1.48,w,h,m,d),net=(ten,ds,m,r=.012,d=0)=>c.net(ten,ds.map(q=>p(q[0],q[1])),m,r,d);
 if(t==='dai')poly('toc-sau',[[-.48,3.28],[-.4,3.6],[.38,3.6],[.52,3.2],[.55,2.45],[-.53,2.45]],toc,-.02);
 for(const [ben,chi] of [['trai',k.ct],['phai',k.cp]]){
  c.bang('chan-'+ben,p(...chi[0]),p(...chi[1]),.24,quan,0);c.bang('ong-quan-'+ben,p(...chi[1]),p(...chi[2]),.21,quan,0);
  const q=chi[2];poly('giay-'+ben,[[q[0]-.12,q[1]+.08],[q[0]+.14,q[1]+.08],[q[0]+.24,q[1]-.02],[q[0]+.22,q[1]-.085],[q[0]-.13,q[1]-.085]],'#3b3d3a',.015);
 }
 const mauAo=trang==='ao-blouse'?'#f5efdc':ao;
 for(const [ben,chi] of [['trai',k.tt],['phai',k.tp]]){c.bang('tay-ao-'+ben,p(...chi[0]),p(...chi[1]),.25,mauAo,.02);c.bang('tay-duoi-'+ben,p(...chi[1]),p(...chi[2]),.20,mauAo,.025);oval('ban-tay-'+ben,...chi[2],.12,.15,da,.14)}
 poly('than',[[-.39,2.28],[-.24,2.43],[.24,2.43],[.39,2.28],[.37,1.37],[-.37,1.37]],mauAo,.03,'tieu-diem');
 if(trang==='vay')poly('vay',[[-.35,1.63],[.35,1.63],[.61,.65],[-.61,.65]],ao,.035);
 oval('co',0,2.5,.14,.23,da,.04);
 poly('co-ao-trai',[[-.22,2.43],[0,2.28],[-.09,2.13],[-.29,2.35]],'#fbf5e6',.055);poly('co-ao-phai',[[.22,2.43],[0,2.28],[.09,2.13],[.29,2.35]],'#eee5d1',.055);
 if(trang==='ao-blouse'||trang==='ao-khoac'){
  poly('ve-trai',[[-.31,2.37],[-.14,2.42],[-.06,2.04],[-.17,2.13],[-.12,1.38],[-.36,1.38]],trang==='ao-blouse'?'#fbf6e8':ao,.06);
  poly('ve-phai',[[.31,2.37],[.14,2.42],[.06,2.04],[.17,2.13],[.12,1.38],[.36,1.38]],trang==='ao-blouse'?'#eee5d1':ao,.065);
 }else for(let j=0;j<3;j++)oval('cuc-'+j,0,2.02-j*.2,.022,.023,'#e9dbb7',.065);
 rect('tui',.23,1.86,.19,.16,trang==='ao-blouse'?'#d8ceba':'#e8d5af',.07);
 oval('tai-trai',-.41,2.99,.075,.12,da,.075);oval('tai-phai',.41,2.99,.075,.12,da,.075);
 oval('dau',0,3.02,.40,.49,da,.08,'tieu-diem');
 poly('toc',[[-.42,3.04],[-.44,3.39],[-.28,3.57],[.06,3.6],[.31,3.48],[.44,3.25],[.39,3.05],[.28,3.23],[.23,3.39],[.06,3.36],[-.1,3.42],[-.28,3.31]],toc,.095);
 if(t==='xoan')for(let j=0;j<5;j++)oval('toc-xoan-'+j,-.32+j*.16,3.48+Math.sin(j)*.04,.13,.13,toc,.10);
 if(o.mu==='vanh'){poly('mu-than',[[-.43,3.48],[-.32,3.86],[-.06,3.76],[.28,3.88],[.42,3.49]],o.mauMu||'#74614b',.13);poly('mu-vanh',[[-.62,3.49],[.44,3.51],[.59,3.4],[-.62,3.38]],o.mauMu||'#5e5042',.14)}
 const nhin=Math.max(-1,Math.min(1,__soDA(o.nhin,0))),chop=Math.max(0,Math.min(1,__soDA(o.chopMat,0))),ey=cx==='ngac-nhien'?.055:.034;
 for(const [ben,x] of [['trai',-.18],['phai',.18]]){
  oval('ma-'+ben,x,2.91,.062,.034,'#d89578',.105);
  oval('mat-'+ben,x+nhin*.025,3.07,.026,Math.max(.007,ey*(1-chop)),'#3e443e',.12);
  const dy=cx==='lo-lang'?.025:cx==='quyet-tam'?-.025:0;net('may-'+ben,[[x-.055,3.19-dy],[x+.055,3.20+dy]],'#655b4c',.009,.12);
 }
 net('mui',[[.01,3.06],[-.015,2.96],[.045,2.945]],'#b47b5c',.009,.125);
 if(cx==='ngac-nhien')oval('mieng',0,2.84,.05,.07,'#725044',.125);
 else net('mieng',[[-.09,2.85],[0,cx==='vui'?2.81:cx==='buon'||cx==='lo-lang'?2.89:2.845],[.09,2.85]],'#725044',.011,.125);
 const khop=khopCatGiay(o);__tuongTacCG.nguoi.push({id:o.id,co:k.co,tayTrai:khop.tayTrai,tayPhai:khop.tayPhai});
 return c.vat;
}
function catGiayVatRieng(o){
 const b=__butCG(o,'rieng'),ds=o.chiTiet;
 if(!Array.isArray(o.duongVien)||o.duongVien.length<3||!Array.isArray(ds)||ds.length<2||ds.length>24)throw Error('Vật giấy mới cần đường viền và2..24chi tiết nhận diện, không chỉ một khối');
 b.daGiac('than',o.duongVien,o.mau||'#6d9d83',0,'tieu-diem');
 ds.forEach((d,i)=>{if(!Array.isArray(d.duongVien)||d.duongVien.length<3)throw Error('Chi tiết giấy cần đường viềnXY');b.daGiac('chi-tiet-'+i,d.duongVien,d.mau,.02+i*.002)});
 return b.vat;
}
function mocDaoCuCatGiay(o){
 const x=__soDA(o.x,0),c=__soDA(o.co,1),y=o.kieu==='chau-cay'&&o.neo!=='tam'?__soDA(o.matDat,0)+.76*c:__soDA(o.y,0),z=__soDA(o.z,.4),a=__soDA(o.goc,0),p=o.kieu==='binh-tuoi'?[-.4,.14]:o.kieu==='vali'?[0,.42]:o.kieu==='coc'?[.32,.06]:[0,0];
 return {tam:[x,y,z],cam:[x+c*(p[0]*Math.cos(a)-p[1]*Math.sin(a)),y+c*(p[0]*Math.sin(a)+p[1]*Math.cos(a)),z+.03]};
}
function catGiayDaoCu(o){
 const k=o.kieu,chan={ban:.9,ghe:.9,'den-ban':.71,'chau-cay':.76}[k]||0,neo=o.neo||'chan';
 if(!['chan','tam'].includes(neo))throw Error('Neo đạo cụ nhận chan hoặc tam');
 const co=__soDA(o.co,1),a=__soDA(o.goc,0),dy=neo==='chan'?chan*co:0;
 const yDat=k==='chau-cay'&&neo==='chan'?__soDA(o.matDat,0):__soDA(o.y,0);
 const b=__butCG(Object.assign({},o,{x:__soDA(o.x,0)-Math.sin(a)*dy,y:yDat+Math.cos(a)*dy}),'dc'),m=o.mau||'#cb5f50',kem='#f4e8ca',muc='#263d53',p=Math.max(0,Math.min(1,__soDA(o.p,1)));
 if(k==='sach'){b.hop('bia',0,0,.7,.9,m);b.hop('giay',.025,0,.59,.79,'#f7efd8',.02);b.hop('gay',-.3,0,.08,.9,m,.03);for(let j=0;j<4;j++)b.hop('dong-'+j,.025,.24-j*.15,.39,.012,'#b4a588',.04)}
 else if(k==='dien-thoai'){b.daGiac('than',[[-.16,-.35],[.16,-.35],[.19,-.30],[.19,.30],[.16,.35],[-.16,.35],[-.19,.30],[-.19,-.30]],muc);b.hop('man',0,0,.30,.51,'#9bc1c8',.02);b.hop('loa',0,.29,.09,.018,'#dddac6',.03);b.tron('nut',0,-.29,.024,.024,kem,.03)}
 else if(k==='coc'){b.tron('quai-ngoai',.27,.02,.18,.20,m);b.tron('lo-quai',.29,.02,.10,.12,kem,.01);b.daGiac('than',[[-.22,.27],[.22,.27],[.17,-.28],[-.17,-.28]],m,.02);b.tron('mieng',0,.26,.22,.05,'#725044',.03);b.net('vien',[[-.21,.28],[.21,.28]],kem,.013,.04)}
 else if(k==='vali'){b.hop('quai',0,.38,.4,.20,'#725d46');b.hop('lo-quai',0,.39,.26,.10,kem,.01);b.hop('than',0,-.08,.95,.65,m,.02);for(const x of [-.3,.3]){b.hop('day-'+x,x,-.08,.075,.62,'#dbbd83',.03);b.hop('khoa-'+x,x,.04,.11,.09,'#e8d9ae',.04)}}
 else if(k==='ban'){for(const x of [-1.4,1.4])b.daGiac('chan-'+x,[[x-.1,-.9],[x+.1,-.9],[x+.08,.65],[x-.08,.65]],'#886448');b.hop('yem',0,.49,3.1,.28,'#99764f',.01);b.hop('mat',0,.76,3.5,.22,'#c59d68',.02);b.net('vien',[[-1.65,.8],[1.65,.8]],'#e0c18d',.012,.03)}
 else if(k==='ghe'){for(const x of [-.36,.36])b.hop('chan-'+x,x,-.45,.12,.9,'#8a6c50');b.hop('tua',0,.58,.9,.65,m);b.hop('ngoi',0,0,1,.16,'#b78e5c',.02);b.hop('tua-trong',0,.6,.65,.36,'#d4b27c',.03)}
 else if(k==='binh-tuoi'){b.tron('quai',-.37,.08,.24,.27,m);b.tron('lo-quai',-.41,.1,.14,.17,kem,.01);b.daGiac('than',[[-.3,-.3],[.31,-.3],[.34,.3],[-.32,.3]],m,.02);b.daGiac('voi',[[.28,-.13],[.73,.18],[.78,.4],[.64,.36],[.30,.06]],m,.03);b.hop('mieng-voi',.72,.37,.25,.08,'#c4d6c6',.04);b.tron('mieng',0,.3,.24,.055,'#725044',.04)}
 else if(k==='chau-cay'||k==='cay'){
  const s=.22+.78*p;b.daGiac('than',[[.025,-.20],[.085,-.20],[.06,1.2],[-.02,1.2]],'#987750',.01);b.vat[b.vat.length-1].tiLe[1]*=s;
  // Mọc quanh gốc ởy=-.2, không quanh tâm0 khiến thân rời miệng chậu.
  const goc=b.diem(0,-.2*(1-s));b.vat[b.vat.length-1].viTri=goc.map((n,i)=>i===2?n+.01:n);
  for(let j=0;j<5;j++){const coLa=.45+.55*s;b.tron('la-'+j,(j%2?1:-1)*(.13+j*.015)*coLa,-.2+(.35+j*.24)*s,.23*coLa,.095*coLa,'#6d9d67',.02);b.vat[b.vat.length-1].goc[2]+=(j%2?1:-1)*.35}
  if(k==='chau-cay'){b.daGiac('chau',[[-.43,-.2],[.43,-.2],[.31,-.76],[-.31,-.76]],m,.03);b.hop('vien',0,-.20,.94,.14,'#dca976',.04);b.net('van',[[-.21,-.39],[.19,-.39]],'#e8c49d',.015,.05)}
  else {b.daGiac('tan',[[-.8,.8],[-.95,1.25],[-.57,1.55],[-.35,1.96],[.25,2.05],[.65,1.73],[.96,1.26],[.65,.78],[.1,.65]],m,.025);b.vat[b.vat.length-1].tiLe[1]*=s}
 }
 else if(k==='binh-thi-nghiem'){b.daGiac('than',[[-.16,.58],[.16,.58],[.16,.12],[.40,-.42],[.36,-.58],[-.36,-.58],[-.4,-.42],[-.16,.12]],'#d2e2d3');b.daGiac('nuoc',[[-.23,-.15],[.23,-.15],[.34,-.43],[.30,-.51],[-.30,-.51],[-.34,-.43]],m,.02);b.hop('co',0,.57,.4,.10,'#e7ecd9',.03);for(let j=0;j<3;j++)b.tron('bot-'+j,-.15+j*.13,-.30-(j%2)*.12,.035,.04,'#b8d5a3',.04);b.net('sang',[[-.27,-.38],[-.13,.02]],'#f7f5df',.014,.04)}
 else if(k==='kinh-hien-vi'){b.daGiac('chan',[[-.5,-.8],[.5,-.8],[.43,-.64],[-.38,-.64]],'#334f62');b.daGiac('than',[[.13,-.66],[-.01,-.35],[.24,-.13],[.23,.18],[.09,.48],[.25,.6],[.48,.22],[.44,-.2],[.27,-.48],[.30,-.68]],'#496e80',.02);b.daGiac('ong',[[-.2,.72],[.02,.8],[.26,.2],[.02,.12]],'#698995',.03);b.hop('mat',-.11,.77,.31,.13,muc,.04);b.hop('ban',.02,-.15,.66,.10,'#e7e5d4',.04);b.tron('num',.34,-.27,.12,.12,'#a4b8b2',.05)}
 else if(k==='dia-nuoi-cay'){b.tron('vien',0,0,.85,.55,'#cadfd8');b.tron('long',0,0,.74,.45,'#e9d9a8',.02);for(let j=0;j<9;j++){const a=j*2.4;b.tron('khuan-'+j,Math.cos(a)*.55,Math.sin(a)*.33,.025,.045,'#789477',.03)}for(let j=0;j<5;j++){const a=j*1.25;b.tron('nam-'+j,-.15+Math.cos(a)*.12*p,.04+Math.sin(a)*.1*p,.04+.06*p,.04+.06*p,m,.04)}b.net('sang',[[-.7,-.12],[-.48,-.34],[.33,-.38],[.66,-.20]],'#f7f1d9',.015,.05)}
 else if(k==='lo-thuoc'){b.daGiac('than',[[-.19,.48],[.19,.48],[.19,.3],[.36,.16],[.35,-.61],[.26,-.7],[-.26,-.7],[-.35,-.61],[-.36,.16],[-.19,.3]],'#cedfd5');b.hop('nap',0,.55,.47,.24,'#c59d68',.02);b.hop('nhan',0,-.23,.58,.36,kem,.03);b.hop('dau-doc',0,-.23,.075,.23,m,.04);b.hop('dau-ngang',0,-.23,.23,.075,m,.04);b.hop('sang',-.23,.02,.045,.2,'#eef2df',.04)}
 else if(k==='dong-ho'){b.tron('vien',0,0,.67,.67,m);b.tron('mat',0,0,.57,.57,kem,.02);for(let j=0;j<12;j++){const a=j*Math.PI/6;b.tron('moc-'+j,Math.sin(a)*.49,Math.cos(a)*.49,.017,.017,muc,.03)}const a=p*Math.PI*2;b.net('kim-gio',[[0,0],[.2,-.12]],muc,.018,.04);b.net('kim-phut',[[0,0],[Math.sin(a)*.4,Math.cos(a)*.4]],muc,.013,.04);b.tron('tam',0,0,.04,.04,muc,.05)}
 else if(k==='den-ban'){b.hop('chan',0,-.65,.9,.12,muc);b.net('can',[[0,-.6],[.12,-.08],[-.16,.42]],muc,.045,.02);b.daGiac('chao',[[-.16,.66],[.18,.59],[.38,.25],[-.43,.42]],m,.03);b.tron('bong',-.05,.34,.15,.06,'#f7d58d',.04)}
 else throw Error('Đạo cụ giấy chưa có: '+k+'. Dùng hình học chung cho vật mới, không đổi kịch bản.');
 const day={ban:-.9,ghe:-.9,'den-ban':-.71,'chau-cay':-.76,'kinh-hien-vi':-.8}[k];
 __tuongTacCG.daoCu.push({id:o.id,kieu:k,co:b.co,cam:mocDaoCuCatGiay(o).cam,...(day!==undefined?{chan:b.diem(0,day)}:{}),...(k==='ban'?{matBan:{tam:b.diem(0,.87),rong:3.5*b.co}}:{}),...(o.treo===true?{treo:true}:{})});
 return b.vat;
}
function catGiayCamDaoCu(o){
 if(!o||!o.nguoi||Array.isArray(o.nguoi)||typeof o.nguoi.id!=='string'||!o.daoCu||Array.isArray(o.daoCu)||typeof o.daoCu.kieu!=='string')throw Error('catGiayCamDaoCu cần HAI OBJECT CẤU HÌNH LỒNG, không truyền mảng hình hoặc cấu hình phẳng. Ví dụ đầy đủ: vat.push(...catGiayCamDaoCu({nguoi:{id:"lan",x:0,y:0,co:1},daoCu:{id:"sach",kieu:"sach",x:.8,y:2.2,co:1},tay:"phai"})); Không gọi catGiayNhanVat/catGiayDaoCu trước rồi truyền kết quả vào helper.');
 const nguoi=Object.assign({},o.nguoi),dao=o.daoCu,ben=o.tay||'phai';if(!['phai','trai'].includes(ben))throw Error('Tay cầm giấy nhận phai hoặc trai');
 const cam=mocDaoCuCatGiay(dao).cam;nguoi[ben==='phai'?'tayPhaiDen':'tayTraiDen']=cam.slice(0,2);
 return [...catGiayNhanVat(nguoi),...catGiayDaoCu(dao)];
}
function catGiayTuoiCay(o){
 if(!o||!o.nguoi||Array.isArray(o.nguoi)||typeof o.nguoi.id!=='string'||!o.binh||Array.isArray(o.binh)||!o.cay||Array.isArray(o.cay))throw Error('catGiayTuoiCay cần OBJECT cấu hình lồng, không nhận mảng hình. Dùng vat.push(...catGiayTuoiCay({nguoi:{id:"lan",y:0,co:1},binh:{id:"binh",co:.8},cay:{id:"chau",x:1.2,matDat:0,co:.8,p:.2},t})); Không vẽ lại các phần đã trả.');
 // Động tác có dàn khớp riêng như nhặt/trao: giữ chân, đặt người cạnh chậu,
 // tính vị trí bình từ điểm tay trong tầm; không kéo dài tay hoặc kẹp IK.
 const cay=Object.assign({},o.cay,{kieu:'chau-cay',neo:'chan'}),binh=Object.assign({},o.binh,{kieu:'binh-tuoi',goc:-.4}),nguoi=Object.assign({},o.nguoi),cn=__soDA(nguoi.co,1),cb=__soDA(binh.co,1);
 const dichY=__soDA(cay.matDat,0)+.61*__soDA(cay.co,1),vaiY=__soDA(nguoi.y,0)+2.28*cn,tayY=Math.max(vaiY-.35*cn,dichY+.62*cb),dy=tayY-vaiY,tam=1.08*cn*.98;
 if(Math.abs(dy)>=tam)throw Error('Chậu quá cao để người đứng sàn tưới. Hạ mặt đỡ/chọn cỡ người hoặc dàn chậu thấp hơn; không kéo dài tay.');
 const dx=Math.min(.56*cn,Math.sqrt(tam*tam-dy*dy)*.8);
 nguoi.x=__soDA(cay.x,0)-(.39*cn+dx+1.121*cb);nguoi.nghieng=0;delete nguoi.tayTraiDen;delete nguoi.tayPhaiDen;
 const tay=[nguoi.x+.39*cn+dx,tayY,__soDA(nguoi.z,.2)+.1],lech=mocDaoCuCatGiay(Object.assign({},binh,{x:0,y:0})).cam;
 binh.x=tay[0]-lech[0];binh.y=tay[1]-lech[1];
 const vat=[...catGiayCamDaoCu({nguoi,daoCu:binh,tay:'phai'}),...catGiayDaoCu(cay)];
 const b=__butCG(binh,'nuoc'),tu=b.diem(.72,.37),den=[__soDA(cay.x,0),dichY],t=__soDA(o.t,0);
 for(let j=0;j<6;j++){const p=(t*.85+j/6)%1;vat.push({id:'cg-nuoc-'+binh.id+'-'+j,hinh:'sphere',thamSo:[1],viTri:[tu[0]+(den[0]-tu[0])*p,tu[1]+(den[1]-tu[1])*p,.6],tiLe:[.022,.048,.02],vatLieu:{mau:'#73b4c4',nham:1,kimLoai:0,van:'tron'},vaiTro:'chinh'})}
 return vat;
}
function catGiayBoiCanh(o){
 const b=__butCG(Object.assign({z:-1},o),'bc'),k=o.kieu,m=o.mau||'#b9dce3',p=Math.max(0,Math.min(1,__soDA(o.p,0)));
 b.hop('nen',0,3,12,12,k==='phong'?'#eee1c4':m,-.2);b.hop('dat',0,-1,12,2.1,k==='vuon'?'#c8b98a':'#b7a481',.01);
 if(k==='pho'){
  const ms=['#ddba6b','#6d9d83','#d78f4c','#537e99','#c66d58','#c3a775'];
  for(let j=0;j<6;j++){const x=-4.1+j*1.65,y=j%2?.6:.25;b.daGiac('nha-'+j,[[x-.75,y],[x+.75,y],[x+.75,y+2.1],[x,y+2.8],[x-.75,y+2.1]],ms[j],.02);for(let t=0;t<2;t++)for(let q=0;q<2;q++)b.hop('cua-'+j+'-'+t+'-'+q,x-.35+q*.7,y+.8+t*.7,.22,.32,'#f4e8ca',.03);b.hop('cong-'+j,x,y+.27,.30,.55,'#8d6b59',.04)}
 }else if(k==='phong'){
  b.hop('khung-cua',-2.4,3.5,2.2,2.7,'#a27f5c',.02);b.hop('troi',-2.4,3.5,1.94,2.45,'#b9dce3',.03);b.hop('song-doc',-2.4,3.5,.08,2.5,'#e7d2aa',.04);b.hop('song-ngang',-2.4,3.5,2,.08,'#e7d2aa',.04);b.daGiac('rem',[[-3.6,5],[-3.1,5],[-3.2,3.1],[-3.65,2.9]],'#cf8e70',.05);
  b.hop('ke',2.4,2.7,1.6,.13,'#9d7954',.02);for(let j=0;j<5;j++)b.hop('sach-'+j,1.9+j*.23,3.1,.18,.65+(j%2)*.15,['#6d9d83','#cb7658','#e5af55'][j%3],.03);
 }else if(k==='vuon'){
  b.daGiac('doi',[[-8,-.2],[-6,1.1],[-3,.3],[0,1.0],[3,.3],[6,1.3],[8,-.2]],'#93ad7b',.02);for(let j=0;j<6;j++)b.tron('bui-'+j,-4+j*1.6,.15,.8,.5,j%2?'#729a70':'#86a77a',.03);
 }else throw Error('Bối cảnh giấy chưa có, tự thiết kế nơi khác bằng hình họcXY.');
 if(k!=='phong'){b.tron('mat-troi',2.7,5.4,.43,.43,'#e5af55',.01);for(let j=0;j<2;j++){const x=-2.2+j*3.5+p*.25;b.tron('may-'+j,x,4.8+j*.4,.75,.2,'#f5efdc',.02);b.tron('may-u-'+j,x-.17,4.93+j*.4,.32,.23,'#f5efdc',.025)}}
 return b.vat;
}
`;
