import React from "react";
import Button from "../../components/ui/Button.jsx";

export default function Dashboard() {
  const raw = localStorage.getItem("aruba_demo_user");
  const user = raw ? JSON.parse(raw) : { name: "Guest" };
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-zinc-900">Hello, {user.name} 👋</h2>
        <p className="mt-2 text-zinc-700">You have successfully logged in. This is a placeholder dashboard.</p>
        <div className="mt-6 flex gap-3">
          <Button onClick={() => alert("This is a demo.")}>Primary action</Button>
          <Button variant="subtle" onClick={() => alert("Another demo action")}>Secondary</Button>
        </div>
      </div>
    </main>
  );
}