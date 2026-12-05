function hatTrenBeMat(geo?: any) {
  const p = geo.getAttribute("position"),
    ind = geo.index,
    so = Math.floor(((ind == null ? void 0 : ind.count) ?? p.count) / 3),
    dienTich: any[] = [],
    a = new Vector3(),
    b = new Vector3(),
    c = new Vector3(),
    ab = new Vector3(),
    ac = new Vector3();
  let tong = 0;
  const doc = (i?: any, v?: any) => v.fromBufferAttribute(p, ind ? ind.getX(i) : i);
  for (let i = 0; i < so; i++) {
    doc(i * 3, a);
    doc(i * 3 + 1, b);
    doc(i * 3 + 2, c);
    tong += ab.subVectors(b, a).cross(ac.subVectors(c, a)).length() * 0.5;
    dienTich.push(tong);
  }
  const n = Math.max(120, Math.min(5e3, Math.round(tong * 750))),
    viTri: any[] = [],
    sang: any[] = [];
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) / n * tong;
    let lo = 0,
      hi = so - 1;
    while (lo < hi) {
      const mid = lo + hi >> 1;
      if (dienTich[mid] < x) lo = mid + 1;else hi = mid;
    }
    doc(lo * 3, a);
    doc(lo * 3 + 1, b);
    doc(lo * 3 + 2, c);
    const u = Math.sqrt((i + 0.5) * 0.61803398875 % 1),
      v = (i + 0.5) * 0.754877666 % 1;
    ab.subVectors(b, a);
    ac.subVectors(c, a);
    const nt = ab.clone().cross(ac).normalize();
    viTri.push(a.x * (1 - u) + b.x * u * (1 - v) + c.x * u * v, a.y * (1 - u) + b.y * u * (1 - v) + c.y * u * v, a.z * (1 - u) + b.z * u * (1 - v) + c.z * u * v);
    sang.push(0.5 + 0.5 * Math.abs(nt.dot(new Vector3(-0.3, 0.7, 0.7).normalize())));
  }
  const ra = new BufferGeometry();
  ra.setAttribute("position", new Float32BufferAttribute(viTri, 3));
  ra.setAttribute("doSang", new Float32BufferAttribute(sang, 1));
  return ra;
}
const dinh = `varying vec3 viTriThat;varying vec3 phapTuyen;varying vec3 viTriCucBo;
void main(){vec4 p=modelMatrix*vec4(position,1.);viTriThat=p.xyz;viTriCucBo=position;phapTuyen=normalize(normalMatrix*normal);gl_Position=projectionMatrix*viewMatrix*p;}`;
const dinhHat = `attribute float doSang;varying float sangHat;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(60./(-p.z),1.6,6.5);sangHat=doSang;}`;
const nhieu = `float hat(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,53.318)))*43758.5453);}
float loang(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hat(i),hat(i+vec3(1,0,0)),f.x),mix(hat(i+vec3(0,1,0)),hat(i+vec3(1,1,0)),f.x),f.y),mix(mix(hat(i+vec3(0,0,1)),hat(i+vec3(1,0,1)),f.x),mix(hat(i+vec3(0,1,1)),hat(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const dongDau = `uniform vec3 mau;uniform float doMo;uniform float thoiGian;uniform vec3 tam;varying vec3 viTriThat;varying vec3 phapTuyen;varying vec3 viTriCucBo;${nhieu}
void main(){vec3 n=normalize(phapTuyen);float anh=.35+.65*max(0.,dot(n,normalize(vec3(-.5,.8,1.))));vec3 sac=mau;float alpha=doMo;`;
const ket = `gl_FragColor=vec4(sac,alpha);#include <tonemapping_fragment>
#include <colorspace_fragment>
}`.replace(";#include", ";\n#include");
const mauShader = {
  "hologram": `float rim=pow(1.-abs(n.z),1.6);float net=pow(.5+.5*sin(viTriThat.y*55.-thoiGian*1.7),9.);sac=mix(vec3(.05,.35,.40),vec3(.32,1.,.88),rim*.65+net*.35);alpha*=.14+rim*.35+net*.17;`,
  "mau-nuoc": `float v=loang(viTriCucBo*8.);float tho=loang(viTriCucBo*78.);float toi=pow(1.-abs(n.z),3.);vec3 giay=vec3(.94,.90,.81);sac=mix(giay,mau,clamp(.70+v*.25-toi*.06,0.,1.))*(.86+anh*.18);sac-=toi*.10;sac+=vec3((tho-.5)*.065);`,
  "in-luoi": `vec2 q=gl_FragCoord.xy/6.;float tram=length(fract(mat2(.866,-.5,.5,.866)*q)-.5);float dam=1.-anh*.74;float muc=1.-smoothstep(dam*.66,dam*.66+.055,tram);vec3 giay=vec3(.96,.90,.78);sac=mix(giay,mau*.62,muc*.9+.1);`,
  "diem-anh": `float x=mod(gl_FragCoord.x,4.),y=mod(gl_FragCoord.y,4.);float d=mod(x*2.+y*3.,4.)/4.-.5;sac=floor(clamp(mau*(.45+anh*.7)+d*.055,0.,1.)*6.+.5)/6.;`,
  "lat-cat": `bool cat=viTriThat.x>tam.x&&viTriThat.z>tam.z;if(cat)discard;float vien=min(abs(viTriThat.x-tam.x),abs(viTriThat.z-tam.z));sac=mau*(.45+anh*.65);if(vien<.035)sac=vec3(.90,.43,.19);if(!gl_FrontFacing){float net=step(.5,fract((viTriThat.x+viTriThat.y)*16.));sac=mix(vec3(.88,.54,.29),vec3(.96,.83,.60),net);}`,
  "dong-muc": `float tang=viTriThat.y*6.;float net=1.-smoothstep(.03,.09,abs(fract(tang)-.5));float bac=mod(floor(tang),5.)/5.;sac=mix(mau,vec3(.10,.25,.23),.32)*(.50+anh*.35+bac*.13);sac=mix(sac,vec3(.07,.19,.18),net*.88);`
};
function VatPhongCachDacBiet({
  geo,
  v,
  mau,
  kieu,
  frame,
  tam
}: any) {
  const doSangMau = new Color(mau).getHSL({
    h: 0,
    s: 0,
    l: 0
  }).l;
  const vien = (0, react.useMemo)(() => ["kinh", "phu-dieu"].includes(kieu) || kieu === "sa-ban" && doSangMau > 0.7 ? new EdgesGeometry(geo, 40) : null, [geo, kieu, doSangMau]);
  const hat = (0, react.useMemo)(() => kieu === "hat" ? hatTrenBeMat(geo) : null, [geo, kieu]);
  const shader = (0, react.useMemo)(() => kieu === "hat" || mauShader[kieu] ? new ShaderMaterial({
    vertexShader: kieu === "hat" ? dinhHat : dinh,
    fragmentShader: kieu === "hat" ? `uniform vec3 mau;uniform float doMo;varying float sangHat;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;vec3 sac=mau*(.60+sangHat*.45);float alpha=doMo*(1.-smoothstep(.34,.5,d));${ket}` : dongDau + mauShader[kieu] + ket,
    uniforms: {
      mau: {
        value: kieu === "hat" && new Color(mau).getHSL({
          h: 0,
          s: 0,
          l: 0
        }).l < 0.15 ? new Color(mau).lerp(new Color("#b6cbd3"), 0.55) : new Color(mau)
      },
      doMo: {
        value: 1
      },
      thoiGian: {
        value: 0
      },
      tam: {
        value: new Vector3()
      }
    },
    side: DoubleSide,
    transparent: kieu === "hologram" || kieu === "hat" || v.o < 1,
    depthWrite: kieu !== "hologram",
    blending: kieu === "hologram" ? AdditiveBlending : NormalBlending
  }) : null, [kieu, mau, v.o < 1]);
  (0, react.useEffect)(() => () => {
    vien == null ? void 0 : vien.dispose();
    hat == null ? void 0 : hat.dispose();
    shader == null ? void 0 : shader.dispose();
  }, [vien, hat, shader]);
  if (shader) {
    shader.uniforms.doMo.value = v.o;
    shader.uniforms.thoiGian.value = frame / 30;
    shader.uniforms.tam.value.set(...tam);
  }
  const coMauToi = new Color(mau).getHSL({
    h: 0,
    s: 0,
    l: 0
  }).l < 0.06;
  return /* @__PURE__ */React.createElement("group", {
    position: v.p,
    rotation: v.r,
    scale: v.s,
    visible: v.o > 1e-3
  }, hat ? /* @__PURE__ */React.createElement("points", {
    geometry: hat
  }, /* @__PURE__ */React.createElement("primitive", {
    object: shader,
    attach: "material"
  })) : /* @__PURE__ */React.createElement("mesh", {
    geometry: geo,
    castShadow: true,
    receiveShadow: true
  }, shader ? /* @__PURE__ */React.createElement("primitive", {
    object: shader,
    attach: "material"
  }) : kieu === "kinh" && !coMauToi ? /* @__PURE__ */React.createElement("meshPhysicalMaterial", {
    color: mau,
    transmission: 0.76,
    thickness: 0.55,
    ior: 1.46,
    roughness: 0.12,
    metalness: 0,
    clearcoat: 1,
    iridescence: 0.45,
    iridescenceIOR: 1.35,
    transparent: v.o < 1,
    opacity: v.o,
    side: DoubleSide
  }) : /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: kieu === "phu-dieu" ? doSangMau < 0.4 ? "#92734b" : "#c2a97c" : mau,
    roughness: kieu === "phu-dieu" ? 0.67 : 0.83,
    metalness: kieu === "phu-dieu" ? 0.18 : 0,
    transparent: v.o < 1,
    opacity: v.o,
    side: DoubleSide
  })), vien && /* @__PURE__ */React.createElement("lineSegments", {
    geometry: vien
  }, /* @__PURE__ */React.createElement("lineBasicMaterial", {
    color: kieu === "kinh" ? "#425d83" : "#69523b",
    transparent: true,
    opacity: v.o * (kieu === "kinh" ? 0.16 : 0.22)
  })));
}
