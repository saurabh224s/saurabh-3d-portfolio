"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment, Stars } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Sculpture() {
 const mesh=useRef<THREE.Mesh>(null);
 const wire=useRef<THREE.Mesh>(null);
 useFrame((state,delta)=>{ if(mesh.current){mesh.current.rotation.x+=delta*.12;mesh.current.rotation.y+=delta*.2;mesh.current.rotation.z=Math.sin(state.clock.elapsedTime*.22)*.12;} if(wire.current){wire.current.rotation.x-=delta*.08;wire.current.rotation.y-=delta*.13;} });
 return <group>
  <Float speed={1.25} rotationIntensity={.18} floatIntensity={.35}>
   <mesh ref={mesh} scale={1.62}><icosahedronGeometry args={[1,5]}/><MeshDistortMaterial color="#5b5cff" roughness={.16} metalness={.78} distort={.32} speed={1.7} radius={1}/></mesh>
   <mesh ref={wire} scale={2.08}><icosahedronGeometry args={[1,2]}/><meshBasicMaterial color="#a9a5ff" wireframe transparent opacity={.22}/></mesh>
   <mesh scale={.55}><icosahedronGeometry args={[1,3]}/><meshStandardMaterial color="#c5a6ff" emissive="#5141ff" emissiveIntensity={2.5} metalness={1} roughness={.18}/></mesh>
  </Float>
  <mesh rotation={[Math.PI/2.4,0,0]}><torusGeometry args={[2.45,.008,8,180]}/><meshBasicMaterial color="#7c7dff" transparent opacity={.45}/></mesh>
  <mesh rotation={[.8,.2,.4]}><torusGeometry args={[2.72,.006,8,180]}/><meshBasicMaterial color="#bb8cff" transparent opacity={.35}/></mesh>
 </group>
}
export default function Scene(){return <div className="canvas-wrap"><Canvas camera={{position:[0,0,7.4],fov:38}} dpr={[1,1.5]} gl={{alpha:true,antialias:true}}><ambientLight intensity={.65}/><pointLight position={[4,3,4]} intensity={35} color="#7776ff"/><pointLight position={[-4,-2,1]} intensity={24} color="#a64dff"/><Stars radius={70} depth={35} count={900} factor={2} saturation={.2} fade speed={.4}/><Sculpture/><Environment preset="city"/></Canvas></div>}
