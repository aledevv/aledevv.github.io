"use client";

import { MoonIcon, SunIcon } from "@phosphor-icons/react/dist/ssr";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { CHOICE_ENDS, sun } from "@/lib/sun";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // A page left open follows the sun too
  useEffect(() => {
    const timer = setInterval(() => {
      if (!(Number(localStorage.getItem(CHOICE_ENDS)) > Date.now())) setTheme(sun(Date.now()).night ? "dark" : "light");
    }, 60_000);
    return () => clearInterval(timer);
  }, [setTheme]);

  function choose() {
    localStorage.setItem(CHOICE_ENDS, String(sun(Date.now()).until));
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }

  return (
    <button
      type="button"
      aria-label="Switch between light and dark"
      className="absolute right-3 top-4 z-20 grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground"
      onClick={choose}
    >
      {/* The icon shows what a tap brings: the moon by day, the sun by night */}
      <MoonIcon className="col-start-1 row-start-1 size-5 transition duration-500 dark:-rotate-90 dark:scale-0" aria-hidden />
      <SunIcon className="col-start-1 row-start-1 size-5 rotate-90 scale-0 transition duration-500 dark:rotate-0 dark:scale-100" aria-hidden />
    </button>
  );
}
