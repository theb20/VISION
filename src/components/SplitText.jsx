import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SplitText({
  text = '',
  className = '',
  delay = 0,
  duration = 0.05,
  ease = 'back.out',
  splitType = 'chars', // 'chars' | 'words'
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  threshold = 0.1,
  rootMargin = '0px',
  textAlign = 'center',
  onLetterAnimationComplete,
  showCallback = false,
}) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const elements = useMemo(() => {
    if (splitType === 'words') {
      return text.split(' ');
    }
    return text.split('');
  }, [text, splitType]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  useEffect(() => {
    if (!isVisible) return;

    const el = containerRef.current;
    if (!el) return;

    const items = el.querySelectorAll('.split-item');
    
    gsap.fromTo(items, from, {
      ...to,
      duration: duration,
      delay: delay / 1000,
      ease: ease,
      stagger: 0.05,
      onComplete: () => {
        if (showCallback && onLetterAnimationComplete) {
          onLetterAnimationComplete();
        }
      }
    });
  }, [isVisible, duration, delay, ease, from, to, onLetterAnimationComplete, showCallback]);

  return (
    <p
      ref={containerRef}
      className={`split-parent ${className}`}
      style={{ 
        textAlign, 
        overflow: 'hidden', 
        display: 'inline-block',
        whiteSpace: splitType === 'words' ? 'normal' : 'pre-wrap' 
      }}
    >
      {elements.map((item, index) => (
        <span
          key={index}
          className="split-item"
          style={{ display: 'inline-block', willChange: 'transform, opacity' }}
        >
          {item === ' ' ? '\u00A0' : item}
          {splitType === 'words' && index !== elements.length - 1 && '\u00A0'}
        </span>
      ))}
    </p>
  );
}
