import { useRef, useState, useEffect, useCallback } from 'react'
import { Scene3D } from '../components/Scene3D'
import { FloatingNav } from '../components/FloatingNav'

const galleryItems = [
  {
    title: 'Digital Innovation',
    desc: 'Тэргүүлэх технологийн шийдлүүд',
    icon: '⚡',
    tag: 'Technology',
  },
  {
    title: 'Creative Strategy',
    desc: 'Бүтээлч стратеги, брэнд хөгжүүлэлт',
    icon: '✦',
    tag: 'Strategy',
  },
  {
    title: 'Global Reach',
    desc: 'Дэлхийн зах зээлд холбогдох',
    icon: '◈',
    tag: 'Global',
  },
  {
    title: 'Data & Analytics',
    desc: 'Өгөгдөлд суурилсан шийдвэр',
    icon: '◉',
    tag: 'Analytics',
  },
  {
    title: 'AI Solutions',
    desc: 'Хиймэл оюун ухааны хэрэглээ',
    icon: '◎',
    tag: 'AI',
  },
  {
    title: 'Future Ready',
    desc: 'Ирээдүйд бэлэн байгууллага',
    icon: '✧',
    tag: 'Vision',
  },
]

const teamMembers = [
  { name: 'Батжаргал Д.', role: 'Гүйцэтгэх захирал', initial: 'Б' },
  { name: 'Оюунчимэг Т.', role: 'Стратегийн захирал', initial: 'О' },
  { name: 'Ганболд Н.', role: 'Технологийн захирал', initial: 'Г' },
  { name: 'Энхтуяа С.', role: 'Бүтээлийн захирал', initial: 'Э' },
]

