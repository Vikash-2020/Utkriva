"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PauseOffscreen } from "./ParticleU";

/* Night chapter: embers drifting upward, like systems humming after dark. */

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute float aSeed;
  attribute float aSize;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float t = uTime * (0.08 + aSeed * 0.12) + aSeed * 10.0;
    p.y = mod(p.y + t, 8.0) - 4.0;
    p.x += sin(uTime * 0.4 + aSeed * 20.0) * 0.25;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aSize / -mv.z;
    float edge = smoothstep(-4.0, -2.5, p.y) * smoothstep(4.0, 2.0, p.y);
    vAlpha = edge * (0.35 + 0.65 * abs(sin(uTime * 1.5 + aSeed * 30.0)));
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uHot;
  varying float vAlpha;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float core = smoothstep(0.5, 0.0, r);
    gl_FragColor = vec4(mix(uColor, uHot, core * core), core * vAlpha);
    #include <colorspace_fragment>
  }
`;

function buildEmbers(count: number) {
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count);
  const size = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 12;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
    seed[i] = Math.random();
    size[i] = 0.4 + Math.pow(Math.random(), 3) * 2.2;
  }
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  g.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
  const material = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uSize: { value: 30 * Math.min(window.devicePixelRatio, 2) },
      uColor: { value: new THREE.Color("#c67139") },
      uHot: { value: new THREE.Color("#ffd4a0") },
    },
  });
  return { geometry: g, material };
}

function Embers({ count }: { count: number }) {
  const [{ geometry, material }] = useState(() => buildEmbers(count));
  const uniforms = useRef(material.uniforms);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame((_, dt) => {
    uniforms.current.uTime.value += dt;
  });

  return <points geometry={geometry} material={material} />;
}

export default function EmberField() {
  const count = typeof window !== "undefined" && window.innerWidth < 768 ? 500 : 1400;
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 5], fov: 50 }} gl={{ antialias: false, alpha: true }}>
      <PauseOffscreen />
      <Embers count={count} />
    </Canvas>
  );
}
