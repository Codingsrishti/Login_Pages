export const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

export function validateEmail(email) {
  if (!email) return "Email is required";
  if (!emailRegex.test(email)) return "Enter a valid email";
  return "";
}

export function validatePassword(pw) {
  if (!pw) return "Password is required";
  if (pw.length < 8) return "Min 8 characters";
  if (!/[a-z]/.test(pw)) return "Include a lowercase letter";
  if (!/[A-Z]/.test(pw)) return "Include an uppercase letter";
  if (!/[0-9]/.test(pw)) return "Include a number";
  if (!/[!@#$%^&*(),.?\":{}|<>_+\-=]/.test(pw)) return "Include a special character";
  return "";
}