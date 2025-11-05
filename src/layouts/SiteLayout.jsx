import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

export default function SiteLayout() {
  return (
    <div className="min-h-dvh bg-zinc-50">
      <Navbar />
      <Outlet />
      <footer className="mt-16 border-t bg-white/60">
        <div className="mx-auto max-w-5xl px-4 py-6 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Aruba Networks – Demo UI
        </div>
      </footer>
    </div>
  );
}