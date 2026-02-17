import { useEffect, useRef } from "react";

export default function useReveal(options = { threshold: 0.12 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          obs.unobserve(el); // une fois visible, on arrête d'observer
        }
      },
      options
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);

  return ref;
}
