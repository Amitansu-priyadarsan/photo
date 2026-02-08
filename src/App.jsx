import { useState, useEffect, useRef } from 'react'
import './App.css'
import photo1 from './assets/photo1.jpg'
import photo2 from './assets/photo2.jpg'
// Timeline photos
import firstPhoto from './assets/firstphoto.JPG'
import firstAnniversary1 from './assets/first_anniversary.jpg'
import bestPhoto from './assets/bestphoto.jpg'
import latestPhoto from './assets/latest_photo.jpg'

// Floating Hearts Component
function FloatingHearts() {
  const hearts = ['❤️', '💕', '💗', '💖', '💘', '💝', '🩷', '🤍']
  const [floatingHearts, setFloatingHearts] = useState([])

  useEffect(() => {
    const createHeart = () => {
      const heart = {
        id: Date.now() + Math.random(),
        emoji: hearts[Math.floor(Math.random() * hearts.length)],
        left: Math.random() * 100,
        animationDuration: 6 + Math.random() * 6,
        size: 15 + Math.random() * 25,
        delay: Math.random() * 2
      }
      setFloatingHearts(prev => [...prev, heart])

      setTimeout(() => {
        setFloatingHearts(prev => prev.filter(h => h.id !== heart.id))
      }, (heart.animationDuration + heart.delay) * 1000)
    }

    const interval = setInterval(createHeart, 800)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="hearts-container">
      {floatingHearts.map(heart => (
        <span
          key={heart.id}
          className="heart"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.animationDuration}s`,
            animationDelay: `${heart.delay}s`
          }}
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  )
}

// Stars Background Component
function StarsBackground() {
  const stars = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 3,
    size: 2 + Math.random() * 3
  }))

  return (
    <div className="stars">
      {stars.map(star => (
        <div
          key={star.id}
          className="star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            animationDelay: `${star.delay}s`,
            width: `${star.size}px`,
            height: `${star.size}px`
          }}
        />
      ))}
    </div>
  )
}

// Back Button Component
function BackButton({ onClick }) {
  return (
    <button className="back-btn" onClick={onClick}>
      ← Back
    </button>
  )
}

// Lock Screen Component
function LockScreen({ onUnlock }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isShaking, setIsShaking] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const normalizedPassword = password.trim().toUpperCase().replace(/\s+/g, ' ')

    if (normalizedPassword === '9 JAN' || normalizedPassword === '9JAN' || normalizedPassword === '9 JANUARY') {
      onUnlock()
    } else {
      setError('Wrong date, my love! 💔 Try again...')
      setIsShaking(true)
      setTimeout(() => {
        setIsShaking(false)
        setError('')
      }, 2000)
      setPassword('')
    }
  }

  return (
    <div className="lock-screen">
      <StarsBackground />
      <FloatingHearts />

      <div className={`lock-container ${isShaking ? 'shake' : ''}`}>
        <div className="lock-icon">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        <h1 className="lock-title">Unlock My Heart 💕</h1>
        <p className="lock-subtitle">Enter our special day</p>

        <form onSubmit={handleSubmit} className="password-input-container">
          <p className="password-hint">Hint: OUR DAY ✨</p>

          <input
            type="text"
            className="password-input"
            placeholder="Enter date..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
          />

          {error && <p className="error-message">{error}</p>}

          <button type="submit" className="unlock-btn">
            💖 Unlock 💖
          </button>
        </form>
      </div>
    </div>
  )
}

// Valentine Page Component
function ValentinePage({ onYes, onBack }) {
  const [isRunningAway, setIsRunningAway] = useState(false)
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 })
  const [noButtonText, setNoButtonText] = useState('No')
  const [hoverCount, setHoverCount] = useState(0)
  const containerRef = useRef(null)
  const noButtonRef = useRef(null)
  const resetTimerRef = useRef(null)
  const noTexts = ['No', 'Are you sure?', 'Really?', 'Think again!', 'Please? 🥺', "Don't do this!", 'I will cry! 😢', 'Nooo!', '💔']

  // Function to reset button to original position (next to Yes)
  const resetToOriginal = () => {
    setIsRunningAway(false)
    setNoButtonText('No')
    setHoverCount(0)
  }

  // Function to start the 30 second reset timer
  const startResetTimer = () => {
    // Clear any existing timer
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current)
    }
    // Set new 30 second timer
    resetTimerRef.current = setTimeout(() => {
      resetToOriginal()
    }, 30000) // 30 seconds
  }

  const handleNoHover = () => {
    const newHoverCount = hoverCount + 1
    setHoverCount(newHoverCount)

    // Every 8-12 hovers, give a chance to come back next to Yes (teasing!)
    if (newHoverCount > 0 && newHoverCount % (8 + Math.floor(Math.random() * 5)) === 0) {
      resetToOriginal()
      return
    }

    setIsRunningAway(true)

    // Get viewport dimensions
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight

    // Button dimensions (approximate)
    const buttonWidth = 180
    const buttonHeight = 60

    // Safe margins from edges
    const margin = 30

    // Calculate safe bounds for the button
    const minX = margin
    const maxX = viewportWidth - buttonWidth - margin
    const minY = margin + 80 // Extra space for back button
    const maxY = viewportHeight - buttonHeight - margin

    // Generate random position within bounds
    const randomX = Math.floor(Math.random() * (maxX - minX)) + minX
    const randomY = Math.floor(Math.random() * (maxY - minY)) + minY

    setNoButtonPos({ x: randomX, y: randomY })

    // Update text
    const textIdx = (newHoverCount - 1) % noTexts.length
    setNoButtonText(noTexts[textIdx])

    // Start/restart the reset timer
    startResetTimer()
  }

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current)
      }
    }
  }, [])

  return (
    <div className="valentine-page" ref={containerRef}>
      <BackButton onClick={onBack} />
      <FloatingHearts />

      <div className="valentine-container">
        {/* Photo Frame */}
        <div className="photo-frame">
          <img src={photo1} alt="Our special moment" className="couple-photo" />
          <div className="frame-hearts">
            <span>💕</span>
            <span>💖</span>
            <span>💗</span>
          </div>
        </div>

        <h1 className="valentine-title">Hey Suchu! 🌹</h1>
        <h2 className="valentine-question">Will you be my Valentine? 💝</h2>

        <div className="buttons-container">
          <button className="btn-yes" onClick={onYes}>
            Yes! 💕
          </button>
          <button
            className={`btn-no ${isRunningAway ? 'running-away' : ''}`}
            ref={noButtonRef}
            style={isRunningAway ? {
              position: 'fixed',
              left: `${noButtonPos.x}px`,
              top: `${noButtonPos.y}px`,
            } : {}}
            onMouseEnter={handleNoHover}
            onTouchStart={handleNoHover}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              return false
            }}
            type="button"
          >
            {noButtonText}
          </button>
        </div>
      </div>
    </div>
  )
}


// Confetti Component
function Confetti() {
  const confettiEmojis = ['❤️', '💕', '💖', '💗', '💘', '💝', '🌹', '✨', '🎉', '💐', '🩷', '🤍']
  const [confetti, setConfetti] = useState([])

  useEffect(() => {
    const newConfetti = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      emoji: confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)],
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 3
    }))
    setConfetti(newConfetti)
  }, [])

  return (
    <>
      {confetti.map(item => (
        <span
          key={item.id}
          className="confetti"
          style={{
            left: `${item.left}%`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`
          }}
        >
          {item.emoji}
        </span>
      ))}
    </>
  )
}

