import React from "react";

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-md">
      <div className="mb-6 space-y-1 text-center">
        <h2 className="text-xl font-semibold text-zinc-900">{title}</h2>
        {subtitle && <p className="text-sm text-zinc-600">{subtitle}</p>}
      </div>
      <div className="space-y-4">{children}</div>
      {footer && (
        <div className="mt-6 text-center text-sm text-zinc-600">{footer}</div>
      )}
    </div>
  );
}