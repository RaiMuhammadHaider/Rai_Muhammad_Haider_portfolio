import React, { useEffect, useRef } from "react";
import * as THREE from "three";

// Each variant is a different wireframe shape with its own palette.
const VARIANTS = {
  orb: {
    behaviour: "pointer",
    particles: 220,
    pixelRatio: 2,
    antialias: true,
    fps: 0,
    palette: { core: 0x22d3ee, shell: 0xa78bfa, dots: 0xa5f3fc },
    build(palette) {
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.1, 1),
        new THREE.MeshBasicMaterial({
          color: palette.core,
          wireframe: true,
          transparent: true,
          opacity: 0.9,
        })
      );
      const shell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.55, 0),
        new THREE.MeshBasicMaterial({
          color: palette.shell,
          wireframe: true,
          transparent: true,
          opacity: 0.35,
        })
      );
      return {
        parts: [core, shell],
        update(t) {
          core.rotation.y = -t * 0.6;
          shell.rotation.z = t * 0.2;
        },
      };
    },
  },
  rings: {
    cameraZ: 5.6,
    behaviour: "scroll",
    particles: 120,
    pixelRatio: 1,
    antialias: false,
    fps: 30,
    palette: { core: 0xf472b6, shell: 0x38bdf8, dots: 0xfbcfe8 },
    build(palette) {
      const rings = [0, 1, 2].map((i) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(1.25 + i * 0.22, 0.014, 8, 160),
          new THREE.MeshBasicMaterial({
            color: i === 1 ? palette.shell : palette.core,
            transparent: true,
            opacity: 0.8,
          })
        );
        ring.rotation.set(i * 0.9, i * 0.6, 0);
        return ring;
      });
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.35, 1),
        new THREE.MeshBasicMaterial({ color: palette.core, wireframe: true })
      );
      return {
        parts: [...rings, core],
        update(t) {
          rings.forEach((ring, i) => {
            ring.rotation.z = t * (0.25 + i * 0.12);
          });
          core.rotation.y = t * 0.8;
        },
      };
    },
  },
  torus: {
    cameraZ: 4.6,
    behaviour: "spin",
    particles: 400,
    pixelRatio: 2,
    antialias: true,
    fps: 0,
    palette: { core: 0xa78bfa, shell: 0x22d3ee, dots: 0xddd6fe },
    build(palette) {
      const knot = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.95, 0.3, 160, 20, 2, 3),
        new THREE.MeshBasicMaterial({
          color: palette.core,
          wireframe: true,
          transparent: true,
          opacity: 0.85,
        })
      );
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(1.75, 0.012, 8, 160),
        new THREE.MeshBasicMaterial({
          color: palette.shell,
          transparent: true,
          opacity: 0.5,
        })
      );
      return {
        parts: [knot, halo],
        update(t) {
          knot.rotation.y = t * 0.4;
          knot.rotation.x = t * 0.2;
          halo.rotation.x = Math.PI / 2 + Math.sin(t * 0.5) * 0.3;
        },
      };
    },
  },
  cubes: {
    cameraZ: 5.0,
    behaviour: "float",
    particles: 60,
    pixelRatio: 1,
    antialias: false,
    fps: 24,
    palette: { core: 0x34d399, shell: 0xfbbf24, dots: 0xa7f3d0 },
    build(palette) {
      const inner = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 1.1),
        new THREE.MeshBasicMaterial({
          color: palette.core,
          wireframe: true,
          transparent: true,
          opacity: 0.9,
        })
      );
      const outer = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 1.8, 1.8),
        new THREE.MeshBasicMaterial({
          color: palette.shell,
          wireframe: true,
          transparent: true,
          opacity: 0.3,
        })
      );
      return {
        parts: [inner, outer],
        update(t) {
          inner.rotation.x = t * 0.5;
          inner.rotation.y = t * 0.5;
          outer.rotation.z = -t * 0.3;
          outer.rotation.y = t * 0.2;
        },
      };
    },
  },
  gem: {
    cameraZ: 4.9,
    behaviour: "pulse",
    particles: 180,
    pixelRatio: 1.5,
    antialias: true,
    fps: 0,
    palette: { core: 0xfacc15, shell: 0x60a5fa, dots: 0xfef08a },
    build(palette) {
      const gem = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.1, 0),
        new THREE.MeshBasicMaterial({
          color: palette.core,
          wireframe: true,
          transparent: true,
          opacity: 0.9,
        })
      );
      const frame = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.7, 0),
        new THREE.MeshBasicMaterial({
          color: palette.shell,
          wireframe: true,
          transparent: true,
          opacity: 0.3,
        })
      );
      return {
        parts: [gem, frame],
        update(t) {
          gem.rotation.y = t * 0.45;
          gem.rotation.x = Math.sin(t * 0.4) * 0.3;
          frame.rotation.y = -t * 0.25;
        },
      };
    },
  },
};

// How each shape moves. The pointer and scroll inputs are read in the animation loop.
const BEHAVIOURS = {
  pointer: (group, t, pointer) => {
    group.rotation.y = t * 0.25 + pointer.x * 0.4;
    group.rotation.x = Math.sin(t * 0.3) * 0.2 + pointer.y * 0.3;
  },
  scroll: (group, t, pointer, scrollY) => {
    group.rotation.y = t * 0.1 + scrollY * 0.003;
    group.rotation.x = Math.sin(scrollY * 0.002) * 0.4;
  },
  spin: (group, t) => {
    group.rotation.z = t * 0.9;
    group.rotation.y = t * 0.3;
  },
  float: (group, t) => {
    group.position.y = Math.sin(t * 0.8) * 0.25;
    group.rotation.y = t * 0.15;
  },
  pulse: (group, t, pointer) => {
    group.scale.setScalar(1 + Math.sin(t * 1.6) * 0.08);
    group.rotation.y = t * 0.2 + pointer.x * 0.15;
  },
};

// A wireframe shape with drifting particles. Follows the pointer, pauses off-screen,
// and renders one still frame for reduced motion.
export default function HeroOrb({ variant = "orb" }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const config = VARIANTS[variant] || VARIANTS.orb;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: config.antialias,
        alpha: true,
      });
    } catch (error) {
      // No WebGL support: the page simply shows without the decorative scene.
      return undefined;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = config.cameraZ || 4.2;

    const group = new THREE.Group();
    scene.add(group);
    const shape = config.build(config.palette);
    shape.parts.forEach((part) => group.add(part));

    const count = config.particles;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2 + Math.random() * 0.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    const particleMaterial = new THREE.PointsMaterial({
      color: config.palette.dots,
      size: 0.03,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const behaviour = BEHAVIOURS[config.behaviour] || BEHAVIOURS.pointer;
    const onPointerMove = (event) => {
      const rect = mount.getBoundingClientRect();
      pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (reducedMotion) renderer.render(scene, camera);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    window.addEventListener("pointermove", onPointerMove);

    let visible = true;
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    visibility.observe(mount);

    const clock = new THREE.Clock();
    const frameInterval = config.fps ? 1000 / config.fps : 0;
    let lastFrame = 0;
    let frameId = 0;
    const tick = (now) => {
      frameId = requestAnimationFrame(tick);
      if (!visible) return;
      if (frameInterval && now - lastFrame < frameInterval) return;
      lastFrame = now;
      const t = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;
      behaviour(group, t, pointer, window.scrollY);
      shape.update(t);
      particles.rotation.y = t * 0.05;
      renderer.render(scene, camera);
    };
    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      shape.parts.forEach((part) => {
        part.geometry.dispose();
        part.material.dispose();
      });
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return <div ref={mountRef} className="hero-orb-canvas" />;
}
