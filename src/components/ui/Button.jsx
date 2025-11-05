import React from "react";

export default function Button({
  as: As = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50";
  const styles =
    variant === "primary"
      ? "bg-orange-600 text-white hover:bg-orange-700 focus:ring-orange-500"
      : "bg-zinc-100 text-zinc-900 hover:bg-zinc-200 focus:ring-zinc-400";

  return (
    <As className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </As>
  );
}
