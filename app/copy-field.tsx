"use client";

import { useState } from "react";

export function CopyField({
  value,
  mono = false,
  className = "",
}: {
  value: string;
  mono?: boolean;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // Clipboard API can fail in some browsers (e.g. http://); ignore silently.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      title={copied ? "Copied" : "Click to copy"}
      className={`group inline-flex items-center gap-2.5 max-w-full text-left cursor-pointer transition-colors ${className}`}
    >
      <span
        className={`truncate ${mono ? "mono text-xs" : ""}`}
        style={{ maxWidth: "12rem" }}
      >
        {value}
      </span>
      <span
        aria-hidden
        className={`shrink-0 inline-flex items-center justify-center w-7 h-7 border transition-all ${
          copied
            ? "border-magenta text-magenta"
            : "border-rule text-fg-faded group-hover:border-cyan group-hover:text-cyan"
        }`}
        style={
          copied
            ? { boxShadow: "0 0 14px rgba(255, 43, 214, 0.55)" }
            : undefined
        }
      >
        {copied ? (
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8.5l3 3 7-7" />
          </svg>
        ) : (
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="5" y="5" width="9" height="9" rx="1.2" />
            <path d="M11 5V3.2A1.2 1.2 0 0 0 9.8 2H3.2A1.2 1.2 0 0 0 2 3.2v6.6A1.2 1.2 0 0 0 3.2 11H5" />
          </svg>
        )}
      </span>
    </button>
  );
}
