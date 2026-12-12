import { lazy, Suspense, useEffect, useRef, useState } from "react";

const SkillsCarousel = lazy(() => import("./SkillsCarousel"));

const SkillsCarouselLoader = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    if (!("IntersectionObserver" in window)) {
      setMounted(true);
      setActive(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setMounted(true);
        setActive(entry.isIntersecting);
      },
      { rootMargin: "180px" },
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="skills-carousel-loader">
      {mounted && (
        <Suspense fallback={<div className="skills-loading">INITIALIZING SKILL MATRIX</div>}>
          <SkillsCarousel active={active} />
        </Suspense>
      )}
    </div>
  );
};

export default SkillsCarouselLoader;
