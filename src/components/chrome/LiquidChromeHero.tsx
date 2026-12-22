import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, MeshTransmissionMaterial, Sparkles, useTexture } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Noise, Vignette } from '@react-three/postprocessing';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';

const PANELS = [
  ['snhop', '/projects/snhop/desktop.webp'],
  ['opd', '/projects/opd/desktop.webp'],
  ['mahi', '/projects/mahi/hero-desktop.webp'],
  ['ekadanta', '/projects/ekadanta/desktop.webp'],
];

const NOISE = `
uniform float uTime; uniform vec3 uPointer;
vec4 perm(vec4 x){return mod(((x*34.0)+1.0)*x,289.0);}
float noise(vec3 p){vec3 a=floor(p),d=p-a;d=d*d*(3.0-2.0*d);vec4 b=a.xxyy+vec4(0,1,0,1);
vec4 k1=perm(b.xyxy),k2=perm(k1.xyxy+b.zzww),c=k2+a.zzzz,k3=perm(c),k4=perm(c+1.0);
vec4 o=fract(k4/41.0)*d.z+fract(k3/41.0)*(1.0-d.z);vec2 q=o.yw*d.x+o.xz*(1.0-d.x);return q.y*d.y+q.x*(1.0-d.y);}
vec3 displace(vec3 p){vec3 n=normalize(p);
float d=(noise(n*1.8+uTime*0.35)-0.5)*0.6+(noise(n*3.6-uTime*0.25)-0.5)*0.12;
d+=pow(max(dot(n,uPointer),0.0),6.0)*0.25;return p+n*d;}`;

type Input = { x: number; y: number };

function Core({ lite, still, input }: { lite: boolean; still: boolean; input: { current: Input } }) {
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPointer: { value: new THREE.Vector3(0, 0, 1) } }), []);
  const material = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      color: '#D9DEE8', metalness: 1, roughness: 0.08, clearcoat: 1,
      iridescence: 1, iridescenceIOR: 1.3, envMapIntensity: 1.4,
    });
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, uniforms);
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\n' + NOISE)
        .replace('#include <beginnormal_vertex>', `
          vec3 nn=normalize(position);
          vec3 t=normalize(cross(nn,abs(nn.y)<0.99?vec3(0,1,0):vec3(1,0,0)));
          vec3 b=cross(nn,t); float r=length(position);
          vec3 p0=displace(position);
          vec3 p1=displace(normalize(position+t*0.01)*r);
          vec3 p2=displace(normalize(position+b*0.01)*r);
          vec3 objectNormal=normalize(cross(p1-p0,p2-p0));
          #ifdef USE_TANGENT
          vec3 objectTangent=vec3(tangent.xyz);
          #endif`)
        .replace('#include <begin_vertex>', 'vec3 transformed=p0;');
    };
    return m;
  }, [uniforms]);
  const ring = useRef<THREE.Mesh>(null);

  useFrame((_, dt) => {
    if (still) return;
    uniforms.uTime.value += dt;
    uniforms.uPointer.value.set(input.current.x * 1.5, input.current.y * 1.5, 1).normalize();
    if (ring.current) {
      ring.current.rotation.x += dt * 0.25;
      ring.current.rotation.y += dt * 0.35;
    }
  });

  return (
    <>
      <mesh material={material}>
        <icosahedronGeometry args={[1.35, lite ? 32 : 64]} />
      </mesh>
      {!lite && (
        <mesh ref={ring} rotation={[1.1, 0.3, 0]}>
          <torusGeometry args={[1.95, 0.1, 32, 128]} />
          <MeshTransmissionMaterial thickness={0.6} ior={1.5} roughness={0.04} chromaticAberration={0.25} samples={6} resolution={512} color="#8FD3FF" />
        </mesh>
      )}
    </>
  );
}

