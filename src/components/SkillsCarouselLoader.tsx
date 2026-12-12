import { lazy, Suspense, useEffect, useRef, useState } from "react";

const SkillsCarousel = lazy(() => import("./SkillsCarousel"));

const SkillsCarouselLoader = () => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "180px" },
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="skills-carousel-loader">
      {visible && (
        <Suspense fallback={<div className="skills-loading">INITIALIZING SKILL MATRIX</div>}>
          <SkillsCarousel />
        </Suspense>
      )}
    </div>
  );
};

export default SkillsCarouselLoader;
