import React, { useRef } from 'react';
import { PageView } from '../types';
import { ArrowRight, Heart, Users, BookOpen } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, PerspectiveCamera, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface TopPageProps {
  onNavigate: (page: PageView) => void;
}

// 3D Capsule Component
const CapsulePill = ({ position, rotation, color, scale = 1 }: any) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Add subtle rotation
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1} floatingRange={[-0.2, 0.2]}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale} castShadow receiveShadow>
        <capsuleGeometry args={[0.6, 1.8, 4, 16]} />
        <meshPhysicalMaterial 
          color={color} 
          roughness={0.2} 
          metalness={0.1}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  );
};

// 3D Sphere/Particle Component
const FloatingSphere = ({ position, scale, color }: any) => {
  return (
    <Float speed={1.5} rotationIntensity={1} floatIntensity={0.8}>
      <mesh position={position} scale={scale} castShadow>
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial 
          color={color} 
          roughness={0.3}
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  );
};

// The 3D Scene
const HeroScene = () => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={45} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" castShadow />
      <spotLight position={[-10, -5, 5]} intensity={1} color="#86efac" />
      
      {/* Pills */}
      {/* White Pill */}
      <CapsulePill position={[2, 0.5, 0]} rotation={[0.5, 0.5, 0.2]} color="#ffffff" scale={1.2} />
      {/* Green Pill */}
      <CapsulePill position={[-1.5, 1.5, -2]} rotation={[-0.2, 0.2, 0.5]} color="#22c55e" scale={1} />
      {/* Light Green Pill */}
      <CapsulePill position={[-2, -2, 1]} rotation={[0.4, -0.4, 0]} color="#86efac" scale={0.9} />
      
      {/* Decorative Spheres */}
      <FloatingSphere position={[0, 2, -3]} scale={0.4} color="#dcfce7" />
      <FloatingSphere position={[3, -2, -2]} scale={0.6} color="#4ade80" />
      <FloatingSphere position={[-3, 0, -4]} scale={0.3} color="#22c55e" />

      <Environment preset="city" />
      <ContactShadows position={[0, -4, 0]} opacity={0.4} scale={20} blur={2.5} far={4} color="#15803d" />
    </>
  );
};

export const TopPage: React.FC<TopPageProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <div className="relative bg-brand-50 overflow-hidden min-h-[600px] flex flex-col lg:block">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-brand-50/90 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 lg:bg-brand-50">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-brand-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">あなたの笑顔が、</span>
                  <span className="block text-brand-600 xl:inline">患者様の安心に変わる。</span>
                </h1>
                <p className="mt-3 text-base text-slate-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  グリーンリーフ薬局は、地域に根ざした「かかりつけ薬局」です。
                  最新の設備と温かいチームワークで、薬剤師としての成長を全力でサポートします。
                  私たちと一緒に、地域医療の未来を創りませんか？
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <button
                      onClick={() => onNavigate(PageView.ENTRY)}
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-600 hover:bg-brand-700 md:py-4 md:text-lg md:px-10"
                    >
                      今すぐ応募する
                    </button>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <button
                      onClick={() => onNavigate(PageView.INTERVIEWS)}
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-brand-700 bg-brand-100 hover:bg-brand-200 md:py-4 md:text-lg md:px-10"
                    >
                      働く人を知る
                    </button>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        
        {/* 3D Canvas Section - Replaces the static image */}
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 h-96 lg:h-full w-full bg-gradient-to-br from-brand-50 to-brand-100">
          <Canvas shadows dpr={[1, 2]} className="w-full h-full">
            <HeroScene />
          </Canvas>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">Our Values</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              グリーンリーフ薬局の3つの約束
            </p>
          </div>

          <div className="mt-12">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {/* Feature 1 */}
              <div className="pt-6">
                <div className="flow-root bg-slate-50 rounded-lg px-6 pb-8 h-full hover:shadow-lg transition-shadow">
                  <div className="-mt-6">
                    <div className="inline-flex items-center justify-center p-3 bg-brand-500 rounded-md shadow-lg">
                      <Heart className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-slate-900 tracking-tight">働きやすい環境</h3>
                    <p className="mt-5 text-base text-slate-500">
                      残業時間は月平均5時間以内。産休・育休の取得率は100%です。プライベートも大切にできる環境です。
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="pt-6">
                <div className="flow-root bg-slate-50 rounded-lg px-6 pb-8 h-full hover:shadow-lg transition-shadow">
                  <div className="-mt-6">
                    <div className="inline-flex items-center justify-center p-3 bg-brand-500 rounded-md shadow-lg">
                      <BookOpen className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-slate-900 tracking-tight">充実の研修制度</h3>
                    <p className="mt-5 text-base text-slate-500">
                      認定薬剤師の取得支援や、独自のeラーニングシステムを完備。未経験からでも着実にスキルアップできます。
                    </p>
                    <button 
                       onClick={() => onNavigate(PageView.TRAINING)}
                       className="mt-4 flex items-center text-brand-600 hover:text-brand-800 font-medium"
                    >
                      詳しく見る <ArrowRight className="ml-1 w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="pt-6">
                <div className="flow-root bg-slate-50 rounded-lg px-6 pb-8 h-full hover:shadow-lg transition-shadow">
                  <div className="-mt-6">
                    <div className="inline-flex items-center justify-center p-3 bg-brand-500 rounded-md shadow-lg">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="mt-8 text-lg font-medium text-slate-900 tracking-tight">チームワーク</h3>
                    <p className="mt-5 text-base text-slate-500">
                      「一人で悩まない」が合言葉。店舗間の交流も盛んで、困ったときはすぐに相談できる温かい職場です。
                    </p>
                    <button 
                       onClick={() => onNavigate(PageView.INTERVIEWS)}
                       className="mt-4 flex items-center text-brand-600 hover:text-brand-800 font-medium"
                    >
                      スタッフの声 <ArrowRight className="ml-1 w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};