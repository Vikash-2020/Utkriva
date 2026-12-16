"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { onReady } from "@/lib/motion";
import { MARK_BOUNDS, MARK_PATH } from "@/lib/brand";

/* The Utkriva mark is written in one continuous stroke of grains: from the tip
   of the left stem, down around the bowl and up the right stem into the riser.
   A warm "pen head" leads the stroke; grains settle to terracotta behind it.
   On scroll the mark lifts and warms to ember, the riser end first. */

const vertex = /* glsl */ `
  uniform float uProgress;
  uniform float uScatter;
  uniform float uTime;
  uniform float uSize;
  uniform vec2 uMouse;
  attribute vec3 aStart;
  attribute vec3 aDir;
  attribute float aT;
  attribute float aSeed;
  attribute float aSize;
  varying float vMix;
  varying float vScatter;
  varying float vGlow;
  varying float vVis;

  // Width of the pen head, as a share of the whole stroke.
  const float HEAD = 0.14;

  float easeOutCubic(float t) { return 1.0 - pow(1.0 - t, 3.0); }

  void main() {
    float p = clamp((uProgress * (1.0 + HEAD) - aT) / HEAD, 0.0, 1.0);
    float e = easeOutCubic(p);
    vec3 pos = mix(aStart, position, e);

    // Grains drift as they arrive, then only breathe.
    float w = mix(0.12, 0.016, e);
    pos.x += sin(uTime * 0.6 + aSeed * 40.0) * w;
    pos.y += cos(uTime * 0.5 + aSeed * 31.0) * w;

    // Pointer pushes grains aside.
    vec2 d = pos.xy - uMouse;
    pos.xy += normalize(d + 0.0001) * smoothstep(0.75, 0.0, length(d)) * 0.28 * e;

    // Scroll lifts the mark upwards and outwards; the end of the stroke (the riser) leads.
    pos += aDir * uScatter * 2.2;
    pos.y += uScatter * uScatter * 3.0 * (0.6 + aSeed) + uScatter * aT * 0.8;

    vGlow = sin(p * 3.14159);
    vVis = smoothstep(0.0, 0.35, p);
    vMix = e;
    vScatter = uScatter;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aSize * (1.0 + uScatter * 0.6 + vGlow * 0.6) / -mv.z;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uSanguine;
  uniform vec3 uTerracotta;
  uniform vec3 uEmber;
  varying float vMix;
  varying float vScatter;
  varying float vGlow;
  varying float vVis;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float a = smoothstep(0.5, 0.18, r);
    vec3 col = mix(uSanguine, uTerracotta, vMix);
    col = mix(col, uEmber, clamp(vGlow * 0.8 + vScatter * 1.4, 0.0, 1.0));
    gl_FragColor = vec4(col, a * vVis * mix(0.6, 0.95, vMix) * (1.0 - vScatter * 0.55));
    #include <colorspace_fragment>
  }
`;

/* The mark is MARK_BOUNDS in path units; it is centred and scaled to a height in world units.
   The canvas sits between the hero's top labels and its rule (see Hero.tsx), and the camera
   sees 4.14 units vertically: desktop fills about 88% of that, phones about 77%. */
const MARK_HEIGHT = { desktop: 3.65, phone: 3.2 } as const;
/* Fine grains: many small points rather than fewer large ones. */
const GRAINS = { desktop: 16000, phone: 7000 } as const;
const GRAIN_SIZE = 14;
const CX = (MARK_BOUNDS.x0 + MARK_BOUNDS.x1) / 2;
const CY = (MARK_BOUNDS.y0 + MARK_BOUNDS.y1) / 2;

/* The stroke's centre line, in path units (y grows downwards):
   left stem from its top (-742) down to where the bowl begins (-270),
   a half-circle bowl around (366, -270), then the right stem up to the riser tip (-1022). */
const BOWL = { x: 366, y: -270, r: 220 };
const LEFT_LEN = 742 + BOWL.y;
const ARC_LEN = Math.PI * BOWL.r;
const RIGHT_LEN = BOWL.y - MARK_BOUNDS.y0;
const STROKE_LEN = LEFT_LEN + ARC_LEN + RIGHT_LEN;

/** How far along the stroke (0 to 1) a point of the mark is written. */
function strokeT(x: number, y: number) {
  let s: number;
  if (y > BOWL.y) {
    const a = Math.atan2(y - BOWL.y, x - BOWL.x); // pi at the left, 0 at the right
    s = LEFT_LEN + ARC_LEN * ((Math.PI - a) / Math.PI);
  } else if (x < BOWL.x) {
    s = Math.max(0, y + 742);
  } else {
    s = LEFT_LEN + ARC_LEN + (BOWL.y - y);
  }
  return Math.min(1, Math.max(0, s / STROKE_LEN));
}

/** Rasterises a path in mark units and returns the filled pixels, also in mark units. */
function rasterise(d: string, into: number[]) {
  const R = 0.45; // pixels per path unit
  const x0 = MARK_BOUNDS.x0 - 20;
  const y0 = MARK_BOUNDS.y0 - 20;
  const W = Math.ceil((MARK_BOUNDS.x1 - MARK_BOUNDS.x0 + 40) * R);
  const H = Math.ceil((MARK_BOUNDS.y1 - MARK_BOUNDS.y0 + 40) * R);
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext("2d")!;
  ctx.setTransform(R, 0, 0, R, -x0 * R, -y0 * R);
  ctx.fill(new Path2D(d));
  const data = ctx.getImageData(0, 0, W, H).data;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (data[(y * W + x) * 4 + 3] > 128) into.push(x / R + x0, y / R + y0);
  return 1 / R;
}

