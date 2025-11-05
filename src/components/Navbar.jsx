import React from "react";
import { Link } from "react-router-dom";
import Button from "./ui/Button.jsx";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="rounded-lg bg-orange-600 px-2 py-1 text-xs font-bold uppercase tracking-wider text-white">
            aruba
          </span>
          <span className="text-sm font-semibold text-zinc-800">Networks</span>
        </Link>

        <nav className="flex items-center gap-2">
          <Button as={Link} to="/login" variant="subtle">Login</Button>
          <Button as={Link} to="/signup">Sign up</Button>
        </nav>
      </div>
    </header>
  );
}