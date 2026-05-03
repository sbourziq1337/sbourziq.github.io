import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/*  Seeded random — deterministic, no Math.random inside useMemo       */
/* ------------------------------------------------------------------ */
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

/* ------------------------------------------------------------------ */
/*  Shaders                                                            */
/* ------------------------------------------------------------------ */
const ringVertexShader = `
  uniform vec2 u_mouse;
  uniform float u_time;
  varying float v_dist;
  varying vec3 v_color;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    float dist = distance(worldPosition.xy, u_mouse);
    float strength = smoothstep(3.5, 0.0, dist);

    vec2 direction = normalize(u_mouse - worldPosition.xy + 0.001);
    vec3 displacedPosition = position;
    displacedPosition.xy += direction * strength * 0.6;

    v_dist = dist;
    v_color = mix(vec3(0.0, 0.898, 1.0), vec3(0.545, 0.361, 0.965), sin(u_time * 0.5 + position.x) * 0.5 + 0.5);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displacedPosition, 1.0);
  }
`;

const ringFragmentShader = `
  uniform vec2 u_mouse;
  uniform float u_time;
  varying float v_dist;
  varying vec3 v_color;

  void main() {
    float alpha = smoothstep(4.0, 0.5, v_dist) * 0.7;
    gl_FragColor = vec4(v_color, alpha);
  }
`;

