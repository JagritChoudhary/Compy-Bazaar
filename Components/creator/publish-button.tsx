"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PublishButton({ id }: { id: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function publish() {
    setLoading(true);
    setError("");
    const res = await fetch(`/api/creator/components/${id}/publish`, { method: "PATCH" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.message ?? "Cannot publish yet");
    } else {
      router.refresh(); // re-runs the server query, status now PUBLISHED
    }
    setLoading(false);
  }

  return (
    <div>
      <button onClick={publish} disabled={loading} className="rounded bg-green-600 text-white px-3 py-1">
        {loading ? "..." : "Publish"}
      </button>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}