import React from "react";
import Button from "../components/ui/Button.jsx";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="mx-auto flex h-[70vh] max-w-5xl flex-col items-center justify-center px-4 text-center">
      <h1 className="text-5xl font-bold tracking-tight text-zinc-900">
        Welcome to Aruba Auth UI
      </h1>
      <p className="mt-3 max-w-xl text-zinc-600 text-lg">
        A clean and modern login & signup experience built using React and Tailwind CSS.
      </p>
      <div className="mt-6 flex gap-4">
        <Button as={Link} to="/signup" className="px-6 py-3 text-base">
          Create Account
        </Button>
        <Button as={Link} to="/login" variant="subtle" className="px-6 py-3 text-base">
          Log In
        </Button>
      </div>
    </main>
  );
}

export default Home;
