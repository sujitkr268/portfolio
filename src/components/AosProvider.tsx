"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AosProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      AOS.init({
        duration: 750,
        easing: "ease-out-cubic",
        once: true,
        offset: 60,
      });
    });

    return () => cancelAnimationFrame(rafId);
  }, []);

  return <>{children}</>;
}
