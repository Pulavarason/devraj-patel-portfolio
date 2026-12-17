"use client";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useLoader, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";

export type HallItem = { slug: string; title: string; src: string; ratio: number };
type Spin = { target: number; current: number; dragging: boolean; moved: number; lastX: number; hover: number };

const R = 5, W = 3.5, H = 4.5;

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
// Photographs rest in silver monochrome and take colour as you approach them.
const fragment = /* glsl */ `
  uniform sampler2D map; uniform vec2 crop; uniform float colour; uniform float reflection;
  varying vec2 vUv;
  void main() {
    vec2 uv = (vUv - 0.5) * crop * (1.0 - 0.06 * colour) + 0.5;
    vec4 t = texture2D(map, uv);
    float g = dot(t.rgb, vec3(0.2126, 0.7152, 0.0722));
    vec3 c = mix(vec3(g) * 0.65, t.rgb, colour);
    float a = reflection > 0.5 ? smoothstep(0.55, 0.0, vUv.y) * 0.22 : 1.0;
    gl_FragColor = vec4(c, a);
    #include <colorspace_fragment>
  }
`;

/** A plane bent to sit flush against the inside of the cylindrical wall. */
function useCurved() {
  return useMemo(() => {
    const g = new THREE.PlaneGeometry(W, H, 32, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = p.getX(i) / R;
      p.setXYZ(i, Math.sin(a) * R, p.getY(i), -Math.cos(a) * R);
    }
    p.needsUpdate = true;
    g.computeBoundingSphere();
    return g;
  }, []);
}

function Wall({ items, spin, onOpen, onFront }: { items: HallItem[]; spin: RefObject<Spin>; onOpen: (slug: string) => void; onFront: (i: number) => void }) {
  const textures = useLoader(THREE.TextureLoader, items.map((i) => i.src));
  const geometry = useCurved();
  const group = useRef<THREE.Group>(null);
  const front = useRef(-1);
  const step = (Math.PI * 2) / items.length;
  const { camera, size } = useThree();

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    // Narrow windows need a wider lens so neighbouring works stay in view.
    cam.fov = size.width / size.height < 1.2 ? 56 : 44;
    cam.updateProjectionMatrix();
  }, [camera, size]);

  const materials = useMemo(() => textures.map((map, i) => {
    map.colorSpace = THREE.SRGBColorSpace;
    const a = items[i].ratio / (W / H);
    const crop = a > 1 ? new THREE.Vector2(1 / a, 1) : new THREE.Vector2(1, a);
    const make = (reflection: number) => new THREE.ShaderMaterial({
      vertexShader: vertex, fragmentShader: fragment, transparent: reflection > 0, side: THREE.DoubleSide,
      uniforms: { map: { value: map }, crop: { value: crop }, colour: { value: 0 }, reflection: { value: reflection } },
    });
    return { face: make(0), mirror: make(1) };
  }), [textures, items]);

  useFrame((_, dt) => {
    const s = spin.current;
    s.current = THREE.MathUtils.damp(s.current, s.target, 4, dt);
    if (group.current) group.current.rotation.y = s.current;
    const n = items.length;
    const i = ((Math.round(s.current / step) % n) + n) % n;
    if (i !== front.current) { front.current = i; onFront(i); }
    materials.forEach((m, k) => {
      const goal = s.hover === k ? 1 : k === i ? 0.85 : 0;
      for (const mat of [m.face, m.mirror]) mat.uniforms.colour.value = THREE.MathUtils.damp(mat.uniforms.colour.value, goal, 5, dt);
    });
  });

  return (
    <group ref={group} position={[0, 0.85, 0]}>
      {items.map((item, i) => (
        <group key={item.slug} rotation={[0, -i * step, 0]}>
          <mesh geometry={geometry} material={materials[i].face}
            onPointerOver={(e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); spin.current.hover = i; }}
            onPointerOut={() => { if (spin.current.hover === i) spin.current.hover = -1; }}
            onClick={(e) => { e.stopPropagation(); if (spin.current.moved < 8) onOpen(item.slug); }} />
          <mesh geometry={geometry} material={materials[i].mirror} position={[0, -H - 0.06, 0]} scale={[1, -1, 1]} />
        </group>
      ))}
    </group>
  );
}

export default function Hall({ items, spin, active, onOpen, onFront }:
  { items: HallItem[]; spin: RefObject<Spin>; active: boolean; onOpen: (slug: string) => void; onFront: (i: number) => void }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <Canvas dpr={[1, 1.75]} frameloop={active ? "always" : "never"} camera={{ position: [0, 0, 4.5], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", () => setOk(false), { once: true })}>
      <Wall items={items} spin={spin} onOpen={onOpen} onFront={onFront} />
    </Canvas>
  );
}
