function laMauChiTietToi(mau?: any) {
  const hsl = new Color(mau).getHSL({
    h: 0,
    s: 0,
    l: 0
  }, SRGBColorSpace);
  return hsl.l < 0.22 && hsl.s < 0.35;
}
const VatPhongCachDotHai_nhieu = `float bam(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,53.318)))*43758.5453);}
float loang(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(bam(i),bam(i+vec3(1,0,0)),f.x),mix(bam(i+vec3(0,1,0)),bam(i+vec3(1,1,0)),f.x),f.y),mix(mix(bam(i+vec3(0,0,1)),bam(i+vec3(1,0,1)),f.x),mix(bam(i+vec3(0,1,1)),bam(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const dau = `uniform vec3 mau;uniform float doMo;varying vec3 phapTuyen;varying vec3 cucBo;varying vec3 viTriNhin;varying vec3 trucX;varying vec3 trucY;varying vec3 trucZ;${VatPhongCachDotHai_nhieu}
void main(){vec3 n=normalize(phapTuyen),v=normalize(viTriNhin);float anh=.24+.76*max(0.,dot(n,normalize(vec3(-.4,.8,1.))));vec3 sac=mau;`;
const cuoi = `gl_FragColor=vec4(sac,doMo);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
const manh = {
  "khac-cheo": `vec2 p=gl_FragCoord.xy;float a=abs(fract((p.x+p.y)/7.)-.5),b=abs(fract((p.x-p.y)/7.)-.5),c=abs(fract(p.x/6.)-.5);float dam=1.-anh;float net=(1.-smoothstep(.07,.15,a))*smoothstep(.10,.28,dam);net=max(net,(1.-smoothstep(.06,.14,b))*smoothstep(.36,.58,dam));net=max(net,(1.-smoothstep(.06,.13,c))*smoothstep(.62,.82,dam));float toi=pow(1.-abs(n.z),3.);vec3 giay=vec3(.90,.85,.75),muc=vec3(.055,.085,.10);sac=mix(giay,muc,clamp(net*.95+toi*.20,0.,1.));`,
  "thach": `float rim=pow(1.-abs(dot(n,-v)),2.);float chieu=pow(max(0.,dot(reflect(v,n),normalize(vec3(-.3,.7,1.)))),38.);float bong=pow(max(0.,dot(n,normalize(vec3(-.35,.6,1.)))),12.);sac=mau*(.55+anh*.5)+vec3(.93,.80,.87)*rim*.34+vec3(1.)*(chieu*1.1+bong*.20);`,
  "giay-bac": `float f=loang(cucBo*5.5);vec3 grad=vec3(loang(cucBo*5.5+vec3(.12,0,0))-f,loang(cucBo*5.5+vec3(0,.12,0))-f,loang(cucBo*5.5+vec3(0,0,.12))-f);n=normalize(n+(trucX*grad.x+trucY*grad.y+trucZ*grad.z)*10.);vec3 r=reflect(v,n);float moi=.05+.70*smoothstep(-.35,.65,r.y);float den=pow(max(0.,dot(r,normalize(vec3(-.7,.6,.5)))),12.);float ne=pow(max(0.,dot(r,normalize(vec3(.8,.1,.4)))),18.);sac=vec3(.74,.83,.92)*moi+vec3(1.,.95,.86)*den*1.4+ne*.85;sac*=.91+.09*f;`,
  "dai-sang": `vec3 r=reflect(v,n);float van=smoothstep(-.10,.10,sin(r.y*22.+r.x*4.));sac=mix(vec3(.035,.045,.052),vec3(.93,.91,.85),van)*(.72+anh*.28);`
};
function hatMay(geo?: any) {
  const goc = hatTrenBeMat(geo),
    p = goc.getAttribute("position"),
    a = goc.getAttribute("doSang"),
    pos: any[] = [],
    sang: any[] = [];
  for (let i = 0; i < p.count; i += 6) {
    pos.push(p.getX(i), p.getY(i), p.getZ(i));
    sang.push(a.getX(i));
  }
  goc.dispose();
  const ra = new BufferGeometry();
  ra.setAttribute("position", new Float32BufferAttribute(pos, 3));
  ra.setAttribute("doSang", new Float32BufferAttribute(sang, 1));
  return ra;
}
const dinhMay = `attribute float doSang;varying float sangHat;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(235./(-p.z),5.,35.);sangHat=doSang;}`;
const manhMay = `uniform vec3 mau;uniform float doMo;varying float sangHat;void main(){vec2 q=gl_PointCoord-.5;float d=length(q);float mep=.90+.10*sin(q.x*19.+sin(q.y*17.));float alpha=(1.-smoothstep(.10,.5,d*mep))*.17*doMo;if(alpha<.003)discard;float sang=clamp((sangHat-.5)*2.,0.,1.);vec3 sac=mix(vec3(.20,.33,.49),mix(mau,vec3(1.),.58),.35+.65*sang);gl_FragColor=vec4(sac,alpha);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
function VatPhongCachDotHai({
  geo,
  v,
  mau,
  kieu,
  frame
}: any) {
  const toi = laMauChiTietToi(mau);
  const mauLoi = (0, react.useMemo)(() => new Color(mau).lerp(new Color("#b2c8dc"), 0.65), [mau]);
  const cumMay = (0, react.useMemo)(() => kieu === "may" && !toi ? hatMay(geo) : null, [geo, kieu, toi]);
  const vien = (0, react.useMemo)(() => kieu === "khac-cheo" ? new EdgesGeometry(geo, 35) : null, [geo, kieu]);
  const shader = (0, react.useMemo)(() => {
    if (!cumMay && !manh[kieu]) return null;
    if (toi && kieu !== "thach" && kieu !== "khac-cheo") return null;
    const dinh = `uniform float thoiGian;varying vec3 phapTuyen;varying vec3 cucBo;varying vec3 viTriNhin;varying vec3 trucX;varying vec3 trucY;varying vec3 trucZ;
  void main(){vec4 p=modelMatrix*vec4(position,1.);cucBo=position;${kieu === "thach" ? "p.x+=.055*sin(thoiGian*2.2+p.y*2.0);p.z+=.035*sin(thoiGian*1.7+p.y*1.5);" : ""}vec4 nhin=viewMatrix*p;viTriNhin=nhin.xyz;phapTuyen=normalize(normalMatrix*normal);trucX=normalMatrix*vec3(1,0,0);trucY=normalMatrix*vec3(0,1,0);trucZ=normalMatrix*vec3(0,0,1);gl_Position=projectionMatrix*nhin;}`;
    return new ShaderMaterial({
      vertexShader: cumMay ? dinhMay : dinh,
      fragmentShader: cumMay ? manhMay : dau + (toi ? kieu === "khac-cheo" ? "sac=vec3(.025,.040,.045);" : "sac=mau*(.65+anh*.3);" : manh[kieu]) + cuoi,
      uniforms: {
        mau: {
          value: new Color(mau)
        },
        doMo: {
          value: v.o
        },
        thoiGian: {
          value: 0
        }
      },
      side: DoubleSide,
      transparent: !!cumMay || v.o < 1,
      depthWrite: !cumMay
    });
  }, [cumMay, kieu, mau, toi, v.o < 1]);
  (0, react.useEffect)(() => () => {
    cumMay == null ? void 0 : cumMay.dispose();
    vien == null ? void 0 : vien.dispose();
    shader == null ? void 0 : shader.dispose();
  }, [cumMay, vien, shader]);
  if (shader) {
    shader.uniforms.doMo.value = v.o;
    shader.uniforms.thoiGian.value = frame / 30;
  }
  return /* @__PURE__ */React.createElement("group", {
    position: v.p,
    rotation: v.r,
    scale: v.s,
    visible: v.o > 1e-3
  }, cumMay && shader ? /* @__PURE__ */React.createElement(React.Fragment, null, /* @__PURE__ */React.createElement("mesh", {
    geometry: geo,
    scale: 0.97
  }, /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: mauLoi,
    roughness: 1,
    transparent: true,
    opacity: v.o * 0.45,
    depthWrite: false
  })), /* @__PURE__ */React.createElement("points", {
    geometry: cumMay
  }, /* @__PURE__ */React.createElement("primitive", {
    object: shader,
    attach: "material"
  }))) : /* @__PURE__ */React.createElement("mesh", {
    geometry: geo,
    castShadow: true,
    receiveShadow: true
  }, shader ? /* @__PURE__ */React.createElement("primitive", {
    object: shader,
    attach: "material"
  }) : /* @__PURE__ */React.createElement("meshStandardMaterial", {
    color: mau,
    roughness: toi ? 0.85 : 0.48,
    metalness: toi ? 0 : 0.12,
    transparent: v.o < 1,
    opacity: v.o,
    side: DoubleSide
  })), vien && /* @__PURE__ */React.createElement("lineSegments", {
    geometry: vien
  }, /* @__PURE__ */React.createElement("lineBasicMaterial", {
    color: "#293b44",
    transparent: true,
    opacity: v.o * 0.32
  })));
}
