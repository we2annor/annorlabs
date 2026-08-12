import "./Btn.css";
import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";

type Base = {
  variant?: "solid" | "ghost";
  icon?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  className?: string;
};

type AsLink = Base & {
  href: string;
  onClick?: never;
  type?: never;
};

type AsButton = Base & {
  href?: never;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  "aria-pressed"?: boolean;
};

export type BtnProps = AsLink | AsButton;

function BtnRing({ reduce }: { reduce: boolean | null }) {
  return (
    <motion.span
      className='btn-ring'
      aria-hidden='true'
      whileHover={reduce ? {} : { x: 4, rotate: 45 }}
      transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
    >
      →
    </motion.span>
  );
}

export function Btn({
  variant = "solid",
  icon = true,
  disabled,
  children,
  className,
  ...rest
}: BtnProps) {
  const reduce = useReducedMotion();
  const cls = ["btn", `btn--${variant}`, className].filter(Boolean).join(" ");

  const inner = (
    <>
      <span className='btn-label'>{children}</span>
      {icon && <BtnRing reduce={reduce} />}
    </>
  );

  if ("href" in rest && rest.href !== undefined) {
    const external = rest.href.startsWith("http");
    return (
      <Link
        to={rest.href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      className={cls}
      disabled={disabled}
      onClick={rest.onClick}
      aria-pressed={rest["aria-pressed"]}
    >
      {inner}
    </button>
  );
}