export function Home() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [navVisible, setNavVisible] = useState(false)
  const [heroVisible, setHeroVisible] = useState(false)
  const speedRef = useRef(0)
  const lastScrollY = useRef(0)
  const lastScrollTime = useRef(Date.now())
  const scrollVelRef = useRef(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    setHeroVisible(true)
    const totalHeight = document.body.scrollHeight - window.innerHeight

    const onScroll = () => {
      const now = Date.now()
      const dt = now - lastScrollTime.current
      const dy = window.scrollY - lastScrollY.current
      scrollVelRef.current = dt > 0 ? Math.abs(dy / dt) : 0
      lastScrollY.current = window.scrollY
      lastScrollTime.current = now

      const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0
      setScrollProgress(Math.min(Math.max(progress, 0), 1))

      const speed = Math.min(scrollVelRef.current * 0.02, 1)
      speedRef.current = speed

      setNavVisible(progress > 0.05)
    }

    // Decay scroll speed
    const decayLoop = () => {
      speedRef.current = Math.max(0, speedRef.current - 0.015)
      rafRef.current = requestAnimationFrame(decayLoop)
    }
    rafRef.current = requestAnimationFrame(decayLoop)

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div className="relative">
      {/* Fixed 3D canvas */}
      <Scene3D scrollProgress={scrollProgress} speedRef={speedRef} />

      {/* Floating nav */}
      <FloatingNav visible={navVisible} />

      {/* === SECTION 1: HERO === */}
      <section
        className="scroll-page relative flex flex-col items-center justify-center"
        style={{ height: '100vh', zIndex: 2 }}
      >
        <div
          className="text-center px-8"
          style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? 'translateY(0)' : 'translateY(40px)',
            transition: 'all 1.2s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          {/* Cinematic title */}
          <div
            style={{
              fontSize: 'clamp(3.5rem, 12vw, 9rem)',
              fontFamily: 'Cinzel, serif',
              fontWeight: 900,
              letterSpacing: '0.2em',
              color: '#f0c040',
              textShadow: '0 0 40px rgba(201,162,39,0.9), 0 0 80px rgba(201,162,39,0.4), 0 0 120px rgba(201,162,39,0.15)',
              lineHeight: 1,
              transition: 'all 1.5s ease',
              opacity: scrollProgress < 0.35 ? 1 - scrollProgress * 2 : 0,
            }}
          >
            VONKA
          </div>

          <div
            className="space-divider"
            style={{
              opacity: scrollProgress < 0.25 ? 1 : 0,
              transition: 'opacity 0.5s ease',
            }}
          />

          <p
            style={{
              fontFamily: 'Rajdhani, sans-serif',
              fontSize: 'clamp(0.9rem, 2.5vw, 1.3rem)',
              letterSpacing: '0.35em',
              color: 'rgba(232,240,255,0.7)',
              textTransform: 'uppercase',
              marginTop: '0.5rem',
              opacity: scrollProgress < 0.25 ? 1 : 0,
              transition: 'opacity 0.5s ease',
              transitionDelay: '0.2s',
            }}
          >
            монголын №1 байгуулга
          </p>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{
            opacity: scrollProgress < 0.05 ? 0.8 : 0,
            transition: 'opacity 0.5s ease',
          }}
        >
          <span
            style={{
              fontFamily: 'Rajdhani',
              fontSize: '0.7rem',
              letterSpacing: '0.3em',
              color: 'rgba(201,162,39,0.7)',
              textTransform: 'uppercase',
            }}
          >
            Scroll
          </span>
          <div className="bounce" style={{ color: '#c9a227', fontSize: '1.2rem' }}>↓</div>
        </div>
      </section>

      {/* === SECTION 2: SPACER (globe appears) === */}
      <section className="scroll-page" style={{ height: '60vh' }} />

      {/* === SECTION 3: ABOUT === */}
      <section
        id="about"
        className="scroll-page relative flex items-center justify-start px-16"
        style={{ height: '100vh', zIndex: 2 }}
      >
        <div
          className="max-w-lg"
          style={{
            background: 'linear-gradient(135deg, rgba(5,13,46,0.85), rgba(0,0,8,0.7))',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(201,162,39,0.25)',
            borderRadius: '16px',
            padding: '2.5rem',
          }}
        >
          <p
            style={{
              fontFamily: 'Rajdhani',
              fontSize: '0.75rem',
              letterSpacing: '0.4em',
              color: '#c9a227',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
            }}
          >
            — About Us
          </p>
          <h2
            style={{
              fontFamily: 'Cinzel',
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              fontWeight: 700,
              color: '#f0c040',
              marginBottom: '1rem',
              lineHeight: 1.2,
            }}
          >
            Манай тухай
          </h2>
          <div className="space-divider" style={{ margin: '1rem 0', width: '40px' }} />
          <p
            style={{
              fontFamily: 'Rajdhani',
              fontSize: '1.05rem',
              lineHeight: 1.8,
              color: 'rgba(232,240,255,0.8)',
              marginBottom: '1.5rem',
            }}
          >
            VONKA нь Монголын хамгийн тэргүүлэх байгуулга бөгөөд
            инноваци, бүтээлч байдал, технологийн хүчийг нэгтгэн
            хэрэглэгчдийн амьдралыг дээшлүүлэхийг эрмэлздэг.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {[
              { num: '10+', label: 'Жилийн туршлага' },
              { num: '500+', label: 'Амжилттай төсөл' },
              { num: '50+', label: 'Мэргэжилтэн' },
              { num: '99%', label: 'Үйлчлүүлэгч сэтгэл ханамж' },
            ].map(stat => (
              <div key={stat.label} className="stat-item">
                <div
                  style={{
                    fontFamily: 'Cinzel',
                    fontSize: '1.6rem',
                    fontWeight: 700,
                    color: '#f0c040',
                  }}
                >
                  {stat.num}
                </div>
                <div
                  style={{
                    fontFamily: 'Rajdhani',
                    fontSize: '0.8rem',
                    color: 'rgba(232,240,255,0.55)',
                    letterSpacing: '0.05em',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === SECTION 4: SERVICES === */}
      <section
        id="services"
        className="scroll-page relative flex items-center justify-end px-16"
        style={{ height: '100vh', zIndex: 2 }}
      >
        <div
          className="max-w-lg"
          style={{
            background: 'linear-gradient(135deg, rgba(5,13,46,0.85), rgba(0,0,8,0.7))',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(201,162,39,0.25)',
            borderRadius: '16px',
            padding: '2.5rem',
          }}
        >
          <p
            style={{
              fontFamily: 'Rajdhani',
              fontSize: '0.75rem',
              letterSpacing: '0.4em',
              color: '#c9a227',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
            }}
          >
            — Services
          </p>
          <h2
            style={{
              fontFamily: 'Cinzel',
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              fontWeight: 700,
              color: '#f0c040',
              marginBottom: '1rem',
              lineHeight: 1.2,
            }}
          >
            Үйлчилгээ
          </h2>
          <div className="space-divider" style={{ margin: '1rem 0', width: '40px' }} />
          <div className="flex flex-col gap-3">
            {[
              { icon: '⚡', title: 'Дижитал Хувиргалт', desc: 'Бизнесийг технологиор хувиргана' },
              { icon: '◈', title: 'Стратеги Зөвлөгөө', desc: 'Бизнесийн стратеги боловсруулна' },
              { icon: '◉', title: 'Бүтээлч Агентлаг', desc: 'Брэнд, маркетинг шийдэл' },
              { icon: '✧', title: 'AI & Технологи', desc: 'Хиймэл оюун ухааны нэвтрүүлэлт' },
            ].map(service => (
              <div
                key={service.title}
                className="gallery-card"
                style={{ borderRadius: '10px', padding: '1rem 1.2rem', display: 'flex', gap: '1rem', alignItems: 'center' }}
              >
                <span style={{ fontSize: '1.4rem', color: '#c9a227', flexShrink: 0 }}>{service.icon}</span>
                <div>
                  <div style={{ fontFamily: 'Cinzel', fontSize: '0.95rem', color: '#f0c040', marginBottom: '0.2rem' }}>
                    {service.title}
                  </div>
                  <div style={{ fontFamily: 'Rajdhani', fontSize: '0.85rem', color: 'rgba(232,240,255,0.6)' }}>
                    {service.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* === SECTION 5: CONTACT FLOAT + SPACER === */}
      <section
        className="scroll-page relative flex items-center justify-center"
        style={{ height: '80vh', zIndex: 2 }}
      >
        {/* Floating contact button in space */}
        <div className="flex flex-col items-center gap-4">
          <div
            style={{
              fontFamily: 'Rajdhani',
              fontSize: '0.75rem',
              letterSpacing: '0.4em',
              color: 'rgba(201,162,39,0.6)',
              textTransform: 'uppercase',
            }}
          >
            — Connect with us
          </div>
          <a
            href="/contact"
            className="contact-btn animate-orbit-glow animate-float"
            style={{
              padding: '1rem 3rem',
              borderRadius: '50px',
              fontSize: '1rem',
              fontFamily: 'Cinzel',
              fontWeight: 700,
              letterSpacing: '0.15em',
              display: 'inline-block',
              textDecoration: 'none',
              textTransform: 'uppercase',
            }}
          >
            Contact
          </a>
          <div
            style={{
              fontFamily: 'Rajdhani',
              fontSize: '0.8rem',
              color: 'rgba(232,240,255,0.35)',
              letterSpacing: '0.1em',
            }}
          >
            Холбоо барих
          </div>
        </div>
      </section>

      {/* === SECTION 6: CINEMATIC TRANSITION === */}
      <section className="scroll-page" style={{ height: '60vh' }} />

      {/* === SECTION 7: PORTFOLIO / GALLERY === */}
      <section
        id="portfolio"
        className="scroll-page relative"
        style={{ minHeight: '100vh', zIndex: 10, paddingTop: '8rem', paddingBottom: '6rem' }}
      >
        {/* City background overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,8,0) 0%, rgba(0,0,8,0.95) 15%, rgba(5,13,46,0.98) 100%)',
            zIndex: -1,
          }}
        />

        {/* City skyline silhouette */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '200px', zIndex: -1 }}>
          <svg viewBox="0 0 1200 200" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
            {/* Buildings silhouette */}
            <rect x="0" y="80" width="60" height="120" fill="#050d2e" opacity="0.9" />
            <rect x="55" y="50" width="40" height="150" fill="#0a1854" opacity="0.8" />
            <rect x="90" y="70" width="50" height="130" fill="#050d2e" opacity="0.9" />
            <rect x="135" y="30" width="35" height="170" fill="#0d2070" opacity="0.7" />
            <rect x="165" y="60" width="55" height="140" fill="#050d2e" opacity="0.9" />
            <rect x="215" y="40" width="30" height="160" fill="#0a1854" opacity="0.8" />
            <rect x="240" y="90" width="70" height="110" fill="#050d2e" opacity="0.9" />
            <rect x="300" y="20" width="45" height="180" fill="#0d2070" opacity="0.7" />
            <rect x="340" y="65" width="60" height="135" fill="#050d2e" opacity="0.9" />
            <rect x="400" y="55" width="40" height="145" fill="#0a1854" opacity="0.8" />
            <rect x="435" y="35" width="50" height="165" fill="#050d2e" opacity="0.9" />
            <rect x="480" y="75" width="65" height="125" fill="#0d2070" opacity="0.7" />
            <rect x="540" y="45" width="35" height="155" fill="#050d2e" opacity="0.9" />
            <rect x="570" y="15" width="55" height="185" fill="#0a1854" opacity="0.8" />
            <rect x="620" y="60" width="45" height="140" fill="#050d2e" opacity="0.9" />
            <rect x="660" y="40" width="70" height="160" fill="#0d2070" opacity="0.7" />
            <rect x="725" y="70" width="40" height="130" fill="#050d2e" opacity="0.9" />
            <rect x="760" y="25" width="50" height="175" fill="#0a1854" opacity="0.8" />
            <rect x="805" y="80" width="60" height="120" fill="#050d2e" opacity="0.9" />
            <rect x="860" y="50" width="35" height="150" fill="#0d2070" opacity="0.7" />
            <rect x="890" y="65" width="55" height="135" fill="#050d2e" opacity="0.9" />
            <rect x="940" y="30" width="45" height="170" fill="#0a1854" opacity="0.8" />
            <rect x="980" y="55" width="70" height="145" fill="#050d2e" opacity="0.9" />
            <rect x="1045" y="40" width="40" height="160" fill="#0d2070" opacity="0.7" />
            <rect x="1080" y="70" width="55" height="130" fill="#050d2e" opacity="0.9" />
            <rect x="1130" y="20" width="70" height="180" fill="#0a1854" opacity="0.8" />
            {/* Building lights */}
            <rect x="60" y="55" width="4" height="4" fill="#c9a227" opacity="0.8" />
            <rect x="140" y="38" width="3" height="3" fill="#c9a227" opacity="0.9" />
            <rect x="308" y="28" width="4" height="4" fill="#f0c040" opacity="0.7" />
            <rect x="576" y="20" width="4" height="4" fill="#c9a227" opacity="0.9" />
            <rect x="667" y="44" width="3" height="3" fill="#f0c040" opacity="0.8" />
            <rect x="765" y="30" width="4" height="4" fill="#c9a227" opacity="0.7" />
            <rect x="948" y="35" width="4" height="4" fill="#f0c040" opacity="0.9" />
          </svg>
        </div>

        <div className="text-center mb-16 px-8">
          <p
            style={{
              fontFamily: 'Rajdhani',
              fontSize: '0.75rem',
              letterSpacing: '0.4em',
              color: '#c9a227',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
            }}
          >
            — Portfolio
          </p>
          <h2
            style={{
              fontFamily: 'Cinzel',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 700,
              color: '#f0c040',
              textShadow: '0 0 30px rgba(201,162,39,0.5)',
            }}
          >
            Манай Ажлууд
          </h2>
          <div className="space-divider" />
          <p
            style={{
              fontFamily: 'Rajdhani',
              fontSize: '1.1rem',
              color: 'rgba(232,240,255,0.6)',
              maxWidth: '500px',
              margin: '0 auto',
              letterSpacing: '0.05em',
            }}
          >
            Олон улсын стандартын бүтээлүүд
          </p>
        </div>

        {/* Gallery grid — billboard style */}
        <div
          className="grid grid-cols-3 gap-6 px-16 max-w-6xl mx-auto"
          style={{ gridTemplateRows: 'auto auto' }}
        >
          {galleryItems.map((item, i) => (
            <div
              key={item.title}
              className="billboard gallery-card"
              style={{
                borderRadius: '12px',
                padding: '2rem',
                minHeight: i === 0 || i === 3 ? '240px' : '200px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Tag */}
              <span
                style={{
                  fontFamily: 'Rajdhani',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  color: '#c9a227',
                  textTransform: 'uppercase',
                  padding: '0.3rem 0.8rem',
                  border: '1px solid rgba(201,162,39,0.4)',
                  borderRadius: '50px',
                  width: 'fit-content',
                }}
              >
                {item.tag}
              </span>

              {/* Icon */}
              <div
                style={{
                  fontSize: '3rem',
                  color: 'rgba(201,162,39,0.3)',
                  position: 'absolute',
                  right: '1.5rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  fontFamily: 'serif',
                }}
              >
                {item.icon}
              </div>

              <div>
                <h3
                  style={{
                    fontFamily: 'Cinzel',
                    fontSize: '1.15rem',
                    color: '#f0c040',
                    marginBottom: '0.5rem',
                    fontWeight: 700,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'Rajdhani',
                    fontSize: '0.9rem',
                    color: 'rgba(232,240,255,0.6)',
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </p>
              </div>

              {/* Floating panel indicator */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '1rem',
                  right: '1rem',
                  width: '24px',
                  height: '24px',
                  border: '1px solid rgba(201,162,39,0.4)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.7rem',
                  color: '#c9a227',
                }}
              >
                →
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === SECTION 8: TEAM === */}
      <section
        id="team"
        className="scroll-page relative py-24"
        style={{ zIndex: 10, background: 'linear-gradient(180deg, rgba(5,13,46,0.95), rgba(0,0,8,0.98))' }}
      >
        <div className="text-center mb-16 px-8">
          <p
            style={{
              fontFamily: 'Rajdhani',
              fontSize: '0.75rem',
              letterSpacing: '0.4em',
              color: '#c9a227',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
            }}
          >
            — Team
          </p>
          <h2
            style={{
              fontFamily: 'Cinzel',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 700,
              color: '#f0c040',
              textShadow: '0 0 30px rgba(201,162,39,0.4)',
            }}
          >
            Манай Баг
          </h2>
          <div className="space-divider" />
        </div>

        <div className="grid grid-cols-4 gap-8 px-16 max-w-5xl mx-auto">
          {teamMembers.map(member => (
            <div
              key={member.name}
              className="gallery-card flex flex-col items-center text-center"
              style={{ borderRadius: '16px', padding: '2rem 1.5rem' }}
            >
              {/* Avatar */}
              <div
                className="animate-orbit-glow"
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #0a1854, #1a3a8f)',
                  border: '2px solid rgba(201,162,39,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.2rem',
                  fontFamily: 'Cinzel',
                  fontSize: '1.8rem',
                  fontWeight: 700,
                  color: '#f0c040',
                }}
              >
                {member.initial}
              </div>
              <div
                style={{
                  fontFamily: 'Cinzel',
                  fontSize: '1rem',
                  color: '#f0e8c0',
                  marginBottom: '0.4rem',
                  fontWeight: 600,
                }}
              >
                {member.name}
              </div>
              <div
                style={{
                  fontFamily: 'Rajdhani',
                  fontSize: '0.8rem',
                  color: 'rgba(232,240,255,0.5)',
                  letterSpacing: '0.08em',
                }}
              >
                {member.role}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === FOOTER === */}
      <footer
        className="scroll-page relative py-16 text-center"
        style={{
          zIndex: 10,
          background: '#000008',
          borderTop: '1px solid rgba(201,162,39,0.15)',
        }}
      >
        <div
          style={{
            fontFamily: 'Cinzel',
            fontSize: '2rem',
            fontWeight: 900,
            color: '#c9a227',
            letterSpacing: '0.3em',
            textShadow: '0 0 20px rgba(201,162,39,0.4)',
            marginBottom: '0.75rem',
          }}
        >
          VONKA
        </div>
        <p
          style={{
            fontFamily: 'Rajdhani',
            fontSize: '0.85rem',
            letterSpacing: '0.3em',
            color: 'rgba(232,240,255,0.35)',
            textTransform: 'uppercase',
          }}
        >
          монголын №1 байгуулга
        </p>
        <div className="space-divider" style={{ marginTop: '2rem' }} />
        <p
          style={{
            fontFamily: 'Rajdhani',
            fontSize: '0.8rem',
            color: 'rgba(232,240,255,0.25)',
            marginTop: '1.5rem',
            letterSpacing: '0.05em',
          }}
        >
          © 2026 VONKA. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
