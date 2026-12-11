import { useEffect, useRef } from 'react';

export function useScrollReveal() {
  const elementsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.15 });

    // Observe all elements with .reveal class
    const elements = document.querySelectorAll('.reveal:not(.revealed)');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  });

  return elementsRef;
}
