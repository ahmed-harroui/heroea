"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x0a0a0a, 1)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 5

    // Create animated objects
    const objects: THREE.Mesh[] = []

    // Rotating cube
    const cubeGeometry = new THREE.BoxGeometry(1, 1, 1)
    const cubeMaterial = new THREE.MeshPhongMaterial({
      color: 0x00d9ff,
      emissive: 0x00d9ff,
      emissiveIntensity: 0.3,
    })
    const cube = new THREE.Mesh(cubeGeometry, cubeMaterial)
    cube.position.x = -2
    scene.add(cube)
    objects.push(cube)

    // Rotating sphere
    const sphereGeometry = new THREE.SphereGeometry(0.7, 32, 32)
    const sphereMaterial = new THREE.MeshPhongMaterial({
      color: 0xff6b35,
      emissive: 0xff6b35,
      emissiveIntensity: 0.3,
    })
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial)
    sphere.position.x = 2
    scene.add(sphere)
    objects.push(sphere)

    // Rotating torus
    const torusGeometry = new THREE.TorusGeometry(0.6, 0.2, 16, 32)
    const torusMaterial = new THREE.MeshPhongMaterial({
      color: 0x00a8cc,
      emissive: 0x00a8cc,
      emissiveIntensity: 0.3,
    })
    const torus = new THREE.Mesh(torusGeometry, torusMaterial)
    torus.position.z = -1
    scene.add(torus)
    objects.push(torus)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0x00d9ff, 1, 100)
    pointLight1.position.set(5, 5, 5)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0xff6b35, 1, 100)
    pointLight2.position.set(-5, -5, 5)
    scene.add(pointLight2)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      objects.forEach((obj, index) => {
        obj.rotation.x += 0.005 + index * 0.002
        obj.rotation.y += 0.007 + index * 0.002
        obj.rotation.z += 0.003 + index * 0.001
      })

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={containerRef} className="fixed inset-0 -z-10" />
}
