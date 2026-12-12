import { lazy, Suspense, useEffect, useRef, useState } from "react";

const HeroScene = lazy(() => import("./HeroScene"));

const HeroSceneLoader = () => {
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
      { rootMargin: "160px" },
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef} className="hero-scene-host" aria-hidden="true">
      {mounted && (
        <Suspense fallback={null}>
          <HeroScene active={active} />
        </Suspense>
      )}
    </div>
  );
};

export default HeroSceneLoader;
