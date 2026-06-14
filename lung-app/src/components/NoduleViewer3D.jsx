import { useState, useEffect, useRef, useMemo, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, ContactShadows, Html } from '@react-three/drei';
import * as THREE from 'three';

// ── Composant pour le mesh 3D du nodule (BLANC FORCÉ) ─────────────────────
function NoduleMesh({ meshData, wireframe = false }) {
  const meshRef = useRef();
  
  const geometry = useMemo(() => {
    if (!meshData || !meshData.vertices || meshData.vertices.length === 0) return null;
    
    const geom = new THREE.BufferGeometry();
    const vertices = new Float32Array(meshData.vertices.flat());
    geom.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    
    const indices = new Uint32Array(meshData.faces.flat());
    geom.setIndex(new THREE.BufferAttribute(indices, 1));
    
    if (meshData.normals && meshData.normals.length > 0) {
      const normals = new Float32Array(meshData.normals.flat());
      geom.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    }
    
    geom.computeVertexNormals();
    geom.computeBoundingBox();
    return geom;
  }, [meshData]);

  const scale = useMemo(() => {
    if (!meshData || !meshData.bounds) return 1;
    const size = [
      meshData.bounds.max[0] - meshData.bounds.min[0],
      meshData.bounds.max[1] - meshData.bounds.min[1],
      meshData.bounds.max[2] - meshData.bounds.min[2],
    ];
    const maxSize = Math.max(...size);
    return maxSize > 0 ? 40 / maxSize : 1;
  }, [meshData]);

  if (!geometry) return null;

  return (
    <group scale={scale}>
      <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial 
          color="#ffffff"
          roughness={0.3}
          metalness={0.2}
          emissive="#ffffff"
          emissiveIntensity={0.15}
          side={THREE.DoubleSide}
          wireframe={wireframe}
        />
      </mesh>
    </group>
  );
}

// ─── Loader ───────────────────────────────────────────────────────────────
function LoadingFallback() {
  return (
    <Html center>
      <div className="text-white text-sm bg-slate-800/80 px-4 py-2 rounded-lg backdrop-blur">
        Chargement du modèle 3D...
      </div>
    </Html>
  );
}

// ─── Composant principal ─────────────────────────────────────────────────
export default function NoduleViewer3D({ meshUrl, noduleInfo }) {
  const [meshData, setMeshData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    if (!meshUrl) {
      setLoading(false);
      return;
    }
    
    const loadMesh = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(meshUrl);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        
        if (!data.vertices || data.vertices.length === 0) {
          throw new Error("Mesh vide");
        }
        
        setMeshData(data);
      } catch (err) {
        console.error("Erreur chargement mesh:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    loadMesh();
  }, [meshUrl]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <h4 className="text-sm font-semibold text-slate-700 mb-3">Visualisation 3D</h4>
        <div className="bg-slate-900 rounded-lg h-[400px] flex items-center justify-center">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-white text-sm">Chargement du modèle 3D...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !meshData) {
    return (
      <div className="bg-white rounded-xl p-4 border border-gray-200">
        <h4 className="text-sm font-semibold text-slate-700 mb-3">Visualisation 3D</h4>
        <div className="bg-slate-900 rounded-lg h-[400px] flex items-center justify-center">
          <div className="text-center text-red-400">
            <p className="text-sm">Modèle 3D non disponible</p>
            {error && <p className="text-xs mt-1 text-slate-400">{error}</p>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-4 border border-gray-200">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <div>
          <h4 className="text-sm font-semibold text-slate-700">
            Visualisation 3D — Nodule {noduleInfo.nodule_id}
          </h4>
          <p className="text-[10px] text-gray-400">
            {meshData.n_vertices?.toLocaleString() || 0} sommets • {meshData.n_faces?.toLocaleString() || 0} faces
          </p>
        </div>
      </div>
      
      {/* Canvas 3D */}
      <div className="rounded-lg overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800" style={{ height: "450px" }}>
        <Canvas
          shadows
          camera={{ position: [50, 50, 50], fov: 45 }}
          gl={{ antialias: true, alpha: false }}
        >
          <color attach="background" args={['#0f172a']} />
          
          {/* Lumières */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[30, 50, 30]} intensity={1.5} castShadow />
          <directionalLight position={[-30, -20, -30]} intensity={0.4} />
          <pointLight position={[0, 30, 0]} intensity={0.6} color="#ffffff" />
          
          {/* Mesh du nodule (BLANC) */}
          <Suspense fallback={<LoadingFallback />}>
            <NoduleMesh meshData={meshData} wireframe={wireframe} />
          </Suspense>
          
          {/* Grille */}
          <Grid 
            position={[0, -25, 0]} 
            args={[100, 100]} 
            cellSize={5}
            cellThickness={0.5}
            cellColor="#334155" 
            sectionSize={20}
            sectionThickness={1}
            sectionColor="#475569"
            fadeDistance={150}
            fadeStrength={1}
            infiniteGrid
          />
          
          {/* Ombre */}
          <ContactShadows position={[0, -25, 0]} opacity={0.5} scale={100} blur={2} far={50} />
          
          {/* Contrôles */}
          <OrbitControls 
            enableZoom={true}
            enablePan={true}
            autoRotate={autoRotate}
            autoRotateSpeed={1.5}
            minDistance={20}
            maxDistance={200}
            enableDamping
            dampingFactor={0.05}
          />
        </Canvas>
      </div>
      
      {/* Contrôles simplifiés */}
      <div className="mt-4 space-y-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setWireframe(!wireframe)}
            className={`px-3 py-1.5 rounded text-xs font-medium transition ${
              wireframe ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {wireframe ? '✓ Wireframe' : 'Wireframe'}
          </button>
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-3 py-1.5 rounded text-xs font-medium transition ${
              autoRotate ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {autoRotate ? '✓ Rotation auto' : 'Rotation auto'}
          </button>
        </div>
        
        {/* Métriques */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2 border-t border-gray-100">
          <div className="bg-slate-50 rounded p-2">
            <p className="text-gray-500 text-[10px]">Volume</p>
            <p className="font-bold text-slate-800">{meshData.volume_mm3?.toFixed(1) || noduleInfo.volume_mm3} mm³</p>
          </div>
          <div className="bg-slate-50 rounded p-2">
            <p className="text-gray-500 text-[10px]">Diamètre</p>
            <p className="font-bold text-slate-800">{noduleInfo.diam_seg.toFixed(1)} mm</p>
          </div>
          <div className="bg-slate-50 rounded p-2">
            <p className="text-gray-500 text-[10px]">Score</p>
            <p className="font-bold text-blue-600">{(noduleInfo.rpn_score * 100).toFixed(0)}%</p>
          </div>
        </div>
        
        {/* Instructions */}
        <p className="text-[10px] text-gray-400 text-center pt-1">
          🖱️ Clic gauche + glisser : rotation • Molette : zoom • Clic droit : déplacement
        </p>
      </div>
    </div>
  );
}