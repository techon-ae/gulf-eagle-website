"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

/*
 * Scroll animations. Mark an element with data-aos="fade-up".
 * AOS watches the DOM itself, so pages opened by client navigation work too.
 * Keep data-aos off elements whose className changes: React would drop AOS's classes.
 */
export function Aos() {
  useEffect(() => {
    // AOS adds classes to elements, so it must wait until React has finished hydrating them.
    const start = () => {
      const init = () => AOS.init({ once: true, duration: 700, offset: 40, easing: "ease-out-cubic" });
      if ("requestIdleCallback" in window) window.requestIdleCallback(init);
      else setTimeout(init, 300);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);
  return null;
}
