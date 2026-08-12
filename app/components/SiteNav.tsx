import "./SiteNav.css";
import { useState } from "react";
import { NavLink, Link } from "react-router";
import { useModalOverlay } from "~/hooks/useModalOverlay";
import { MenuIcon } from "./MenuIcon";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const NAV = [
  { label: "Work", sub: "What I do", to: "/work" },
  { label: "About", sub: "How I think", to: "/about" },
  { label: "Projects", sub: "Things I've built", to: "/projects" },
  { label: "Contact", sub: "Get in touch", to: "/contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { overlayRef, triggerRef } = useModalOverlay(
    open,
    () => setOpen(false),
    undefined
  );
  const reduce = useReducedMotion();

  const dur = reduce ? 0 : 0.28;
  const ease = [0.2, 0, 0, 1] as const;

  return (
    <header className='topbar band'>
      <Link className='brand' to='/'>
        Ernest Wiafe Annor
      </Link>

      <button
        type='button'
        className='nav-toggle'
        ref={triggerRef}
        aria-expanded={open}
        aria-controls='primary-nav-overlay'
        onClick={() => setOpen((v) => !v)}
      >
        <MenuIcon open={open} />
        <span className='nav-toggle-label'>
          <AnimatePresence mode='wait' initial={false}>
            <motion.span
              key={open ? "close" : "menu"}
              initial={{ opacity: 0, y: reduce ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -6 }}
              transition={{ duration: reduce ? 0 : 0.2 }}
            >
              {open ? "Close" : "Menu"}
            </motion.span>
          </AnimatePresence>
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className='nav-overlay'
            id='primary-nav-overlay'
            role='dialog'
            aria-modal='true'
            aria-label='Site navigation'
            ref={overlayRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: dur, ease }}
          >
            <nav
              className='nav-columns'
              aria-label='Primary'
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {NAV.map((item, i) => {
                const num = String(i + 1).padStart(2, "0");
                const dimmed = hoveredIndex !== null && hoveredIndex !== i;
                return (
                  <motion.div
                    key={item.to}
                    className='nav-col'
                    data-dimmed={dimmed}
                    initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: reduce ? 0 : 0.32,
                      ease,
                      delay: reduce ? 0 : 0.06 + i * 0.06,
                    }}
                    onMouseEnter={() => setHoveredIndex(i)}
                  >
                    <NavLink
                      to={item.to}
                      className={({ isActive }) =>
                        ["nav-col-link", isActive ? "is-active" : ""]
                          .filter(Boolean)
                          .join(" ")
                      }
                      onClick={() => {
                        setOpen(false);
                        setHoveredIndex(null);
                      }}
                    >
                      <span className='nav-col-row'>
                        <span className='nav-col-num'>{num}</span>
                        <span className='nav-col-label'>{item.label}</span>
                      </span>
                      <span className='nav-col-sub'>{item.sub}</span>
                    </NavLink>
                  </motion.div>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
