import { lazy, Suspense, useEffect, useRef, useState } from "react";

const SkillsCarousel = lazy(() => import("./SkillsCarousel"));

const SkillsCarouselLoader = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "180px" },
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="skills-carousel-loader">
      <Suspense fallback={<div className="skills-loading">INITIALIZING SKILL MATRIX</div>}>
        <SkillsCarousel active={active} />
      </Suspense>
    </div>
  );
};

export default SkillsCarouselLoader;
