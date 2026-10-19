"use client";

import { useState } from "react";

export default function BuyButton({ productId }: { productId: string }) {
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function buy() {
    setLoading(true);
    const res = await fetch("/api/purchases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    setMsg(res.status === 201 ? "Purchased ✅" : res.status === 409 ? "Already purchased" : "Something went wrong");
    setLoading(false);
  }

  return (
    <div>
      <button onClick={buy} disabled={loading} className="w-full rounded bg-black text-white py-2">
        {loading ? "..." : "Buy"}
      </button>
      {msg && <p className="text-xs mt-1">{msg}</p>}
    </div>
  );
}