import { useState } from 'react'
import { Link } from 'wouter'

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(ellipse at 50% 0%, #050d2e 0%, #000008 60%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Star particles */}
      {Array.from({ length: 80 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            borderRadius: '50%',
            background: '#e8f0ff',
            opacity: 0.2 + Math.random() * 0.6,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `subtlePulse ${2 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}

      {/* Back button */}
      <Link
        href="/"
        style={{
          position: 'absolute',
          top: '2rem',
          left: '2rem',
          fontFamily: 'Rajdhani',
          fontSize: '0.85rem',
          letterSpacing: '0.2em',
          color: 'rgba(201,162,39,0.7)',
          textDecoration: 'none',
          textTransform: 'uppercase',
          transition: 'color 0.3s',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        ← Буцах
      </Link>

      {/* Header */}
      <div className="text-center mb-12">
        <div
          style={{
            fontFamily: 'Cinzel',
            fontSize: 'clamp(0.8rem, 2vw, 1rem)',
            letterSpacing: '0.5em',
            color: '#c9a227',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}
        >
          — Get In Touch
        </div>
        <h1
          style={{
            fontFamily: 'Cinzel',
            fontSize: 'clamp(2.5rem, 8vw, 5rem)',
            fontWeight: 900,
            color: '#f0c040',
            textShadow: '0 0 40px rgba(201,162,39,0.7), 0 0 80px rgba(201,162,39,0.3)',
            letterSpacing: '0.15em',
            marginBottom: '0.5rem',
          }}
        >
          VONKA
        </h1>
        <p
          style={{
            fontFamily: 'Rajdhani',
            fontSize: '1.1rem',
            color: 'rgba(232,240,255,0.55)',
            letterSpacing: '0.2em',
          }}
        >
          Холбоо барих
        </p>
      </div>

      {/* Contact card */}
      <div
        style={{
          width: '100%',
          maxWidth: '560px',
          background: 'linear-gradient(135deg, rgba(5,13,46,0.9), rgba(0,0,8,0.8))',
          border: '1px solid rgba(201,162,39,0.3)',
          borderRadius: '20px',
          padding: '3rem',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 0 60px rgba(201,162,39,0.1), 0 40px 80px rgba(0,0,0,0.5)',
        }}
      >
        {sent ? (
          <div className="text-center py-8">
            <div
              style={{
                fontSize: '3rem',
                marginBottom: '1.5rem',
                color: '#f0c040',
                animation: 'subtlePulse 2s ease-in-out infinite',
              }}
            >
              ✦
            </div>
            <h2
              style={{
                fontFamily: 'Cinzel',
                fontSize: '1.5rem',
                color: '#f0c040',
                marginBottom: '1rem',
              }}
            >
              Илгээгдлээ!
            </h2>
            <p
              style={{
                fontFamily: 'Rajdhani',
                fontSize: '1rem',
                color: 'rgba(232,240,255,0.6)',
                lineHeight: 1.7,
              }}
            >
              Таны мессеж хүлээн авлаа. <br />
              Бид тантай удахгүй холбогдох болно.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {[
              { key: 'name', label: 'Нэр', placeholder: 'Таны нэр', type: 'text' },
              { key: 'email', label: 'Имэйл', placeholder: 'your@email.com', type: 'email' },
            ].map(field => (
              <div key={field.key}>
                <label
                  style={{
                    fontFamily: 'Rajdhani',
                    fontSize: '0.75rem',
                    letterSpacing: '0.3em',
                    color: 'rgba(201,162,39,0.8)',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '0.5rem',
                  }}
                >
                  {field.label}
                </label>
                <input
                  type={field.type}
                  required
                  placeholder={field.placeholder}
                  value={form[field.key as keyof typeof form]}
                  onChange={e => setForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                  style={{
                    width: '100%',
                    background: 'rgba(10,24,84,0.4)',
                    border: '1px solid rgba(201,162,39,0.2)',
                    borderRadius: '8px',
                    padding: '0.85rem 1.2rem',
                    color: '#e8f0ff',
                    fontFamily: 'Rajdhani',
                    fontSize: '1rem',
                    outline: 'none',
                    transition: 'border-color 0.3s',
                  }}
                  onFocus={e => (e.currentTarget.style.borderColor = 'rgba(201,162,39,0.7)')}
                  onBlur={e => (e.currentTarget.style.borderColor = 'rgba(201,162,39,0.2)')}
                />
              </div>
            ))}
            <div>
              <label
                style={{
                  fontFamily: 'Rajdhani',
                  fontSize: '0.75rem',
                  letterSpacing: '0.3em',
                  color: 'rgba(201,162,39,0.8)',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '0.5rem',
                }}
              >
                Мессеж
              </label>
              <textarea
                required
                rows={4}
                placeholder="Таны мессеж..."
                value={form.message}
                onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                style={{
                  width: '100%',
                  background: 'rgba(10,24,84,0.4)',
                  border: '1px solid rgba(201,162,39,0.2)',
                  borderRadius: '8px',
                  padding: '0.85rem 1.2rem',
                  color: '#e8f0ff',
                  fontFamily: 'Rajdhani',
                  fontSize: '1rem',
                  outline: 'none',
                  resize: 'vertical',
                  transition: 'border-color 0.3s',
                }}
                onFocus={e => (e.currentTarget.style.borderColor = 'rgba(201,162,39,0.7)')}
                onBlur={e => (e.currentTarget.style.borderColor = 'rgba(201,162,39,0.2)')}
              />
            </div>
            <button
              type="submit"
              className="contact-btn"
              style={{
                padding: '1rem 2rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
                marginTop: '0.5rem',
                width: '100%',
              }}
            >
              Илгээх
            </button>
          </form>
        )}
      </div>

      {/* Contact info */}
      <div
        className="flex gap-12 mt-10"
        style={{ flexWrap: 'wrap', justifyContent: 'center' }}
      >
        {[
          { label: 'Имэйл', value: 'hello@vonka.mn' },
          { label: 'Утас', value: '+976 9900 0000' },
          { label: 'Хаяг', value: 'Улаанбаатар, Монгол' },
        ].map(info => (
          <div key={info.label} className="text-center">
            <div
              style={{
                fontFamily: 'Rajdhani',
                fontSize: '0.7rem',
                letterSpacing: '0.3em',
                color: '#c9a227',
                textTransform: 'uppercase',
                marginBottom: '0.4rem',
              }}
            >
              {info.label}
            </div>
            <div
              style={{
                fontFamily: 'Rajdhani',
                fontSize: '0.95rem',
                color: 'rgba(232,240,255,0.65)',
              }}
            >
              {info.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
