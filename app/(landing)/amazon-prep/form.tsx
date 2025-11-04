"use client";
import { useState } from "react";

export default function QuoteForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const res = await fetch("/api/quote", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(formData)),
      headers: { "Content-Type": "application/json" },
    });

    setLoading(false);
    setSuccess(res.ok);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg space-y-4">
      <input name="name" placeholder="Your Name" className="w-full border p-3 rounded-md" required />
      <input name="email" placeholder="Your Email" className="w-full border p-3 rounded-md" required />
      <textarea name="message" placeholder="Describe your needs..." className="w-full border p-3 rounded-md" rows={4} />
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
      >
        {loading ? "Sending..." : "Send Request"}
      </button>
      {success && <p className="text-green-600 text-center">Your request has been sent!</p>}
    </form>
  );
}
