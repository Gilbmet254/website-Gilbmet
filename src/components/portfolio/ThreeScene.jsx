import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function ThreeScene() {
  const mountRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Create node network (code cloud)
    const nodes = [];
    const nodeCount = 120;
    const nodeGeometry = new THREE.SphereGeometry(0.08, 8, 8);
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0x2A41FF });
    const nodeMaterialGrey = new THREE.MeshBasicMaterial({ color: 0x0F0F11, transparent: true, opacity: 0.3 });

    for (let i = 0; i < nodeCount; i++) {
      const isAccent = Math.random() > 0.7;
      const mesh = new THREE.Mesh(nodeGeometry, isAccent ? nodeMaterial : nodeMaterialGrey);
      mesh.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 20
      );
      mesh.userData = {
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.005,
          (Math.random() - 0.5) * 0.005,
          (Math.random() - 0.5) * 0.005
        ),
        originalScale: 0.5 + Math.random() * 1.5
      };
      mesh.scale.setScalar(mesh.userData.originalScale);
      scene.add(mesh);
      nodes.push(mesh);
    }

    // Create connections
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x2A41FF,
      transparent: true,
      opacity: 0.06
    });

    const lines = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodes[i].position.distanceTo(nodes[j].position);
        if (dist < 8) {
          const geometry = new THREE.BufferGeometry().setFromPoints([
            nodes[i].position,
            nodes[j].position
          ]);
          const line = new THREE.Line(geometry, lineMaterial);
          line.userData = { i, j };
          scene.add(line);
          lines.push(line);
        }
      }
    }

    const handleMouseMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      // Rotate based on mouse
      scene.rotation.y += (mouseRef.current.x * 0.3 - scene.rotation.y) * 0.02;
      scene.rotation.x += (mouseRef.current.y * 0.15 - scene.rotation.x) * 0.02;

      // Animate nodes
      nodes.forEach(node => {
        node.position.add(node.userData.velocity);
        if (Math.abs(node.position.x) > 20) node.userData.velocity.x *= -1;
        if (Math.abs(node.position.y) > 15) node.userData.velocity.y *= -1;
        if (Math.abs(node.position.z) > 10) node.userData.velocity.z *= -1;
      });

      // Update lines
      lines.forEach(line => {
        const { i, j } = line.userData;
        const positions = line.geometry.attributes.position;
        positions.setXYZ(0, nodes[i].position.x, nodes[i].position.y, nodes[i].position.z);
        positions.setXYZ(1, nodes[j].position.x, nodes[j].position.y, nodes[j].position.z);
        positions.needsUpdate = true;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 pointer-events-none" />;
}