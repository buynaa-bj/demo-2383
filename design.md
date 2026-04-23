# Vonka Design System

## Brand
- Name: VONKA
- Tagline: монголын №1 байгуулга
- Concept: Immersive 3D cinematic space journey

## Colors
- Background: #000008 (near-black space)
- Deep Blue: #050d2e / #0a1854
- Gold: #c9a227 / #f0c040
- Gold light: #ffe082
- Blue accent: #1a3a8f
- Star white: #e8f0ff
- Atmosphere: rgba(30, 80, 200, 0.3)

## Typography
- Display: "Cinzel" (Google Fonts) — for VONKA title, cinematic feel
- Body/Nav: "Rajdhani" — clean sci-fi feel
- Tagline: "Rajdhani" italic

## Motion
- GSAP ScrollTrigger for all scroll-based animation
- Three.js for 3D scene
- Parallax layers: stars (0.1x), atmosphere (0.3x), clouds (0.5x), globe (1x), city (1.5x)
- Smooth transitions, no hard cuts

## Layout
- Full-screen canvas (100vw x 100vh)
- Floating side nav (right side, vertical)
- Z-layered HTML overlays on top of canvas
- Desktop-first

## 3D Scene
- Cartoon Earth: sphere r=2, blue-green, simplified continents
- Running character: box-rig (head, torso, arms, legs) animated
- Stars: THREE.Points ~2000 stars
- Moon: small sphere r=0.3, glowing, positioned far right
- Space background: gradient mesh, deep blue to black
