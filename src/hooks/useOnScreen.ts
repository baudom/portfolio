"use client";

import { RefObject, useEffect, useState } from "react";

export function useOnScreen(
  ref: RefObject<HTMLElement | null>,
  threshold = 0.2,
  triggerOnce = true,
) {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const handleBeforePrint = () => {
      setIntersecting(true);
    };

    window.addEventListener("beforeprint", handleBeforePrint);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          if (triggerOnce && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!triggerOnce) {
          setIntersecting(false);
        }
      },
      {
        threshold,
      },
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      window.removeEventListener("beforeprint", handleBeforePrint);
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, threshold, triggerOnce]);

  return isIntersecting;
}