// Celebration Page Component
function CelebrationPage({ onBack }) {
  return (
    <div className="celebration-page">
      <BackButton onClick={onBack} />
      <Confetti />
      <FloatingHearts />

      <div className="celebration-container">
        {/* Photo Frame */}
        <div className="celebration-photo-frame">
          <img src={photo2} alt="Us together" className="celebration-photo" />
          <div className="photo-glow"></div>
        </div>

        <h1 className="celebration-title">Yaaaay! 🎉💕</h1>
        <p className="celebration-message">
          Thank You for Being My Valentine<br />
          <span className="years-together">Since 7 Years! 💖</span>
        </p>
        <p className="celebration-submessage">
          Every moment with you has been magical ✨<br />
          Here's to forever, my love! 🌹
        </p>
        <div className="celebration-emojis">
          🧸❤️🧸
        </div>
      </div>
    </div>
  )
}

// Cute Romantic Jokes Data - Best 5 only!
const cuteJokes = [
  {
    setup: "Do you have a map?",
    punchline: "Because I just got lost in your eyes! 😍"
  },
  {
    setup: "Are you a magician?",
    punchline: "Because whenever I look at you, everyone else disappears! ✨"
  },
  {
    setup: "Is your name Google?",
    punchline: "Because you have everything I've been searching for! 💕"
  },
  {
    setup: "Are you a time traveler?",
    punchline: "Because I can see you in my future! ⏰💕"
  },
  {
    setup: "Are you made of copper and tellurium?",
    punchline: "Because you're Cu-Te! 🧪💕"
  }
]

