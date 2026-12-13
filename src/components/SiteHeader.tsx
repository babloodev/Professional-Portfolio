import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { BrandLockup } from "@/components/brand/BrandMark";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { NAV_ITEMS, NAV_PARENT, SECTION_IDS } from "@/data/nav";
import { scrollToId, useScrollSpy } from "@/hooks/use-scroll-spy";
import { spring, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  onOpenPilot: () => void;
}

export function SiteHeader({ onOpenPilot }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { active: section, hold } = useScrollSpy(SECTION_IDS);
  const active = section ? (NAV_PARENT[section] ?? section) : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    hold(id === "top" ? null : id);
    setMenuOpen(false);
    // Let the mobile sheet close before scrolling so focus return does not cancel the scroll.
    window.setTimeout(() => scrollToId(id), menuOpen ? 180 : 0);
  };

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:px-4"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease }}
    >
      <div
        className={cn(
          "glass flex w-full items-center justify-between gap-3 rounded-2xl px-3 transition-[max-width,height,background-color,box-shadow] duration-500",
          scrolled ? "h-14 max-w-5xl" : "h-16 max-w-6xl",
          !scrolled && "lg:bg-transparent lg:shadow-none lg:border-transparent lg:backdrop-blur-none lg:before:opacity-0 dark:lg:bg-transparent"
        )}
        data-scrolled={scrolled}
      >
        <a
          href="#top"
          onClick={go("top")}
          aria-label="Babloo, back to top"
          className="group rounded-xl px-1.5 py-1 outline-none transition-transform duration-300 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-primary"
        >
          <BrandLockup />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <LayoutGroup id="desktop-nav">
            <ul className="relative flex items-center gap-0.5" onMouseLeave={() => setHovered(null)}>
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                const isHover = hovered === item.id;
                return (
                  <li key={item.id} className="relative">
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      onMouseEnter={() => setHovered(item.id)}
                      onFocus={() => setHovered(item.id)}
                      onBlur={() => setHovered(null)}
                      aria-current={isActive ? "location" : undefined}
                      data-active={isActive || undefined}
                      className={cn(
                        "relative z-10 block rounded-full px-3.5 py-1.5 text-sm font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary",
                        isActive ? "text-foreground" : "text-foreground/70 hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </a>
                    {isHover && !isActive && (
                      <motion.span
                        layoutId="nav-hover"
                        className="glass-pill absolute inset-0 rounded-full"
                        transition={spring}
                        aria-hidden
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="glass-pill--active absolute inset-0 rounded-full"
                        transition={spring}
                        aria-hidden
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>
        </nav>

        <div className="flex items-center gap-1.5">
          <motion.button
            type="button"
            onClick={onOpenPilot}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_6px_20px_-8px_rgba(14,165,233,0.8)] outline-none transition-shadow hover:shadow-[0_8px_26px_-8px_rgba(14,165,233,0.95)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:inline-flex"
          >
            Start a pilot
            <ArrowRight className="h-4 w-4" aria-hidden />
          </motion.button>
          <ThemeSwitcher />
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="tap-press inline-flex h-11 w-11 items-center justify-center rounded-full outline-none transition-colors hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-primary lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" aria-hidden />
              </button>
            </Dialog.Trigger>
            <AnimatePresence>
              {menuOpen && (
                <Dialog.Portal forceMount>
                  <Dialog.Overlay asChild forceMount>
                    <motion.div
                      className="fixed inset-0 z-50 bg-background/60"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  </Dialog.Overlay>
                  <Dialog.Content asChild forceMount aria-describedby={undefined}>
                    <motion.div
                      className="glass fixed inset-x-3 top-3 z-50 rounded-3xl p-4 outline-none"
                      initial={{ opacity: 0, y: -16, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -12, scale: 0.98 }}
                      transition={{ duration: 0.22, ease }}
                    >
                      <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                      <div className="flex items-center justify-between">
                        <a href="#top" onClick={go("top")} className="rounded-xl px-1.5 py-1 outline-none focus-visible:ring-2 focus-visible:ring-primary">
                          <BrandLockup />
                        </a>
                        <Dialog.Close asChild>
                          <button
                            type="button"
                            className="tap-press inline-flex h-11 w-11 items-center justify-center rounded-full outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-primary"
                            aria-label="Close menu"
                          >
                            <X className="h-5 w-5" aria-hidden />
                          </button>
                        </Dialog.Close>
                      </div>
                      <nav aria-label="Mobile">
                        <motion.ul
                          className="mt-3 grid gap-1"
                          initial="hidden"
                          animate="show"
                          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }}
                        >
                          {NAV_ITEMS.map((item) => {
                            const isActive = active === item.id;
                            return (
                              <motion.li
                                key={item.id}
                                variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0 } }}
                              >
                                <a
                                  href={`#${item.id}`}
                                  onClick={go(item.id)}
                                  aria-current={isActive ? "location" : undefined}
                                  className={cn(
                                    "btn-press flex min-h-12 items-center justify-between rounded-2xl px-4 py-3 text-lg font-medium outline-none transition-[transform,background-color] duration-150 active:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-primary",
                                    isActive ? "glass-pill--active text-foreground" : "text-foreground/80 hover:bg-foreground/5"
                                  )}
                                >
                                  {item.label}
                                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" aria-hidden />}
                                </a>
                              </motion.li>
                            );
                          })}
                        </motion.ul>
                      </nav>
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          onOpenPilot();
                        }}
                        className="btn-press mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl transition-transform duration-150 bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-3 font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      >
                        Start a pilot
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </button>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              )}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </div>
    </motion.header>
  );
}
