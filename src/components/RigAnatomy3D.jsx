import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RIG_PARTS } from '../data/rigParts';
import { Layers, RotateCw, Eye, Sparkles, Maximize2 } from 'lucide-react';

/**
 * Helper to create a skeleton-style 3D mesh (translucent core + glowing wireframe edges).
 */
function createSkeletonPart(geometry, colorHex, partId, opacity = 0.14) {
  const group = new THREE.Group();
  const color = new THREE.Color(colorHex);

  const solidMat = new THREE.MeshPhongMaterial({
    color,
    transparent: true,
    opacity,
    emissive: color,
    emissiveIntensity: 0.18,
    shininess: 90,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const mesh = new THREE.Mesh(geometry, solidMat);
  mesh.userData = { partId };
  group.add(mesh);

  const edges = new THREE.EdgesGeometry(geometry, 18);
  const lineMat = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity: 0.85,
  });
  const wireframe = new THREE.LineSegments(edges, lineMat);
  wireframe.userData = { partId };
  group.add(wireframe);

  return group;
}

export default function RigAnatomy3D({ selectedPartId, onSelectPart }) {
  const mountRef = useRef(null);
  const [exploded, setExploded] = useState(0.35);
  const [xrayMode, setXrayMode] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [hoveredPart, setHoveredPart] = useState(null);

  const stateRef = useRef({
    exploded: 0.35,
    xrayMode: true,
    autoRotate: true,
    selectedPartId,
  });

  useEffect(() => {
    stateRef.current.exploded = exploded;
  }, [exploded]);

  useEffect(() => {
    stateRef.current.xrayMode = xrayMode;
  }, [xrayMode]);

  useEffect(() => {
    stateRef.current.autoRotate = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    stateRef.current.selectedPartId = selectedPartId;
  }, [selectedPartId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06080d, 0.045);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(6.4, 3.6, 7.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4;
    controls.maxDistance = 14;
    controls.target.set(0, 0.8, 0);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf5b942, 1.8);
    keyLight.position.set(6, 10, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    // Blueprint Floor Grid
    const grid = new THREE.GridHelper(16, 32, 0x38bdf8, 0x132036);
    grid.position.y = -1.65;
    grid.material.opacity = 0.45;
    grid.material.transparent = true;
    scene.add(grid);

    // Borehole Ground Ring
    const boreRingGeo = new THREE.RingGeometry(0.28, 0.42, 32);
    const boreRingMat = new THREE.MeshBasicMaterial({
      color: 0xfb923c,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.75,
    });
    const boreRing = new THREE.Mesh(boreRingGeo, boreRingMat);
    boreRing.rotation.x = -Math.PI / 2;
    boreRing.position.set(0, -1.63, 1.65);
    scene.add(boreRing);

    // Root Rig Group
    const rigRoot = new THREE.Group();
    scene.add(rigRoot);

    const partGroups = {};
    const basePositions = {};
    const interactiveMeshes = [];

    const registerPart = (partId, group, basePos) => {
      group.position.copy(basePos);
      partGroups[partId] = group;
      basePositions[partId] = basePos.clone();
      rigRoot.add(group);
      group.traverse((child) => {
        if (child.isMesh) {
          child.userData.partId = partId;
          interactiveMeshes.push(child);
        }
      });
    };

    // 1. CHASSIS (6x4 Heavy-Duty Truck)
    const chassisGroup = new THREE.Group();
    const frame = createSkeletonPart(new THREE.BoxGeometry(1.5, 0.28, 4.4), '#94a3b8', 'chassis', 0.16);
    chassisGroup.add(frame);

    const cab = createSkeletonPart(new THREE.BoxGeometry(1.42, 1.1, 1.15), '#94a3b8', 'chassis', 0.18);
    cab.position.set(0, 0.65, -1.55);
    chassisGroup.add(cab);

    // 6 Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.28, 20);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelPositions = [
      [-0.85, -0.25, -1.4],
      [0.85, -0.25, -1.4],
      [-0.85, -0.25, 0.65],
      [0.85, -0.25, 0.65],
      [-0.85, -0.25, 1.55],
      [0.85, -0.25, 1.55],
    ];
    wheelPositions.forEach(([x, y, z]) => {
      const w = createSkeletonPart(wheelGeo, '#94a3b8', 'chassis', 0.2);
      w.position.set(x, y, z);
      chassisGroup.add(w);
    });

    // 4 Hydraulic Stabilizer Jacks
    [
      [-0.82, -0.55, 1.85],
      [0.82, -0.55, 1.85],
      [-0.82, -0.55, -0.7],
      [0.82, -0.55, -0.7],
    ].forEach(([x, y, z]) => {
      const jack = createSkeletonPart(new THREE.CylinderGeometry(0.08, 0.12, 0.85, 10), '#f5b942', 'chassis', 0.22);
      jack.position.set(x, y, z);
      chassisGroup.add(jack);
    });
    registerPart('chassis', chassisGroup, new THREE.Vector3(0, -0.95, 0));

    // 2. HYDRAULIC MAST & DERRICK
    const mastGroup = new THREE.Group();
    const mastLeft = createSkeletonPart(new THREE.BoxGeometry(0.14, 4.4, 0.18), '#f5b942', 'mast', 0.2);
    mastLeft.position.set(-0.32, 0, 0);
    const mastRight = createSkeletonPart(new THREE.BoxGeometry(0.14, 4.4, 0.18), '#f5b942', 'mast', 0.2);
    mastRight.position.set(0.32, 0, 0);
    mastGroup.add(mastLeft, mastRight);

    // Cross braces
    for (let i = -1.8; i <= 1.8; i += 0.72) {
      const brace = createSkeletonPart(new THREE.BoxGeometry(0.66, 0.08, 0.12), '#f5b942', 'mast', 0.18);
      brace.position.set(0, i, 0);
      mastGroup.add(brace);
    }
    // Crown pulley
    const crown = createSkeletonPart(new THREE.CylinderGeometry(0.24, 0.24, 0.3, 16), '#f5b942', 'mast', 0.25);
    crown.rotation.z = Math.PI / 2;
    crown.position.set(0, 2.25, 0.12);
    mastGroup.add(crown);
    registerPart('mast', mastGroup, new THREE.Vector3(0, 1.55, 1.65));

    // 3. ROTARY DRILLING HEAD
    const rotaryGroup = new THREE.Group();
    const gearbox = createSkeletonPart(new THREE.BoxGeometry(0.56, 0.65, 0.56), '#38bdf8', 'rotary', 0.24);
    const motorL = createSkeletonPart(new THREE.CylinderGeometry(0.16, 0.16, 0.4, 14), '#38bdf8', 'rotary', 0.24);
    motorL.position.set(-0.28, 0.35, 0);
    const motorR = createSkeletonPart(new THREE.CylinderGeometry(0.16, 0.16, 0.4, 14), '#38bdf8', 'rotary', 0.24);
    motorR.position.set(0.28, 0.35, 0);
    rotaryGroup.add(gearbox, motorL, motorR);
    registerPart('rotary', rotaryGroup, new THREE.Vector3(0, 1.85, 1.65));

    // 4. DTH HAMMER & DRILL BIT (Animated spinning)
    const dthGroup = new THREE.Group();
    const drillRod = createSkeletonPart(new THREE.CylinderGeometry(0.08, 0.08, 2.8, 12), '#fb923c', 'dth', 0.22);
    drillRod.position.set(0, 0.2, 0);
    const hammerBody = createSkeletonPart(new THREE.CylinderGeometry(0.16, 0.16, 0.85, 16), '#fb923c', 'dth', 0.28);
    hammerBody.position.set(0, -1.45, 0);
    const bitCone = createSkeletonPart(new THREE.ConeGeometry(0.21, 0.35, 12), '#fb923c', 'dth', 0.35);
    bitCone.rotation.x = Math.PI;
    bitCone.position.set(0, -2.02, 0);
    dthGroup.add(drillRod, hammerBody, bitCone);
    registerPart('dth', dthGroup, new THREE.Vector3(0, 0.55, 1.65));

    // 5. HIGH-PRESSURE AIR COMPRESSOR
    const compGroup = new THREE.Group();
    const compBox = createSkeletonPart(new THREE.BoxGeometry(1.15, 0.95, 1.65), '#22d3ee', 'compressor', 0.18);
    const airTank = createSkeletonPart(new THREE.CylinderGeometry(0.28, 0.28, 1.4, 16), '#22d3ee', 'compressor', 0.22);
    airTank.rotation.x = Math.PI / 2;
    airTank.position.set(0, 0.62, 0);
    compGroup.add(compBox, airTank);
    registerPart('compressor', compGroup, new THREE.Vector3(-0.18, -0.25, -0.15));

    // 6. MUD & WATER FLUSHING PUMP
    const pumpGroup = new THREE.Group();
    const pumpBody = createSkeletonPart(new THREE.BoxGeometry(0.7, 0.55, 0.85), '#60a5fa', 'pump', 0.2);
    const pumpCyl = createSkeletonPart(new THREE.CylinderGeometry(0.18, 0.18, 0.6, 14), '#60a5fa', 'pump', 0.25);
    pumpCyl.rotation.z = Math.PI / 2;
    pumpCyl.position.set(0, 0.35, 0);
    pumpGroup.add(pumpBody, pumpCyl);
    registerPart('pump', pumpGroup, new THREE.Vector3(0.45, -0.45, 0.75));

    // 7. DRILL PIPE & CASING RACK
    const pipesGroup = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const pipe = createSkeletonPart(new THREE.CylinderGeometry(0.06, 0.06, 2.3, 10), '#eab308', 'pipes', 0.22);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set((i % 2) * 0.16, Math.floor(i / 2) * 0.16, 0);
      pipesGroup.add(pipe);
    }
    registerPart('pipes', pipesGroup, new THREE.Vector3(0.72, -0.45, -0.1));

    // 8. HYDRAULIC CONTROL CONSOLE
    const consoleGroup = new THREE.Group();
    const panel = createSkeletonPart(new THREE.BoxGeometry(0.45, 0.85, 0.55), '#a78bfa', 'console', 0.22);
    const screen = createSkeletonPart(new THREE.BoxGeometry(0.08, 0.32, 0.42), '#a78bfa', 'console', 0.35);
    screen.position.set(-0.24, 0.22, 0);
    consoleGroup.add(panel, screen);
    registerPart('console', consoleGroup, new THREE.Vector3(-0.78, -0.35, 1.15));

    // Raycaster for hover & click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData.partId;
        setHoveredPart(id);
        renderer.domElement.style.cursor = 'pointer';
      } else {
        setHoveredPart(null);
        renderer.domElement.style.cursor = 'grab';
      }
    };

    const onPointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e) => {
      const dx = e.clientX - pointerDownPos.x;
      const dy = e.clientY - pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // was a drag, not a click

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      if (hits.length > 0) {
        onSelectPart(hits[0].object.userData.partId);
      }
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Animation Loop
    const clock = new THREE.Clock();
    let animId;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      controls.autoRotate = stateRef.current.autoRotate;
      controls.autoRotateSpeed = 0.85;
      controls.update();

      // Smoothly interpolate exploded positions
      const exp = stateRef.current.exploded;
      RIG_PARTS.forEach((part) => {
        const grp = partGroups[part.id];
        const base = basePositions[part.id];
        if (!grp || !base) return;

        const targetX = base.x + part.explodedOffset[0] * exp;
        const targetY = base.y + part.explodedOffset[1] * exp;
        const targetZ = base.z + part.explodedOffset[2] * exp;

        grp.position.x += (targetX - grp.position.x) * 0.1;
        grp.position.y += (targetY - grp.position.y) * 0.1;
        grp.position.z += (targetZ - grp.position.z) * 0.1;

        // Highlight selected part
        const isSelected = stateRef.current.selectedPartId === part.id;
        grp.traverse((child) => {
          if (child.isMesh) {
            child.material.opacity = stateRef.current.xrayMode
              ? isSelected
                ? 0.34
                : 0.11
              : isSelected
                ? 0.78
                : 0.55;
            child.material.emissiveIntensity = isSelected ? 0.45 + Math.sin(t * 4) * 0.15 : 0.15;
          }
          if (child.isLineSegments) {
            child.material.opacity = isSelected ? 1.0 : 0.72;
          }
        });
      });

      // Spin DTH drill string & pulse bore ring
      if (partGroups.dth) {
        partGroups.dth.rotation.y = t * 2.4;
      }
      boreRing.scale.setScalar(1 + Math.sin(t * 4) * 0.12);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onSelectPart]);

  const hoveredInfo = RIG_PARTS.find((p) => p.id === hoveredPart);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '520px' }}>
      <div
        ref={mountRef}
        style={{ width: '100%', height: '100%', minHeight: '520px', borderRadius: '18px' }}
      />

      {/* Top-Left HUD Badge */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '8px 14px',
          borderRadius: 999,
          background: 'rgba(6, 8, 13, 0.78)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          backdropFilter: 'blur(10px)',
          pointerEvents: 'none',
        }}
      >
        <Sparkles size={14} color="#38bdf8" />
        <span className="font-mono" style={{ fontSize: 12, color: '#e2e8f0', letterSpacing: '0.06em' }}>
          3D SKELETON ANATOMY // DRAG TO ORBIT • CLICK PART
        </span>
      </div>

      {/* Hover Tooltip */}
      {hoveredInfo && (
        <div
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            padding: '8px 14px',
            borderRadius: 10,
            background: 'rgba(12, 17, 27, 0.9)',
            border: `1px solid ${hoveredInfo.color}`,
            pointerEvents: 'none',
          }}
        >
          <div className="font-mono" style={{ fontSize: 11, color: hoveredInfo.color }}>
            {hoveredInfo.code}
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{hoveredInfo.name}</div>
        </div>
      )}

      {/* Bottom Controls Bar */}
      <div
        className="glass-panel"
        style={{
          position: 'absolute',
          bottom: 16,
          left: 16,
          right: 16,
          padding: '12px 16px',
          borderRadius: 14,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: '1 1 220px' }}>
          <Layers size={16} color="#f5b942" />
          <span className="font-mono" style={{ fontSize: 12, color: '#cbd5e1', whiteSpace: 'nowrap' }}>
            EXPLODED VIEW
          </span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={exploded}
            onChange={(e) => setExploded(parseFloat(e.target.value))}
            style={{ width: '100%', accentColor: '#f5b942', cursor: 'pointer' }}
          />
          <span className="font-mono" style={{ fontSize: 12, color: '#f5b942', minWidth: 38 }}>
            {Math.round(exploded * 100)}%
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            onClick={() => setXrayMode((v) => !v)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 12px',
              borderRadius: 8,
              border: `1px solid ${xrayMode ? '#38bdf8' : 'rgba(148,163,184,0.3)'}`,
              background: xrayMode ? 'rgba(56, 189, 248, 0.15)' : 'rgba(15, 23, 42, 0.6)',
              color: xrayMode ? '#38bdf8' : '#cbd5e1',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Eye size={14} />
            {xrayMode ? 'X-Ray Skeleton' : 'Solid Blueprint'}
          </button>

          <button
            onClick={() => setAutoRotate((v) => !v)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 12px',
              borderRadius: 8,
              border: `1px solid ${autoRotate ? '#f5b942' : 'rgba(148,163,184,0.3)'}`,
              background: autoRotate ? 'rgba(245, 185, 66, 0.15)' : 'rgba(15, 23, 42, 0.6)',
              color: autoRotate ? '#f5b942' : '#cbd5e1',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <RotateCw size={14} />
            Auto-Orbit
          </button>

          <button
            onClick={() => setExploded((v) => (v > 0.5 ? 0 : 0.85))}
            title="Toggle Full Explode"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '7px 10px',
              borderRadius: 8,
              border: '1px solid rgba(148,163,184,0.3)',
              background: 'rgba(15, 23, 42, 0.6)',
              color: '#e2e8f0',
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            <Maximize2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