/* ------------------------------------------------------------------ */
/*  Wireframe Rings (mouse-reactive shader)                            */
/* ------------------------------------------------------------------ */
function WireframeRings() {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const { camera } = useThree();

  const uniformsRef = useRef({
    u_mouse: { value: new THREE.Vector2(0, 0) },
    u_time: { value: 0 },
  });

  const material1Ref = useRef<THREE.ShaderMaterial | null>(null);
  const material2Ref = useRef<THREE.ShaderMaterial | null>(null);

  useEffect(() => {
    const mat1 = new THREE.ShaderMaterial({
      vertexShader: ringVertexShader,
      fragmentShader: ringFragmentShader,
      uniforms: uniformsRef.current,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mat2 = mat1.clone();

    material1Ref.current = mat1;
    material2Ref.current = mat2;

    if (ring1Ref.current) ring1Ref.current.material = mat1;
    if (ring2Ref.current) ring2Ref.current.material = mat2;

    return () => {
      mat1.dispose();
      mat2.dispose();
    };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    uniformsRef.current.u_time.value = t;

    const ndc = new THREE.Vector3(mouseRef.current.x, mouseRef.current.y, 0);
    ndc.unproject(camera);
    const dir = ndc.sub(camera.position).normalize();
    const distance = -camera.position.z / dir.z;
    const worldPos = camera.position.clone().add(dir.multiplyScalar(distance));

    uniformsRef.current.u_mouse.value.set(worldPos.x, worldPos.y);

    if (ring1Ref.current) {
      ring1Ref.current.rotation.y += 0.003;
      ring1Ref.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= 0.002;
      ring2Ref.current.rotation.x = Math.cos(t * 0.15) * 0.08;
    }
  });

  const handlePointerMove = (e: { clientX: number; clientY: number }) => {
    mouseRef.current.set(
      (e.clientX / window.innerWidth) * 2 - 1,
      -(e.clientY / window.innerHeight) * 2 + 1
    );
  };

  const geometry1 = useMemo(() => new THREE.RingGeometry(3.2, 3.5, 96), []);
  const geometry2 = useMemo(() => new THREE.RingGeometry(4.2, 4.5, 96), []);

  return (
    <group onPointerMove={handlePointerMove}>
      <mesh ref={ring1Ref} geometry={geometry1} />
      <mesh ref={ring2Ref} geometry={geometry2} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Icosahedron                                                        */
/* ------------------------------------------------------------------ */
function IcosahedronMesh() {
  const meshRef = useRef<THREE.Mesh>(null);

  const materials = useMemo(
    () => ({
      physical: new THREE.MeshPhysicalMaterial({
        color: "#00E5FF",
        transparent: true,
        opacity: 0.15,
        transmission: 0.9,
        thickness: 2,
        roughness: 0.15,
        ior: 1.7,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        side: THREE.DoubleSide,
      }),
      wire: new THREE.MeshBasicMaterial({
        color: "#00E5FF",
        transparent: true,
        opacity: 0.3,
        wireframe: true,
      }),
    }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.15;
      meshRef.current.rotation.x = Math.sin(t * 0.1) * 0.1;
    }
  });

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(2.4, 1), []);

  return (
    <group>
      <mesh ref={meshRef} geometry={geometry} material={materials.physical} />
      <mesh geometry={geometry} material={materials.wire} scale={1.02} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Floating Particles                                                 */
/* ------------------------------------------------------------------ */
function FloatingParticles() {
  const count = 80;
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const particleData = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (seededRandom(i * 3 + 1) - 0.5) * 15;
      pos[i * 3 + 1] = (seededRandom(i * 3 + 2) - 0.5) * 15;
      pos[i * 3 + 2] = (seededRandom(i * 3 + 3) - 0.5) * 10;
      spd[i] = seededRandom(i * 3 + 100) * 0.5 + 0.2;
    }
    return { positions: pos, speeds: spd };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#00E5FF",
        transparent: true,
        opacity: 0.4,
      }),
    []
  );

  const geometry = useMemo(() => new THREE.SphereGeometry(1, 8, 8), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!meshRef.current) return;
    for (let i = 0; i < count; i++) {
      dummy.position.set(
        particleData.positions[i * 3] + Math.sin(t * particleData.speeds[i] + i) * 0.5,
        particleData.positions[i * 3 + 1] + Math.cos(t * particleData.speeds[i] * 0.7 + i) * 0.3,
        particleData.positions[i * 3 + 2]
      );
      dummy.scale.setScalar(0.02 + Math.sin(t * 0.5 + i) * 0.01);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={meshRef} args={[geometry, material, count]} />;
}

/* ------------------------------------------------------------------ */
/*  1337 Network Nodes — connected nodes representing 42 network       */
/* ------------------------------------------------------------------ */
function NetworkNodes() {
  const groupRef = useRef<THREE.Group>(null);
  const nodeCount = 25;

  const nodes = useMemo(() => {
    const result = [];
    for (let i = 0; i < nodeCount; i++) {
      result.push({
        basePos: new THREE.Vector3(
          (seededRandom(i * 7 + 1) - 0.5) * 14,
          (seededRandom(i * 7 + 2) - 0.5) * 10,
          (seededRandom(i * 7 + 3) - 0.5) * 8 - 4
        ),
        speed: seededRandom(i * 13 + 1) * 0.3 + 0.1,
        phase: seededRandom(i * 17 + 1) * Math.PI * 2,
      });
    }
    return result;
  }, []);

  const lineMaterial = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: "#00E5FF",
        transparent: true,
        opacity: 0.12,
      }),
    []
  );

  const nodeGeometry = useMemo(() => new THREE.SphereGeometry(0.035, 8, 8), []);
  const nodeMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#00E5FF",
        transparent: true,
        opacity: 0.5,
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;

    groupRef.current.children.forEach((child, i) => {
      if (i < nodeCount) {
        const node = nodes[i];
        child.position.x = node.basePos.x + Math.sin(t * node.speed + node.phase) * 0.4;
        child.position.y = node.basePos.y + Math.cos(t * node.speed * 0.8 + node.phase) * 0.25;
      }
    });
  });

  const linesRef = useRef<THREE.Line[]>([]);

  useEffect(() => {
    const group = groupRef.current;
    // Create line objects on mount
    const lines: THREE.Line[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodes[i].basePos.distanceTo(nodes[j].basePos);
        if (dist < 4.5) {
          const geo = new THREE.BufferGeometry().setFromPoints([
            nodes[i].basePos.clone(),
            nodes[j].basePos.clone(),
          ]);
          const line = new THREE.Line(geo, lineMaterial);
          lines.push(line);
        }
      }
    }
    linesRef.current = lines;

    // Add to group
    if (group) {
      lines.forEach((line) => group.add(line));
    }

    return () => {
      lines.forEach((line) => {
        line.geometry.dispose();
        if (group) group.remove(line);
      });
    };
  }, [nodes, lineMaterial]);

  return (
    <group ref={groupRef}>
      {nodes.map((_, i) => (
        <mesh
          key={`node-${i}`}
          geometry={nodeGeometry}
          material={nodeMaterial}
          position={nodes[i].basePos}
        />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Floating 1337 / 42 Labels                                          */
/* ------------------------------------------------------------------ */
function createLabelTexture(text: string, color: string) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  canvas.width = 256;
  canvas.height = 128;
  ctx.font = "bold 80px JetBrains Mono, monospace";
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function FloatingLabels() {
  const groupRef = useRef<THREE.Group>(null);

  const labels = useMemo(
    () => [
      { text: "1337", pos: [5, 2.5, -2] as [number, number, number], size: 1.0, color: "#00E5FF" },
      { text: "42", pos: [-5, -1.5, -1] as [number, number, number], size: 1.4, color: "#8B5CF6" },
      { text: "</>", pos: [4, -3.5, -3] as [number, number, number], size: 0.7, color: "#00E5FF" },
      { text: "{ }", pos: [-4, 3.5, -2] as [number, number, number], size: 0.8, color: "#8B5CF6" },
      { text: "0x42", pos: [0, 4, -4] as [number, number, number], size: 0.6, color: "#00E5FF" },
    ],
    []
  );

  const textures = useMemo(() => {
    return labels.map((label) => createLabelTexture(label.text, label.color));
  }, [labels]);

  useEffect(() => {
    return () => {
      textures.forEach((t) => t.dispose());
    };
  }, [textures]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, i) => {
      if (labels[i]) {
        child.position.y = labels[i].pos[1] + Math.sin(t * 0.5 + i * 1.5) * 0.25;
        child.rotation.y = Math.sin(t * 0.3 + i) * 0.08;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {labels.map((item, i) => (
        <sprite key={i} position={item.pos} scale={[item.size * 2.5, item.size * 1.25, 1]}>
          <spriteMaterial
            map={textures[i]}
            transparent
            opacity={0.45}
            depthWrite={false}
          />
        </sprite>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/*  Scene Assembly                                                     */
/* ------------------------------------------------------------------ */
function Scene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#FFF5E6" />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#00E5FF" />
      <pointLight position={[0, 5, -5]} intensity={0.3} color="#8B5CF6" />
      <IcosahedronMesh />
      <WireframeRings />
      <FloatingParticles />
      <NetworkNodes />
      <FloatingLabels />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
        dpr={[1, 1.5]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
