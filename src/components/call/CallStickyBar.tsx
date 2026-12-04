"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Mobile-only bottom bar (brief: "sticky bottom CTA bar on mobile after the
 * hero scrolls away"). Hidden at the top, while the #book form is on
 * screen, and near the bottom of the page, so it never covers the form or
 * the final CTA. `inert` while hidden so it can't take keyboard focus.
 */
export function CallStickyBar() {
  const [visible, setVisible] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let bookInView = false;
    const book = document.getElementById("book");
    const io = book
      ? new IntersectionObserver(([e]) => {
          bookInView = e.isIntersecting;
          update();
        })
      : null;
    if (book && io) io.observe(book);
    function update() {
      const nearBottom = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 700;
      setVisible(window.scrollY > 640 && !bookInView && !nearBottom);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (bar.current) bar.current.inert = !visible;
  }, [visible]);

  return (
    <div
      ref={bar}
      data-cta-where="sticky-bar"
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#15181b]/95 px-4 pt-3 backdrop-blur md:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      } transition-transform duration-300`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <a href="#book" className="cta-btn w-full">
        Book my free call
      </a>
    </div>
  );
}
