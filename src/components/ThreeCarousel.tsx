import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js'
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js'
import { useReducedMotion } from '@/hooks/useReducedMotion'

const WORDS = [
  'KAHTA', 'ADIYAMAN', 'NEMRUT', 'SEYHAN',
  'HAVAALANI', 'OTOGAR', 'MERKEZ', 'GUNEY',
  '24/7', 'GUVENLi', 'HIZLI', 'RAHAT',
]

export function ThreeCarousel() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const isVisibleRef = useRef(true)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    let width = container.clientWidth
    let height = container.clientHeight
    let animationId: number

    // Scene
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#111111')

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      width / height,
      1,
      3000
    )
    camera.position.set(0, 0, 650)

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.8
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.display = 'block'
    container.appendChild(renderer.domElement)

    // Lights
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.2)
    scene.add(ambientLight)

    const hemiLight = new THREE.HemisphereLight('#ffffff', '#111111', 0.3)
    scene.add(hemiLight)

    const keyLight = new THREE.PointLight('#ffffff', 1.0)
    keyLight.position.set(100, 100, 100)
    scene.add(keyLight)

    const fillLight = new THREE.PointLight('#FFB800', 0.6)
    fillLight.position.set(-100, -50, 50)
    scene.add(fillLight)

    const rimLight = new THREE.PointLight('#4682B4', 0.4)
    rimLight.position.set(0, 100, -100)
    scene.add(rimLight)

    // Materials
    const frontMaterial = new THREE.MeshStandardMaterial({
      color: '#FFB800',
      roughness: 0.3,
      metalness: 0.1,
    })
    const sideMaterial = new THREE.MeshStandardMaterial({
      color: '#1a1a1a',
      roughness: 0.6,
      metalness: 0.1,
    })

    // Group for text meshes
    const group = new THREE.Group()
    scene.add(group)

    const isMobile = window.innerWidth < 768
    const scaleMultiplier = isMobile ? 0.6 : 1.0
    const viewportRadius = Math.min(window.innerWidth, window.innerHeight) * 0.35
    const groupScale = 0.008 * viewportRadius * scaleMultiplier
    group.scale.set(groupScale, groupScale, groupScale)

    // Load font and create text meshes
    const loader = new FontLoader()
    loader.load('/fonts/inter-bold.typeface.json', (font) => {
      const radius = 350
      const wordCount = WORDS.length

      WORDS.forEach((word, index) => {
        const angle = index * ((2 * Math.PI) / wordCount)
        const x = Math.cos(angle) * radius
        const z = Math.sin(angle) * radius

        const geometry = new TextGeometry(word, {
          font: font,
          size: 60,
          depth: 30,
          curveSegments: isMobile ? 8 : 12,
          bevelEnabled: true,
          bevelThickness: 4,
          bevelSize: 3,
          bevelOffset: 0,
          bevelSegments: isMobile ? 2 : 3,
        })

        geometry.computeBoundingBox()
        geometry.center()

        const mesh = new THREE.Mesh(geometry, [frontMaterial, sideMaterial])
        mesh.position.set(x, 0, z)
        mesh.lookAt(0, 0, 0)

        group.add(mesh)
      })
    })

    // Post-processing
    const composer = new EffectComposer(renderer)
    const renderPass = new RenderPass(scene, camera)
    composer.addPass(renderPass)

    const bokehPass = new BokehPass(scene, camera, {
      focus: 1.0,
      aperture: 0.015,
      maxblur: isMobile ? 1.0 : 1.5,
    })
    composer.addPass(bokehPass)

    // Mouse interaction
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.x = (e.touches[0].clientX / window.innerWidth) * 2 - 1
        mouseRef.current.y = -(e.touches[0].clientY / window.innerHeight) * 2 + 1
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('touchmove', handleTouchMove, { passive: true })

    // IntersectionObserver
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting
      },
      { threshold: 0.1 }
    )
    observer.observe(container)

    // Animation loop
    const animate = () => {
      animationId = requestAnimationFrame(animate)

      if (!isVisibleRef.current) return

      if (!prefersReducedMotion) {
        group.rotation.y += 0.005

        const targetTiltX = mouseRef.current.y * 0.1
        const targetTiltY = mouseRef.current.x * 0.1
        group.rotation.x += (targetTiltX - group.rotation.x) * 0.05
        group.rotation.z += (-targetTiltY - group.rotation.z) * 0.05
      }

      composer.render()
    }

    animate()

    // Resize handler
    const handleResize = () => {
      width = container.clientWidth
      height = container.clientHeight

      camera.aspect = width / height
      camera.fov = 2 * Math.atan(height / (2 * 650)) * (180 / Math.PI)
      camera.updateProjectionMatrix()

      renderer.setSize(width, height)
      composer.setSize(width, height)

      if (bokehPass.uniforms) {
        // Update bokeh render targets
      }

      const newIsMobile = window.innerWidth < 768
      const newScaleMultiplier = newIsMobile ? 0.6 : 1.0
      const newViewportRadius = Math.min(window.innerWidth, window.innerHeight) * 0.35
      const newGroupScale = 0.008 * newViewportRadius * newScaleMultiplier
      group.scale.set(newGroupScale, newGroupScale, newGroupScale)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('resize', handleResize)
      observer.disconnect()
      renderer.dispose()
      composer.dispose()
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [prefersReducedMotion])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 1,
      }}
    />
  )
}
