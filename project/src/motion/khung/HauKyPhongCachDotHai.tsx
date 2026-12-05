import { useEffect, useMemo } from "react";
import { CanvasTexture, Color, DoubleSide, LinearFilter, Mesh, MeshBasicMaterial, NearestFilter, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderTarget } from "three";
import { useFrame, useThree } from "@react-three/fiber";
export const laHauKyDotHai = (kieu?: any) => ["ascii", "crt", "led", "thau-kinh"].includes(String(kieu));
const HauKyPhongCachDotHai_dinh = `varying vec2 toaDo;void main(){toaDo=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const HauKyPhongCachDotHai_manh = `uniform sampler2D anh;uniform sampler2D anhSoi;uniform sampler2D bangChu;
uniform vec2 kichThuoc;uniform vec3 nen;uniform float cheDo;uniform float khung;uniform float tienTrinh;
varying vec2 toaDo;
float sang(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
void main(){
 vec2 uv=toaDo;vec3 sac=texture2D(anh,uv).rgb;
 if(cheDo<.5){
  vec2 o=vec2(9.,15.);vec2 tam=(floor(uv*kichThuoc/o)+.5)*o/kichThuoc;
  vec3 goc=texture2D(anh,tam).rgb;float l=clamp(sang(goc)*1.7,0.,1.);
  float ma=floor(pow(l,.63)*9.);vec2 trong=fract(uv*kichThuoc/o);
  float net=texture2D(bangChu,vec2((ma+trong.x)/10.,trong.y)).a;
  sac=mix(nen,vec3(.44,.93,.62)*(.42+l*.75),net);
 }else if(cheDo<1.5){
  vec2 q=uv*2.-1.;q*=1.+.035*dot(q,q);vec2 p=q*.5+.5;
  if(p.x<0.||p.y<0.||p.x>1.||p.y>1.){sac=nen*.3;}else{
   vec2 dx=vec2(1.3/kichThuoc.x,0.);vec3 c=vec3(texture2D(anh,p+dx).r,texture2D(anh,p).g,texture2D(anh,p-dx).b);
   vec2 d=vec2(2.)/kichThuoc;vec3 quanh=(texture2D(anh,p+d).rgb+texture2D(anh,p-d).rgb+texture2D(anh,p+vec2(d.x,-d.y)).rgb+texture2D(anh,p+vec2(-d.x,d.y)).rgb)*.25;
   float l=pow(clamp(sang(c+quanh*.16)*1.45,0.,1.),.8);
   float quet=.85+.15*sin(p.y*kichThuoc.y*3.14159);
   float chay=1.+.10*exp(-pow((p.y-fract(khung/240.))*90.,2.));
   float vien=.60+.40*pow(max(0.,16.*p.x*p.y*(1.-p.x)*(1.-p.y)),.35);
   sac=mix(nen,vec3(.22,.89,.54)*l,.91)*quet*vien*chay;
  }
 }else if(cheDo<2.5){
  vec2 o=vec2(9.);vec2 tam=(floor(uv*kichThuoc/o)+.5)*o/kichThuoc;
  vec3 c=texture2D(anh,tam).rgb;vec2 q=fract(uv*kichThuoc/o)-.5;
  float r=length(q);float dotDen=1.-smoothstep(.30,.43,r);float quang=exp(-r*r*13.);
  sac=nen*.25+c*(dotDen*.96+quang*.22);
 }else{
  vec2 tam=vec2(.5+.16*sin(tienTrinh*6.283185),.43);
  float r=length((uv-tam)*vec2(kichThuoc.x/kichThuoc.y,1.));
  float cua=1.-smoothstep(.185,.191,r);vec3 trong=texture2D(anhSoi,uv).rgb;
  sac=mix(sac,trong,cua);float vien=1.-smoothstep(.0015,.004,abs(r-.188));
  sac=mix(sac,vec3(.25,.77,.91),vien*.9);
 }
 gl_FragColor=vec4(sac,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
function taoBangChu() {
  const c = document.createElement("canvas");
  c.width = 160;
  c.height = 22;
  const g = c.getContext("2d");
  g.clearRect(0, 0, c.width, c.height);
  g.fillStyle = "#ffffff";
  g.font = "bold 18px Consolas,monospace";
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const [i, chu] of [..." .:-=+*#%@"].entries()) g.fillText(chu, i * 16 + 8, 11);
  const t = new CanvasTexture(c);
  t.minFilter = t.magFilter = NearestFilter;
  t.generateMipmaps = false;
  return t;
}
export function HauKyPhongCachDotHai({
  kieu,
  frame,
  tong,
  nen
}: any) {
  const {
    gl,
    scene,
    camera,
    size
  }: any = useThree();
  const bo = useMemo(() => {
    const a = new WebGLRenderTarget(size.width, size.height, {
      minFilter: LinearFilter,
      magFilter: LinearFilter
    });
    const b = kieu === "thau-kinh" ? a.clone() : null,
      chu = taoBangChu();
    const vatLieu = new ShaderMaterial({
      vertexShader: HauKyPhongCachDotHai_dinh,
      fragmentShader: HauKyPhongCachDotHai_manh,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        anh: {
          value: a.texture
        },
        anhSoi: {
          value: (b == null ? void 0 : b.texture) ?? a.texture
        },
        bangChu: {
          value: chu
        },
        kichThuoc: {
          value: new Vector2(size.width, size.height)
        },
        nen: {
          value: new Color(nen)
        },
        cheDo: {
          value: ["ascii", "crt", "led", "thau-kinh"].indexOf(kieu)
        },
        khung: {
          value: 0
        },
        tienTrinh: {
          value: 0
        }
      }
    });
    const man = new Scene(),
      hinh = new PlaneGeometry(2, 2);
    man.add(new Mesh(hinh, vatLieu));
    const may = new OrthographicCamera(-1, 1, 1, -1, 0, 2);
    may.position.z = 1;
    const soi = new MeshBasicMaterial({
      color: "#54d7ed",
      wireframe: true,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      side: DoubleSide
    });
    return {
      a,
      b,
      chu,
      vatLieu,
      man,
      hinh,
      may,
      soi
    };
  }, [size.width, size.height, kieu, nen]);
  useEffect(() => () => {
    var _a;
    bo.a.dispose();
    (_a = bo.b) == null ? void 0 : _a.dispose();
    bo.chu.dispose();
    bo.vatLieu.dispose();
    bo.hinh.dispose();
    bo.soi.dispose();
  }, [bo]);
  useFrame(() => {
    const dichCu = gl.getRenderTarget(),
      vatCu = scene.overrideMaterial,
      nenCu = scene.background;
    try {
      gl.setRenderTarget(bo.a);
      gl.clear();
      gl.render(scene, camera);
      if (bo.b) {
        scene.overrideMaterial = bo.soi;
        scene.background = new Color("#071c26");
        gl.setRenderTarget(bo.b);
        gl.clear();
        gl.render(scene, camera);
      }
    } finally {
      scene.overrideMaterial = vatCu;
      scene.background = nenCu;
      gl.setRenderTarget(dichCu);
    }
    bo.vatLieu.uniforms.khung.value = frame;
    bo.vatLieu.uniforms.tienTrinh.value = frame / Math.max(1, tong - 1);
    gl.clear();
    gl.render(bo.man, bo.may);
  }, 1);
  return null;
}
