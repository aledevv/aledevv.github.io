"use client";

import { useEffect, useRef, useState } from "react";
import { EnvelopeSimpleIcon, FolderIcon, HouseIcon } from "@phosphor-icons/react/dist/ssr";
import { DATA } from "@/data/resume";

const ENTRIES = [
  { id: "hero", label: "Home", icon: HouseIcon },
  { id: "projects", label: "Projects", icon: FolderIcon },
  { id: "contact", label: "Contact", icon: EnvelopeSimpleIcon },
];

/** Moves the bubble under the active entry, shrinks the bar while scrolling down. Returns the cleanup. */
function startDock(dock: HTMLElement, setActive: (id: string) => void) {
  const nav = dock.querySelector<HTMLElement>(".dock-nav")!;
  const bubble = dock.querySelector<HTMLElement>(".dock-bubble")!;
  const off = new AbortController();
  const { signal } = off;
  let last = window.scrollY;
  let travelling: ReturnType<typeof setTimeout> | undefined; // set while the page scrolls by itself
  let tapped = false; // the tapped entry stays lit on the way there

  function moveBubble() {
    const entry = nav.querySelector<HTMLElement>("a[aria-current]");
    if (!entry?.offsetWidth) return bubble.classList.remove("shown");
    bubble.style.width = `${entry.offsetWidth}px`;
    bubble.style.transform = `translateX(${entry.offsetLeft}px)`;
    bubble.classList.add("shown");
  }

  function findSection() {
    const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    const passed = ENTRIES.filter(({ id }) => {
      const top = document.getElementById(id)?.getBoundingClientRect().top;
      return top !== undefined && top <= window.innerHeight * 0.4;
    });
    setActive((atEnd ? ENTRIES : passed).at(-1)?.id ?? ENTRIES[0].id);
  }

  function arrive() {
    clearTimeout(travelling);
    travelling = undefined;
    tapped = false;
    last = window.scrollY;
    findSection();
  }

  // After a tap, or a reload further down the page: keep the bar as it is until the page stops
  function travel() {
    clearTimeout(travelling);
    travelling = setTimeout(arrive, 1000); // in case "scrollend" never comes
  }

  const watcher = new MutationObserver(moveBubble);
  watcher.observe(nav, { subtree: true, attributes: true, attributeFilter: ["aria-current"] });
  window.addEventListener("resize", () => { findSection(); moveBubble(); }, { signal });
  window.addEventListener("load", moveBubble, { signal });
  // The padding changes with the height, so line the bubble up again at the end
  nav.addEventListener("transitionend", (e) => { if (e.target === nav) moveBubble(); }, { signal });
  nav.addEventListener("click", (e) => {
    const entry = (e.target as Element).closest("a");
    if (!entry) return;
    dock.classList.remove("compact");
    tapped = true;
    setActive(entry.hash.slice(1));
    travel();
  }, { signal });
  window.addEventListener("scroll", () => {
    if (!tapped) findSection();
    if (travelling) return travel();
    const y = window.scrollY;
    const d = y - last;
    if (Math.abs(d) < 6) return; // ignore the finger's tremble
    dock.classList.toggle("compact", d > 0 && y > 80);
    moveBubble(); // with reduced motion no transition ends
    last = y;
  }, { passive: true, signal });
  // The person takes over
  for (const type of ["wheel", "touchmove"]) window.addEventListener(type, () => { if (travelling) arrive(); }, { passive: true, signal });
  window.addEventListener("scrollend", () => { if (travelling) arrive(); }, { signal });
  requestAnimationFrame(() => { findSection(); moveBubble(); });
  travel();

  return () => { off.abort(); watcher.disconnect(); clearTimeout(travelling); };
}

export default function Navbar() {
  const dock = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("hero");

  useEffect(() => startDock(dock.current!, setActive), []);

  return (
    // The class names of .dock and .dock-bubble stay fixed: startDock changes them
    <div className="dock" ref={dock}>
      <nav className="dock-nav" aria-label="Sections">
        <span className="dock-bubble" aria-hidden />
        {ENTRIES.map(({ id, label, icon: Icon }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
            {/* Outline at rest, filled on the active entry */}
            <Icon className="outline-icon" aria-hidden />
            <Icon className="filled-icon" weight="fill" aria-hidden />
            <span>{label}</span>
          </a>
        ))}
      </nav>
      {/* Not a section: a solid button of its own, so it is clear that it does something */}
      {DATA.navbar.map(({ href, label, icon: Icon }) => (
        <a key={href} className="dock-fab" href={href} download aria-label={`Download my ${label}`}>
          <Icon aria-hidden />
          <span>{label}</span>
        </a>
      ))}
    </div>
  );
}
