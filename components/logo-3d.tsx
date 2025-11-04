"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function Logo3D() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })

    const width = containerRef.current.clientWidth
    const height = containerRef.current.clientHeight

    renderer.setSize(width, height)
    renderer.setPixelRatio(window.devicePixelRatio)
    containerRef.current.appendChild(renderer.domElement)

    camera.position.z = 5

    const canvas = document.createElement("canvas")
    canvas.width = 256
    canvas.height = 256
    const ctx = canvas.getContext("2d")!
    ctx.fillStyle = "#00d4ff"
    ctx.font = "bold 120px Arial"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText("EA", 128, 128)

    const texture = new THREE.CanvasTexture(canvas)
    const geometry = new THREE.BoxGeometry(3, 3, 3)
    const material = new THREE.MeshPhongMaterial({ map: texture })
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0x00d4ff, 1)
    pointLight.position.set(5, 5, 5)
    scene.add(pointLight)

    const pointLight2 = new THREE.PointLight(0xff6b35, 0.8)
    pointLight2.position.set(-5, -5, 5)
    scene.add(pointLight2)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      cube.rotation.x += 0.01
      cube.rotation.y += 0.015
      cube.rotation.z += 0.005

      renderer.render(scene, camera)
    }

    animate()

    // Handle resize
    const handleResize = () => {
      const newWidth = containerRef.current?.clientWidth || width
      const newHeight = containerRef.current?.clientHeight || height
      camera.aspect = newWidth / newHeight
      camera.updateProjectionMatrix()
      renderer.setSize(newWidth, newHeight)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div ref={containerRef} className="w-16 h-16 md:w-20 md:h-20" style={{ borderRadius: "8px", overflow: "hidden" }} />
  )
}
