"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Cena Three.js do herói: fileiras de painéis-escama sobrepostas,
 * flutuando sobre o Preto Grifo. A rolagem gira o conjunto e o mouse
 * desloca a câmera — sem tocar na imagem do tênis, que é o herói.
 * Com prefers-reduced-motion, renderiza um único quadro estático.
 */
export default function ThreeScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Fileiras de escamas: placas finas sobrepostas, cinza e azul.
    const group = new THREE.Group();
    const grey = new THREE.MeshStandardMaterial({ color: 0xc9ccc8, metalness: 0.55, roughness: 0.35 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x2a333d, metalness: 0.6, roughness: 0.4 });
    const blue = new THREE.MeshStandardMaterial({ color: 0x2f6f9e, metalness: 0.5, roughness: 0.3 });
    const geometry = new THREE.BoxGeometry(1.7, 1.05, 0.07);

    const rows = 5;
    const cols = 7;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const mat = r === 2 && c >= 2 && c <= 4 ? blue : (r + c) % 3 === 0 ? dark : grey;
        const plate = new THREE.Mesh(geometry, mat);
        plate.position.set(
          (c - (cols - 1) / 2) * 1.35 + (r % 2 === 0 ? 0.35 : -0.35),
          (r - (rows - 1) / 2) * 0.95,
          -r * 0.12,
        );
        plate.rotation.set(-0.35, 0.25, -0.08);
        plate.userData.baseY = plate.position.y;
        plate.userData.phase = r * 0.7 + c * 0.4;
        group.add(plate);
      }
    }
    group.rotation.set(0.15, -0.5, 0.06);
    scene.add(group);

    // Poeira/partículas ao redor, para dar profundidade.
    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({ color: 0x8fb8d4, size: 0.045, transparent: true, opacity: 0.7 }),
    );
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(4, 6, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x2f6f9e, 1.2);
    rim.position.set(-5, -2, 3);
    scene.add(rim);

    const resize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let mouseX = 0;
    let mouseY = 0;
    let scrollY = 0;

    const renderFrame = (t: number) => {
      const time = t * 0.001;
      // A rolagem gira o conjunto de escamas; o tempo dá a flutuação.
      group.rotation.y = -0.5 + scrollY * 0.0012;
      group.rotation.x = 0.15 + scrollY * 0.0004;
      group.children.forEach((child) => {
        const plate = child as THREE.Mesh;
        plate.position.y =
          (plate.userData.baseY as number) +
          Math.sin(time * 0.8 + (plate.userData.phase as number)) * 0.08;
      });
      particles.rotation.y = time * 0.02;
      camera.position.x += (mouseX * 0.8 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    if (reduced) {
      renderFrame(0);
    } else {
      const loop = (t: number) => {
        renderFrame(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      window.addEventListener("mousemove", onMouse);
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
      geometry.dispose();
      particleGeo.dispose();
      grey.dispose();
      dark.dispose();
      blue.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    />
  );
}
