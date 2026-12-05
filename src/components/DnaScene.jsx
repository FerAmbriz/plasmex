import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

const PAIRS = 56;
const SEGMENTS_PER_PAIR = 5;
const SAMPLES = PAIRS * SEGMENTS_PER_PAIR;
const TURNS = 3.15;
const HELIX_RADIUS = 2.05;
const HELIX_HEIGHT = 11.4;
const RING_RADIUS = 3.15;
const RING_TUBE = 0.62;

const PALETTE = {
  navy: new THREE.Color('#0e2a47'),
  navySoft: new THREE.Color('#1c4063'),
  navyMid: new THREE.Color('#3b4a5c'),
  ink2: new THREE.Color('#4a5a6b'),
  accent: new THREE.Color('#0e7490'),
};

/**
 * Calcula la posición de una hebra en el parámetro t (0..1).
 * p controla la metamorfosis: hélice -> escalera -> desdoblamiento -> plásmido.
 */
function strandPoint(t, p, side, target) {
  const twist = 1 - smoothstep(0.02, 0.5, p);
  const angle = t * TURNS * Math.PI * 2 * twist + (side === 1 ? Math.PI : 0);
  const y = (t - 0.5) * HELIX_HEIGHT;

  // Las hebras se abren en horizontal y el plano se aplana al separarse.
  const unzip = smoothstep(0.5, 0.74, p);
  const spread = 1 + unzip * 1.2;
  const ladderX = Math.cos(angle) * HELIX_RADIUS * spread;
  const ladderZ = Math.sin(angle) * HELIX_RADIUS * (1 - unzip * 0.45);

  const ringMix = smoothstep(0.74, 0.97, p);
  const ringAngle = t * Math.PI * 2;
  const coilAngle = t * TURNS * Math.PI * 2 + (side === 1 ? Math.PI : 0);
  const coilRadius = RING_RADIUS + RING_TUBE * Math.cos(coilAngle);
  const ringX = coilRadius * Math.cos(ringAngle);
  const ringY = RING_TUBE * Math.sin(coilAngle);
  const ringZ = coilRadius * Math.sin(ringAngle);

  target.x = ladderX + (ringX - ladderX) * ringMix;
  target.y = y + (ringY - y) * ringMix;
  target.z = ladderZ + (ringZ - ladderZ) * ringMix;
  return target;
}

function makeGlowTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) return null;

  const gradient = context.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.22, 'rgba(255,255,255,0.95)');
  gradient.addColorStop(0.5, 'rgba(255,255,255,0.38)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function makePointsMaterial(texture, pixelRatio, opacity) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTex: { value: texture },
      uPixelRatio: { value: pixelRatio },
      uOpacity: { value: opacity },
    },
    vertexShader: `
      attribute float aSize;
      attribute vec3 aColor;
      uniform float uPixelRatio;
      varying vec3 vColor;
      void main() {
        vColor = aColor;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uPixelRatio * (72.0 / max(0.001, -mvPosition.z));
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform sampler2D uTex;
      uniform float uOpacity;
      varying vec3 vColor;
      void main() {
        vec4 sprite = texture2D(uTex, gl_PointCoord);
        float alpha = sprite.a * uOpacity;
        if (alpha < 0.012) discard;
        gl_FragColor = vec4(vColor, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
}

function makeStrandGeometry(side) {
  const positions = new Float32Array(SAMPLES * 3);
  const colors = new Float32Array(SAMPLES * 3);
  const sizes = new Float32Array(SAMPLES);

  const base = side === 0 ? PALETTE.navy : PALETTE.accent;
  const bright = side === 0 ? PALETTE.navySoft : PALETTE.navyMid;

  for (let i = 0; i < SAMPLES; i += 1) {
    const tint = base.clone().lerp(bright, Math.random() * 0.65);
    if (Math.random() > 0.88) tint.lerp(PALETTE.ink2, 0.7);
    colors[i * 3] = tint.r;
    colors[i * 3 + 1] = tint.g;
    colors[i * 3 + 2] = tint.b;
    sizes[i] = 0.72 + Math.random() * 0.72;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  return geometry;
}

function makeDustGeometry(count) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = -12 + Math.random() * 15;

    const tint = PALETTE.ink2.clone().lerp(
      Math.random() > 0.5 ? PALETTE.navy : PALETTE.accent,
      Math.random() * 0.5
    );
    colors[i * 3] = tint.r;
    colors[i * 3 + 1] = tint.g;
    colors[i * 3 + 2] = tint.b;
    sizes[i] = 0.18 + Math.random() * 0.55;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  return geometry;
}

export default function DnaScene({
  progressRef = null,
  className = '',
  label = 'ADN 3D',
  zoom = 1,
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = mount.clientWidth || 1;
    let height = mount.clientHeight || 1;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch (error) {
      mount.setAttribute('data-webgl', 'unsupported');
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 15.6 * zoom);
    camera.lookAt(0, 0, 0);

    const group = new THREE.Group();
    scene.add(group);

    const glowTexture = makeGlowTexture();
    const pixelRatio = renderer.getPixelRatio();

    const strandMaterial = makePointsMaterial(glowTexture, pixelRatio, 1);
    const dustMaterial = makePointsMaterial(glowTexture, pixelRatio, 0.42);

    const strandA = new THREE.Points(makeStrandGeometry(0), strandMaterial);
    const strandB = new THREE.Points(makeStrandGeometry(1), strandMaterial);
    strandA.frustumCulled = false;
    strandB.frustumCulled = false;
    group.add(strandA, strandB);

    const dust = new THREE.Points(makeDustGeometry(230), dustMaterial);
    dust.frustumCulled = false;
    scene.add(dust);

    const rungGeometry = new THREE.CylinderGeometry(0.028, 0.028, 1, 6, 1, true);
    const rungMaterial = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const rungs = new THREE.InstancedMesh(rungGeometry, rungMaterial, PAIRS);
    rungs.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    rungs.frustumCulled = false;
    group.add(rungs);

    const rungColor = new THREE.Color();
    for (let i = 0; i < PAIRS; i += 1) {
      rungColor.copy(PALETTE.navy).lerp(PALETTE.accent, i / (PAIRS - 1));
      rungColor.lerp(PALETTE.ink2, 0.16);
      rungs.setColorAt(i, rungColor);
    }
    if (rungs.instanceColor) rungs.instanceColor.needsUpdate = true;

    const pointA = new THREE.Vector3();
    const pointB = new THREE.Vector3();
    const midpoint = new THREE.Vector3();
    const direction = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    const dummy = new THREE.Object3D();

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    let currentProgress = 0;
    let visible = true;
    let frame = 0;
    let lastTime = 0;

    const updateScene = (p, time) => {
      const positionsA = strandA.geometry.attributes.position.array;
      const positionsB = strandB.geometry.attributes.position.array;

      for (let i = 0; i < SAMPLES; i += 1) {
        const t = i / (SAMPLES - 1);
        strandPoint(t, p, 0, pointA);
        strandPoint(t, p, 1, pointB);

        positionsA[i * 3] = pointA.x;
        positionsA[i * 3 + 1] = pointA.y;
        positionsA[i * 3 + 2] = pointA.z;

        positionsB[i * 3] = pointB.x;
        positionsB[i * 3 + 1] = pointB.y;
        positionsB[i * 3 + 2] = pointB.z;
      }
      strandA.geometry.attributes.position.needsUpdate = true;
      strandB.geometry.attributes.position.needsUpdate = true;

      const rungFade = 1 - smoothstep(0.44, 0.62, p);
      rungMaterial.opacity = 0.78 * rungFade;
      rungs.visible = rungFade > 0.02;

      if (rungs.visible) {
        for (let i = 0; i < PAIRS; i += 1) {
          const t = (i + 0.5) / PAIRS;
          strandPoint(t, p, 0, pointA);
          strandPoint(t, p, 1, pointB);

          midpoint.copy(pointA).add(pointB).multiplyScalar(0.5);
          direction.copy(pointB).sub(pointA);
          const length = direction.length();

          if (length < 0.0001) {
            dummy.scale.set(0, 0, 0);
          } else {
            direction.normalize();
            dummy.position.copy(midpoint);
            dummy.quaternion.setFromUnitVectors(up, direction);
            dummy.scale.set(1, length, 1);
          }
          dummy.updateMatrix();
          rungs.setMatrixAt(i, dummy.matrix);
        }
        rungs.instanceMatrix.needsUpdate = true;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      const spin = time * 0.16 * (1 - smoothstep(0, 0.45, p));
      const ringSpin = time * 0.24 * smoothstep(0.82, 1, p);
      const ringTilt = -1.24 * smoothstep(0.82, 1, p);

      group.rotation.y = spin + ringSpin + pointer.x * 0.26;
      group.rotation.x = ringTilt + pointer.y * 0.13 + Math.sin(time * 0.32) * 0.025;
      group.position.y = Math.sin(time * 0.55) * 0.07 * (1 - p);

      dust.rotation.y = time * 0.014;
      dust.rotation.x = Math.sin(time * 0.06) * 0.03;
    };

    const resize = () => {
      width = mount.clientWidth || 1;
      height = mount.clientHeight || 1;
      const aspect = width / height;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      camera.aspect = aspect;
      const baseZ = aspect < 0.72 ? 22.5 : aspect < 1 ? 19 : 15.6;
      camera.position.z = baseZ * zoom;
      camera.updateProjectionMatrix();
      strandMaterial.uniforms.uPixelRatio.value = renderer.getPixelRatio();
      dustMaterial.uniforms.uPixelRatio.value = renderer.getPixelRatio();
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (resizeObserver) resizeObserver.observe(mount);
    window.addEventListener('resize', resize);

    const handlePointerMove = (event) => {
      pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                visible = entry.isIntersecting;
              });
            },
            { rootMargin: '160px' }
          )
        : null;
    if (intersectionObserver) intersectionObserver.observe(mount);

    const tick = (now) => {
      frame = window.requestAnimationFrame(tick);
      if (!visible || document.hidden) {
        lastTime = now;
        return;
      }

      const time = prefersReduced ? 0 : now / 1000;
      const targetProgress = progressRef ? clamp(progressRef.current || 0, 0, 1) : 0;
      const delta = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;

      const easing = prefersReduced ? 1 : Math.min(1, delta * 6.5);
      currentProgress += (targetProgress - currentProgress) * easing;

      updateScene(currentProgress, time);
      renderer.render(scene, camera);
    };

    resize();
    updateScene(0, 0);
    renderer.render(scene, camera);
    frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();

      scene.remove(dust, strandA, strandB, rungs);
      strandA.geometry.dispose();
      strandB.geometry.dispose();
      dust.geometry.dispose();
      rungGeometry.dispose();
      rungMaterial.dispose();
      strandMaterial.dispose();
      dustMaterial.dispose();
      if (glowTexture) glowTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [progressRef, zoom]);

  return (
    <div
      ref={mountRef}
      className={`dna-canvas ${className}`.trim()}
      role="img"
      aria-label={label}
    />
  );
}