function Panels({ lite, still, offsetX, onOpen }: { lite: boolean; still: boolean; offsetX: number; onOpen: (slug: string) => void }) {
  const textures = useTexture(PANELS.map((p) => p[1]), (loaded) => {
    [loaded].flat().forEach((t) => (t.colorSpace = THREE.SRGBColorSpace));
  });
  const groups = useRef<(THREE.Group | null)[]>([]);
  const [hovered, setHovered] = useState(-1);
  const angle = useRef(0);

  useFrame(({ clock }, dt) => {
    if (!still && hovered < 0) angle.current += dt * 0.18;
    const intro = still ? 1 : Math.min(clock.elapsedTime / 2, 1);
    const fan = still ? 0 : Math.min(window.scrollY / (window.innerHeight * 0.6), 1);
    groups.current.forEach((g, i) => {
      if (!g) return;
      const a = angle.current + (i / PANELS.length) * Math.PI * 2;
      const R = lite ? 2 : 2.3;
      g.position.set(
        THREE.MathUtils.lerp(Math.sin(a) * R, (i - 1.5) * 1.65 - offsetX, fan),
        THREE.MathUtils.lerp(Math.sin(a * 2) * 0.35 + (i % 2 ? 0.55 : -0.55), -1.1, fan),
        THREE.MathUtils.lerp(Math.cos(a) * 1.5, 1, fan),
      );
      g.rotation.y = THREE.MathUtils.lerp(Math.sin(a) * 0.55, 0, fan);
      g.scale.setScalar(intro * (hovered === i ? 1.22 : 1));
    });
  });

  return (
    <>
      {PANELS.map(([slug], i) => (
        <group key={slug} ref={(el) => { groups.current[i] = el; }}>
          <mesh
            position={[0, 0, -3]}
            onPointerOver={() => { setHovered(i); document.body.style.cursor = 'pointer'; }}
            onPointerOut={() => { setHovered(-1); document.body.style.cursor = ''; }}
            onClick={() => { document.body.style.cursor = ''; onOpen(slug); }}
          >
            <cylinderGeometry args={[3, 3, 0.95, 32, 1, true, -0.253, 0.506]} />
            <meshBasicMaterial map={textures[i]} toneMapped={false} transparent opacity={0.94} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function Scene({ lite, onOpen }: { lite: boolean; onOpen: (slug: string) => void }) {
  const still = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const input = useRef<Input>({ x: 0, y: 0 });
  const root = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const offsetX = lite ? 0 : viewport.width * 0.22;
  const scale = lite ? 0.5 : Math.min(1, viewport.width / 8);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      input.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: 1 - (e.clientY / window.innerHeight) * 2 };
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useFrame(({ clock, camera }) => {
    const p = still ? 1 : Math.min(clock.elapsedTime / 2, 1);
    camera.position.z = 10 - 4 * (1 - Math.pow(1 - p, 3));
    if (root.current && !still) {
      root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, input.current.x * 0.22, 0.05);
      root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, -input.current.y * 0.14, 0.05);
    }
  });

  return (
    <group position={[offsetX, lite ? 1.15 : 0, 0]} scale={scale}>
      <group ref={root}>
        <Core lite={lite} still={still} input={input} />
        <Suspense fallback={null}>
          <Panels lite={lite} still={still} offsetX={offsetX} onOpen={onOpen} />
        </Suspense>
      </group>
      <Sparkles count={lite ? 40 : 140} scale={[10, 6, 5]} size={2.4} speed={still ? 0 : 0.4} color="#8FD3FF" />
    </group>
  );
}

export function LiquidChromeHero() {
  const navigate = useNavigate();
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const lite = useMemo(() => window.matchMedia('(max-width: 767px)').matches, []);

  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas dpr={[1, 1.5]} frameloop={inView ? 'always' : 'never'} camera={{ position: [0, 0, 6], fov: 40 }}>
        <color attach="background" args={['#05070D']} />
        <Environment resolution={512}>
          <Lightformer form="rect" intensity={4} color="#FFFFFF" position={[0, 5, 1]} scale={[8, 2, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={5} color="#FFB224" position={[-5, 0, 2]} scale={[2, 6, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={5} color="#8FD3FF" position={[5, 0, 2]} scale={[2, 6, 1]} target={[0, 0, 0]} />
          <Lightformer form="ring" intensity={3} color="#4B3FD6" position={[0, 0, -5]} scale={6} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.2} color="#D9DEE8" position={[0, -4, 3]} scale={[8, 1, 1]} target={[0, 0, 0]} />
        </Environment>
        <Scene lite={lite} onOpen={(slug) => navigate(`/work/${slug}`)} />
        {lite ? null : (
          <EffectComposer multisampling={4}>
            <Bloom intensity={0.8} luminanceThreshold={0.9} mipmapBlur />
            <ChromaticAberration offset={new THREE.Vector2(0.001, 0.001)} />
            <Noise opacity={0.05} />
            <Vignette offset={0.25} darkness={0.7} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
