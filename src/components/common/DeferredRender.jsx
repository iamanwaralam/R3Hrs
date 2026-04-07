import { useEffect, useRef, useState } from "react";

export default function DeferredRender({
  children,
  fallback = <div className="section-shell section-shell--tight" aria-hidden="true" />,
  rootMargin = "320px 0px",
  minHeight
}) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const isServer = typeof window === "undefined";

  useEffect(() => {
    if (isVisible || !containerRef.current) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [isVisible, rootMargin]);

  return (
    <div ref={containerRef} style={minHeight ? { minHeight } : undefined}>
      {isServer || isVisible ? children : fallback}
    </div>
  );
}
