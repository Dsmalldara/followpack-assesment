"use client";

import { useEffect, useState } from "react";

export function CheckoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    function reset(e: PageTransitionEvent) {
      if (e.persisted) {
        setLoading(false);
        setError(null);
      }
    }
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function start() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? `Checkout failed (${res.status})`);
      }
      const { url } = (await res.json()) as { url: string };
      window.location.href = url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <button
        type="button"
        onClick={start}
        disabled={loading}
        className="btn-membership"
        aria-label="Initiate subscription for $99 per month"
      >
        <span>▸</span>
        <span>{loading ? "OPENING_STRIPE…" : "INITIATE SUBSCRIPTION"}</span>
        <span className="arrow" aria-hidden>
          →
        </span>
      </button>
      {error ? (
        <p className="metadata" role="alert" style={{ color: "var(--danger)" }}>
          ▸ ERR · {error}
        </p>
      ) : null}
    </div>
  );
}
