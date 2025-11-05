import React, { useState } from "react";
import TextInput from "./TextInput.jsx";
import usePasswordStrength from "../../hooks/usePasswordStrength.jsx";

export default function PasswordInput({ id, label = "Password", value, onChange, error }) {
  const [show, setShow] = useState(false);
  const strength = usePasswordStrength(value);

  return (
    <div className="space-y-1">
      <TextInput
        id={id}
        type={show ? "text" : "password"}
        label={label}
        value={value}
        onChange={onChange}
        error={error}
        rightSlot={
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="rounded-md px-2 text-xs text-zinc-600 hover:text-zinc-900"
          >
            {show ? "Hide" : "Show"}
          </button>
        }
      />
      <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-200">
        <div
          className={`h-full transition-all ${strength.color}`}
          style={{ width: `${(strength.score / 4) * 100}%` }}
        />
      </div>
      <p className={`text-xs ${strength.textColor}`}>{strength.label}</p>
    </div>
  );
}
