"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 border rounded-lg shadow-sm">
      <div className="grid gap-4 md:grid-cols-2">
        <input name="name" required placeholder="Имя" className="border p-2 rounded w-full" />
        <input name="email" type="email" required placeholder="Email" className="border p-2 rounded w-full" />
      </div>
      <input name="company" placeholder="Компания (опционально)" className="border p-2 rounded w-full" />
      <select name="region" className="border p-2 rounded w-full">
        <option>Europe</option>
        <option>United States</option>
        <option>Asia</option>
      </select>
      <textarea name="message" required placeholder="Сообщение" className="border p-2 rounded w-full h-32" />
      <button
        type="submit"
        disabled={status === "loading"}
        className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 w-full"
      >
        {status === "loading" ? "Отправка..." : "Отправить"}
      </button>
      {status === "success" && <p className="text-green-600">✅ Сообщение отправлено!</p>}
      {status === "error" && <p className="text-red-600">❌ Произошла ошибка.</p>}
    </form>
  );
}
