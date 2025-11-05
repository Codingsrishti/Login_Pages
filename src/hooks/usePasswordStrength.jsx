export default function usePasswordStrength(value) {
  let score = 0;
  if (!value) {
    return {
      score,
      label: "Password strength: empty",
      color: "bg-zinc-300",
      textColor: "text-zinc-500",
    };
  }
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value)) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[!@#$%^&*(),.?":{}|<>_+\-=]/.test(value)) score++;

  const map = [
    { label: "Very weak", color: "bg-red-400", textColor: "text-red-600" },
    { label: "Weak",      color: "bg-orange-400", textColor: "text-orange-600" },
    { label: "Fair",      color: "bg-yellow-400", textColor: "text-yellow-700" },
    { label: "Good",      color: "bg-lime-500",   textColor: "text-lime-700" },
    { label: "Strong",    color: "bg-green-600",  textColor: "text-green-700" },
  ];
  return { score, ...map[score] };
}