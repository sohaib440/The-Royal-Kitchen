import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import heroBanner from '@/assets/hero-banner.jpg';
import galleryInterior from '@/assets/gallery-interior.jpg';
import galleryFood from '@/assets/gallery-food.jpg';

export default function Hero() {
  const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  const reduceMotion = useReducedMotion();

  const slides = useMemo(
    () => [
      { src: heroBanner, alt: 'Luxury restaurant interior' },
      { src: galleryInterior, alt: 'Fine dining ambiance' },
      { src: galleryFood, alt: 'Signature dish presentation' },
      {
        src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1920&q=80',
        alt: 'Chef plating a fine dining dish',
      },
      {
        src: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=1920&q=80',
        alt: 'Elegant restaurant table setting',
      },
      {
        src: 'https://images.unsplash.com/photo-1529694157872-4e0c0f3b238b?auto=format&fit=crop&w=1920&q=80',
        alt: 'Warm ambient lighting in a luxury dining space',
      },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = (idx: number) => {
    const next = ((idx % slides.length) + slides.length) % slides.length;
    setActive(next);
  };

  const next = () => goTo(active + 1);
  const prev = () => goTo(active - 1);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, slides.length]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Background */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false} mode="wait">
          <motion.img
            key={slides[active].src}
            src={slides[active].src}
            alt={slides[active].alt}
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, ease: 'easeOut' }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/70 via-deep-brown/50 to-deep-brown/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-rose-gold font-sans text-sm sm:text-base tracking-[0.3em] uppercase mb-4">
            Premium Dining Experience
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-cream leading-tight mb-6"
        >
          Experience the Taste of{' '}
          <span className="gradient-text">Royal Dining</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="text-cream/80 text-base sm:text-lg max-w-2xl mx-auto mb-10 font-sans"
        >
          Indulge in a world of exquisite flavors, elegant ambiance, and impeccable service. Where every meal becomes a royal celebration.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button onClick={() => scrollTo('#menu')} className="bg-primary hover:bg-secondary text-primary-foreground px-8 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all hover:shadow-lg">
            View Menu
          </button>
          <button onClick={() => scrollTo('#reservation')} className="border-2 border-rose-gold text-rose-gold hover:bg-rose-gold hover:text-deep-brown px-8 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all">
            Book a Table
          </button>
        </motion.div>
      </div>

      {/* Slider controls */}
      <div className="absolute inset-x-0 bottom-24 z-10 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="hidden sm:inline-flex items-center justify-center h-11 w-11 rounded-full bg-background/20 border border-cream/20 text-cream/90 hover:bg-background/30 transition-colors backdrop-blur"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center justify-center gap-2 flex-1">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === active}
                className={`h-2.5 rounded-full transition-all ${
                  i === active ? 'w-8 bg-rose-gold' : 'w-2.5 bg-cream/40 hover:bg-cream/60'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="hidden sm:inline-flex items-center justify-center h-11 w-11 rounded-full bg-background/20 border border-cream/20 text-cream/90 hover:bg-background/30 transition-colors backdrop-blur"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo('#about')}
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/60 hover:text-cream transition-colors"
      >
        <ChevronDown size={32} />
      </motion.button>
    </section>
  );
}