/** Builds the particle geometry and material once; kept outside React render. */
function buildParticles(count: number, markHeight: number) {
  const k = markHeight / (MARK_BOUNDS.y1 - MARK_BOUNDS.y0);
  const toWorldX = (x: number) => (x - CX) * k;
  const toWorldY = (y: number) => -(y - CY) * k;
  // U and riser rasterised as one shape, so the strip where they overlap isn't sampled twice.
  const pts: number[] = [];
  const px = rasterise(MARK_PATH, pts);
  const n = pts.length / 2;

  const g = new THREE.BufferGeometry();
  const target = new Float32Array(count * 3);
  const start = new Float32Array(count * 3);
  const dir = new Float32Array(count * 3);
  const t = new Float32Array(count);
  const seed = new Float32Array(count);
  const size = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const p = Math.floor(Math.random() * n);
    const tx = pts[p * 2] + Math.random() * px;
    const ty = pts[p * 2 + 1] + Math.random() * px;
    const x = toWorldX(tx);
    const y = toWorldY(ty);
    target[i * 3] = x;
    target[i * 3 + 1] = y;
    target[i * 3 + 2] = (Math.random() - 0.5) * 0.12;

    // Each grain drifts in from a little way off its spot, just as the pen head reaches it.
    const a = Math.random() * Math.PI * 2;
    const rad = 0.2 + Math.random() * 0.55;
    start[i * 3] = x + Math.cos(a) * rad;
    start[i * 3 + 1] = y + Math.sin(a) * rad;
    start[i * 3 + 2] = (Math.random() - 0.5) * 1.2;

    // A little jitter softens the edge of the head.
    t[i] = strokeT(tx, ty) * 0.96 + Math.random() * 0.04;
    seed[i] = Math.random();
    const b = Math.random() * Math.PI * 2;
    dir[i * 3] = Math.cos(b) * Math.random();
    dir[i * 3 + 1] = Math.random() * 0.5;
    dir[i * 3 + 2] = Math.sin(b) * Math.random();
    size[i] = 0.6 + Math.random() * 0.8;
  }
  g.setAttribute("position", new THREE.BufferAttribute(target, 3));
  g.setAttribute("aStart", new THREE.BufferAttribute(start, 3));
  g.setAttribute("aDir", new THREE.BufferAttribute(dir, 3));
  g.setAttribute("aT", new THREE.BufferAttribute(t, 1));
  g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
  const material = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uProgress: { value: 0 },
      uScatter: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: GRAIN_SIZE * Math.min(window.devicePixelRatio, 2) },
      uMouse: { value: new THREE.Vector2(9, 9) },
      uSanguine: { value: new THREE.Color("#9e4f33") },
      uTerracotta: { value: new THREE.Color("#c67139") },
      uEmber: { value: new THREE.Color("#ffb469") },
    },
  });
  return { geometry: g, material };
}

function Particles({ count, markHeight, trigger }: { count: number; markHeight: number; trigger: React.RefObject<HTMLElement | null> }) {
  const mouse = useRef(new THREE.Vector2(9, 9));
  const [{ geometry, material }] = useState(() => buildParticles(count, markHeight));
  // Uniforms are mutated every frame; a ref keeps that outside React state.
  const uniforms = useRef(material.uniforms);
  const gl = useThree((s) => s.gl);
  const getState = useThree((s) => s.get);

  // Free GPU memory when the hero unmounts.
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useEffect(() => {
    const u = uniforms.current;
    let intro: gsap.core.Tween | null = null;
    const off = onReady(() => {
      // One steady stroke, left tip to riser tip.
      intro = gsap.to(u.uProgress, { value: 1, duration: 2.6, ease: "sine.inOut", delay: 0.15 });
    });
    const st = ScrollTrigger.create({
      trigger: trigger.current,
      start: "top top",
      end: "bottom top",
      scrub: 0.6,
      onUpdate: (self) => {
        u.uScatter.value = self.progress;
      },
    });
    const el = gl.domElement;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const { viewport } = getState();
      mouse.current.set(((e.clientX - r.left) / r.width - 0.5) * viewport.width, -((e.clientY - r.top) / r.height - 0.5) * viewport.height);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      off();
      intro?.kill();
      st.kill();
      window.removeEventListener("pointermove", move);
    };
  }, [trigger, gl, getState]);

  useFrame((_, dt) => {
    const u = uniforms.current;
    u.uTime.value += dt;
    u.uMouse.value.lerp(mouse.current, 0.08);
  });

  return <points geometry={geometry} material={material} />;
}

export default function ParticleU({ trigger }: { trigger: React.RefObject<HTMLElement | null> }) {
  const size = typeof window !== "undefined" && window.innerWidth < 768 ? "phone" : "desktop";
  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      >
        <PauseOffscreen />
        <Particles count={GRAINS[size]} markHeight={MARK_HEIGHT[size]} trigger={trigger} />
      </Canvas>
    </div>
  );
}

/** Stops the render loop while the canvas is off screen. */
export function PauseOffscreen() {
  const { gl, setFrameloop } = useThree();
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setFrameloop(e.isIntersecting ? "always" : "never"));
    io.observe(gl.domElement);
    return () => io.disconnect();
  }, [gl, setFrameloop]);
  return null;
}
