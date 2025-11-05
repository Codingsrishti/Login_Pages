import React from "react";

export default function TextInput({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  hint,
  rightSlot,
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-zinc-800">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full rounded-xl border bg-white px-3 py-2 text-sm shadow-sm transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200 ${
            error ? "border-red-500" : "border-zinc-300"
          }`}
          aria-invalid={!!error}
          aria-describedby={
            error
              ? `${id}-error`
              : hint
              ? `${id}-hint`
              : undefined
          }
        />
        {rightSlot && (
          <div className="absolute inset-y-0 right-2 flex items-center">
            {rightSlot}
          </div>
        )}
      </div>

      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-zinc-500">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