// Jokes Page Component
function JokesPage({ onContinue, onBack }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showPunchline, setShowPunchline] = useState(false)
  const [isFlipping, setIsFlipping] = useState(false)
  const [allJokesDone, setAllJokesDone] = useState(false)

  const currentJoke = cuteJokes[currentIndex]

  const getNextJoke = () => {
    setIsFlipping(true)
    setShowPunchline(false)

    setTimeout(() => {
      if (currentIndex < cuteJokes.length - 1) {
        setCurrentIndex(currentIndex + 1)
      } else {
        // All jokes done, show special message
        setAllJokesDone(true)
      }
      setIsFlipping(false)
    }, 300)
  }

  const revealPunchline = () => {
    setShowPunchline(true)
  }

  return (
    <div className="jokes-page">
      <BackButton onClick={onBack} />
      <FloatingHearts />

      <div className="jokes-container">
        <h1 className="jokes-title">You said YES! 🎉</h1>
        <p className="jokes-subtitle">Here's something to make you smile even more 💕</p>

        {!allJokesDone ? (
          <>
            <div className={`joke-card ${isFlipping ? 'flipping' : ''}`}>
              <div className="joke-emoji">🤭</div>
              <p className="joke-setup">{currentJoke.setup}</p>

              {!showPunchline ? (
                <button className="reveal-btn" onClick={revealPunchline}>
                  Tell me! 🤔
                </button>
              ) : (
                <p className="joke-punchline">{currentJoke.punchline}</p>
              )}
            </div>

            <p className="joke-counter">
              Joke {currentIndex + 1} of {cuteJokes.length} 💕
            </p>

            <div className="jokes-buttons">
              <button className="another-joke-btn" onClick={getNextJoke}>
                Another One! 🎲
              </button>
              <button className="continue-btn" onClick={onContinue}>
                Continue 💕
              </button>
            </div>
          </>
        ) : (
          <div className="jokes-done-card">
            <div className="done-emoji">😄💕</div>
            <p className="odia-message">
              Heigala ete joke! 🤭
            </p>
            <p className="odia-submessage">
              Ebe agaku badhe ba cuttu pie! 🥧💖
            </p>
            <button className="continue-btn big-continue" onClick={onContinue}>
              Let's Go! 💕
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// Timeline Data
const timelineEvents = [
  {
    year: "2019",
    date: "9 January",
    title: "The Beginning 💕",
    description: "The day we started our beautiful journey together",
    image: firstPhoto,
    emoji: "💑"
  },
  {
    year: "2020",
    date: "1st Anniversary",
    title: "One Year of Love 🎂",
    description: "Our first anniversary - 365 days of happiness",
    image: firstAnniversary1,
    emoji: "🎉"
  },
  {
    year: "2021-2023",
    date: "Growing Together",
    title: "Building Memories 📸",
    description: "Years of love, laughter, and beautiful moments",
    image: bestPhoto,
    emoji: "🌹",
    objectFit: "contain"
  },
  {
    year: "2026",
    date: "7 Years Strong",
    title: "Still Going Strong! 💪❤️",
    description: "7 amazing years and counting forever!",
    image: latestPhoto,
    emoji: "👑",
    objectFit: "contain"
  }
]

// Timeline Page Component
function TimelinePage({ onContinue, onBack }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const goToNext = () => {
    if (activeIndex < timelineEvents.length - 1 && !isAnimating) {
      setIsAnimating(true)
      setTimeout(() => {
        setActiveIndex(activeIndex + 1)
        setIsAnimating(false)
      }, 300)
    }
  }

  const goToPrev = () => {
    if (activeIndex > 0 && !isAnimating) {
      setIsAnimating(true)
      setTimeout(() => {
        setActiveIndex(activeIndex - 1)
        setIsAnimating(false)
      }, 300)
    }
  }

  const currentEvent = timelineEvents[activeIndex]
  const isLastEvent = activeIndex === timelineEvents.length - 1

  return (
    <div className="timeline-page">
      <BackButton onClick={onBack} />
      <FloatingHearts />

      <div className="timeline-container">
        <h1 className="timeline-title">Our Love Story 💕</h1>
        <p className="timeline-subtitle">9 Jan 2019 → 7 Years Together</p>

        {/* Timeline Progress */}
        <div className="timeline-progress">
          {timelineEvents.map((event, index) => (
            <div
              key={index}
              className={`progress-dot ${index <= activeIndex ? 'active' : ''} ${index === activeIndex ? 'current' : ''}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className="dot-emoji">{event.emoji}</span>
              <span className="dot-year">{event.year}</span>
            </div>
          ))}
          <div className="progress-line">
            <div
              className="progress-fill"
              style={{ width: `${(activeIndex / (timelineEvents.length - 1)) * 100}%` }}
            />
          </div>
        </div>

        {/* Event Card */}
        <div className={`timeline-card ${isAnimating ? 'animating' : ''}`}>
          <div className="timeline-photo-container">
            <img
              src={currentEvent.image}
              alt={currentEvent.title}
              className="timeline-photo"
              style={currentEvent.objectFit ? { objectFit: currentEvent.objectFit } : {}}
            />
            <div className="photo-overlay">
              <span className="event-emoji">{currentEvent.emoji}</span>
            </div>
          </div>

          <div className="timeline-info">
            <div className="event-year">{currentEvent.year}</div>
            <div className="event-date">{currentEvent.date}</div>
            <h2 className="event-title">{currentEvent.title}</h2>
            <p className="event-description">{currentEvent.description}</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="timeline-nav">
          <button
            className={`nav-btn prev-btn ${activeIndex === 0 ? 'disabled' : ''}`}
            onClick={goToPrev}
            disabled={activeIndex === 0}
          >
            ← Previous
          </button>

          {isLastEvent ? (
            <button className="nav-btn continue-timeline-btn" onClick={onContinue}>
              Continue to Celebration 🎉
            </button>
          ) : (
            <button className="nav-btn next-btn" onClick={goToNext}>
              Next →
            </button>
          )}
        </div>

        <p className="timeline-counter">
          {activeIndex + 1} of {timelineEvents.length} memories 💕
        </p>
      </div>
    </div>
  )
}

// Main App Component
function App() {
  const [currentPage, setCurrentPage] = useState('lock') // 'lock', 'valentine', 'jokes', 'timeline', 'celebration'

  const handleUnlock = () => {
    setCurrentPage('valentine')
  }

  const handleYes = () => {
    setCurrentPage('jokes')
  }

  const handleContinueToTimeline = () => {
    setCurrentPage('timeline')
  }

  const handleContinueToCelebration = () => {
    setCurrentPage('celebration')
  }

  const handleBackToLock = () => {
    setCurrentPage('lock')
  }

  const handleBackToValentine = () => {
    setCurrentPage('valentine')
  }

  const handleBackToJokes = () => {
    setCurrentPage('jokes')
  }

  const handleBackToTimeline = () => {
    setCurrentPage('timeline')
  }

  return (
    <>
      {currentPage === 'lock' && <LockScreen onUnlock={handleUnlock} />}
      {currentPage === 'valentine' && <ValentinePage onYes={handleYes} onBack={handleBackToLock} />}
      {currentPage === 'jokes' && <JokesPage onContinue={handleContinueToTimeline} onBack={handleBackToValentine} />}
      {currentPage === 'timeline' && <TimelinePage onContinue={handleContinueToCelebration} onBack={handleBackToJokes} />}
      {currentPage === 'celebration' && <CelebrationPage onBack={handleBackToTimeline} />}
    </>
  )
}

export default App


