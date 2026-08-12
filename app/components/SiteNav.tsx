import "./SiteNav.css";
import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router";
import { useModalOverlay } from "~/hooks/useModalOverlay";
import { MenuIcon } from "./MenuIcon";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const NAV = [
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const { overlayRef, triggerRef } = useModalOverlay(
    open,
    () => setOpen(false),
    undefined
  );
  const reduce = useReducedMotion();

  const overlayMotion = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: reduce ? 0 : 0.28, ease: [0.2, 0, 0, 1] as const },
  };

  const navMotion = {
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? 0 : 0.34,
      ease: [0.2, 0, 0, 1] as const,
      delay: reduce ? 0 : 0.06,
    },
  };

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
        {open ? (
          <motion.div
            className='nav-overlay'
            id='primary-nav-overlay'
            role='dialog'
            aria-modal='true'
            aria-label='Site navigation'
            ref={overlayRef}
            {...overlayMotion}
          >
            <motion.nav aria-label='Primary' {...navMotion}>
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    isActive ? "is-active" : undefined
                  }
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
