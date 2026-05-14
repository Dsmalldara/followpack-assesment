import { CheckoutButton } from "./checkout-button";

const inclusions = [
  "Quarterly transmissions, hand-curated",
  "Members-only field archives & datasets",
  "Cancel any cycle. No exit fees.",
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 min-h-screen text-fg">
      <header className="flex items-center justify-between px-6 py-4 sm:px-10 border-b border-rule-soft">
        <div
          className="metadata wash flex items-center gap-3"
          style={{ animationDelay: "60ms" }}
        >
          <span className="text-cyan">▸</span>
          <span className="text-fg">FOLLOWPACK<span className="text-fg-faded">.SYS</span></span>
          <span className="text-fg-faded">v0.99</span>
        </div>
        <div
          className="metadata flex items-center gap-3 wash"
          style={{ animationDelay: "120ms" }}
        >
          <span className="hidden sm:inline">NODE 001</span>
          <span className="hidden sm:inline text-fg-faded">·</span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 bg-cyan rounded-full blink" />
            <span>TEST_NET</span>
          </span>
        </div>
      </header>

      <div className="signal-line wash" style={{ animationDelay: "180ms" }} />

      <main className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-12 px-6 sm:px-10 py-14 sm:py-20 max-w-7xl w-full mx-auto">
        <section className="lg:col-span-7 flex flex-col gap-9">
          <p className="eyebrow rise" style={{ animationDelay: "120ms" }}>
            ▸ INCOMING_TRANSMISSION
          </p>

          <h1
            className="display rise text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.05]"
            style={{ animationDelay: "240ms" }}
          >
            <span className="glitch">join</span>
            <br />
            <span style={{ color: "var(--magenta)" }}>the</span>{" "}
            <span style={{ color: "var(--cyan)" }}>pack</span>
            <span className="cursor-bar blink" style={{ color: "var(--cyan)" }} />
          </h1>

          <p
            className="rise max-w-md text-base leading-[1.55] text-fg-soft"
            style={{ animationDelay: "360ms" }}
          >
            FOLLOWPACK.SYS is a closed-network broadcast for operators who pay
            attention. Subscribe to receive encrypted dispatches, members-only
            archives, and conversations the open net never sees.
          </p>

          <div className="rise pt-2" style={{ animationDelay: "560ms" }}>
            <CheckoutButton />
            <p className="metadata mt-4 text-fg-faded">
              <span className="text-cyan">›</span> Secured by Stripe · billed
              monthly · cancel any cycle
            </p>
          </div>
        </section>

        <section
          className="lg:col-span-5 rise self-start"
          style={{ animationDelay: "440ms" }}
        >
          <div className="panel px-6 py-7">
            <div className="flex items-baseline justify-between border-b border-rule-soft pb-3">
              <span className="metadata text-cyan">PLAN_001</span>
              <span className="metadata flex items-center gap-2">
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full blink"
                  style={{ background: "var(--magenta)" }}
                />
                RECURRING
              </span>
            </div>

            <div className="pt-6 pb-2">
              <p className="metadata mb-3 text-fg-faded">FOUNDING_NODE</p>
              <div className="flex items-end gap-3">
                <span
                  className="display text-[4.5rem] leading-none"
                  style={{
                    color: "var(--cyan)",
                    textShadow: "0 0 28px rgba(0, 240, 255, 0.45)",
                  }}
                >
                  $99
                </span>
                <span className="mono text-xs text-fg-soft pb-3 uppercase tracking-widest">
                  / mo
                </span>
              </div>
              <p className="metadata text-fg-faded mt-2">
                USD · BILLED_MONTHLY · USD_99.00
              </p>
            </div>

            <ol className="mt-6 flex flex-col gap-3 border-t border-rule-soft pt-5">
              {inclusions.map((label, idx) => (
                <li
                  key={idx}
                  className="flex items-baseline gap-3 text-sm leading-snug"
                >
                  <span className="mono text-xs w-7 shrink-0" style={{ color: "var(--magenta)" }}>
                    {String(idx + 1).padStart(2, "0")}
                    <span className="text-fg-faded">/</span>
                  </span>
                  <span className="text-fg-soft">{label}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <div className="signal-line" />

      <footer className="px-6 sm:px-10 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <p className="metadata text-fg-faded">
          <span className="text-cyan">▸</span> TEST_CARD: 4242 4242 4242 4242 ·
          ANY_EXPIRY · ANY_CVC
        </p>
        <p className="metadata text-fg-faded">
          © FOLLOWPACK.SYS · MMXXVI
        </p>
      </footer>
    </div>
  );
}
