
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';

export default function Shirt3D() {
  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.25;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.15} floatIntensity={0.5}>
      <group ref={group} scale={1.4}>
        {/* Main T-shirt body */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.5, 1.8, 0.18, 2, 2, 2]} />
          <MeshDistortMaterial
            color="#242629"
            roughness={0.65}
            metalness={0.15}
            distort={0.08}
            speed={2}
          />
        </mesh>

        {/* Left sleeve */}
        <mesh position={[-0.95, 0.58, 0]}>
          <boxGeometry args={[0.65, 0.65, 0.18]} />
          <meshStandardMaterial color="#303338" roughness={0.7} />
        </mesh>

        {/* Right sleeve */}
        <mesh position={[0.95, 0.58, 0]}>
          <boxGeometry args={[0.65, 0.65, 0.18]} />
          <meshStandardMaterial color="#303338" roughness={0.7} />
        </mesh>

        {/* EXO logo */}
        <mesh position={[0, 0.2, 0.105]}>
          <boxGeometry args={[0.55, 0.13, 0.015]} />
          <meshStandardMaterial
            color="#b7ff3c"
            emissive="#b7ff3c"
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>
    </Float>
  );
}
