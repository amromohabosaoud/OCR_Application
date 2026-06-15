import { useState, useEffect } from 'react'
import slide1 from '../assets/slide-1.png'
import slide2 from '../assets/slide-2.png'
import slide3 from '../assets/slide-3.png'
import slide4 from '../assets/slide-4.png'
import slide5 from '../assets/slide-5.png'
import slide6 from '../assets/slide-6.png'
import slide7 from '../assets/slide-7.png'
import slide8 from '../assets/slide-8.png'
import slide9 from '../assets/slide-9.png'
import '../styles/Hero.css'

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    slide1,
    slide2,
    slide3,
    slide4,
    slide5,
    slide6,
    slide7,
    slide8,
    slide9,
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 1000000)

    return () => clearInterval(timer)
  }, [slides.length])

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  return (
    <section className="hero-section">
      <div className="carousel-wrapper">
        <button className="carousel-btn prev" onClick={handlePrev}>
          ❮
        </button>

        <div className="carousel-container">
          <div className="carousel-slide">
            <img
              src={slides[currentSlide]}
              alt={`Slide ${currentSlide + 1}`}
              className="slide-image"
            />
          </div>

          <div className="carousel-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <button className="carousel-btn next" onClick={handleNext}>
          ❯
        </button>
      </div>

      <div className="carousel-counter">
        {currentSlide + 1} / {slides.length}
      </div>
    </section>
  )
}
