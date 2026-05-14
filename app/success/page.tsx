import Link from "next/link";
import { getStripe } from "@/lib/stripe";
import { CopyField } from "../copy-field";

type SearchParams = Promise<{ session_id?: string }>;

function formatAmount(amount: number | null, currency: string | null) {
  if (amount === null || !currency) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
    minimumFractionDigits: 2,
  }).format(amount / 100);
}

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { session_id } = await searchParams;

  let email: string | null = null;
  let amount: number | null = null;
  let currency: string | null = null;
  let status: string = "unknown";
  let lookupError: string | null = null;

  if (session_id) {
    try {
      const session = await getStripe().checkout.sessions.retrieve(session_id);
      email = session.customer_details?.email ?? null;
      amount = session.amount_total ?? null;
      currency = session.currency ?? null;
      status = session.payment_status ?? "unknown";
    } catch (e) {
      lookupError =
        e instanceof Error ? e.message : "Could not look up the session";
    }
  } else {
    lookupError = "No session id was provided.";
  }

  const paid = status === "paid";

  return (
    <div className="flex flex-col flex-1 min-h-screen text-fg">
      <header className="flex items-center justify-between px-6 py-4 sm:px-10 border-b border-rule-soft">
        <div className="metadata flex items-center gap-3">
          <span className="text-cyan">▸</span>
          <span className="text-fg">FOLLOWPACK<span className="text-fg-faded">.SYS</span></span>
          <span className="text-fg-faded">v0.99</span>
        </div>
        <div className="metadata flex items-center gap-3">
          <span>RECEIPT</span>
          <span className="text-fg-faded">·</span>
          <span className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 bg-cyan rounded-full blink" />
            <span>TEST_NET</span>
          </span>
        </div>
      </header>

      <div className="signal-line" />

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-12 px-6 sm:px-10 py-14 sm:py-20 max-w-7xl w-full mx-auto">
        <section className="lg:col-span-7 flex flex-col gap-9">
          <p className="eyebrow rise">
            ▸ {paid ? "TRANSMISSION_RECEIVED" : "AWAITING_HANDSHAKE"}
          </p>

          <h1
            className="display rise text-[clamp(2.25rem,6vw,4.75rem)] leading-[1.05]"
            style={{ animationDelay: "120ms" }}
          >
            {paid ? (
              <>
                <span style={{ color: "var(--cyan)" }}>node</span>{" "}
                <span style={{ color: "var(--magenta)" }}>online</span>
                <span
                  className="cursor-bar blink"
                  style={{ color: "var(--cyan)" }}
                />
              </>
            ) : (
              <>
                handshake
                <br />
                pending
                <span
                  className="cursor-bar blink"
                  style={{ color: "var(--magenta)" }}
                />
              </>
            )}
          </h1>

          <p
            className="rise max-w-md text-base leading-[1.55] text-fg-soft"
            style={{ animationDelay: "240ms" }}
          >
            {paid
              ? "Subscription active. A receipt has been broadcast to your inbox. Stand by for first transmission."
              : "If you completed payment, your node should come online momentarily. Refresh, or check your inbox for a receipt from Stripe."}
          </p>

          {lookupError ? (
            <p
              className="metadata rise"
              style={{ color: "var(--danger)", animationDelay: "320ms" }}
            >
              ▸ ERR · {lookupError}
            </p>
          ) : null}

          <div className="rise pt-2" style={{ animationDelay: "440ms" }}>
            <Link href="/" className="btn-membership">
              <span className="arrow" aria-hidden>
                ←
              </span>
              <span>RETURN TO BASE</span>
            </Link>
          </div>
        </section>

        <section
          className="lg:col-span-5 rise self-start"
          style={{ animationDelay: "320ms" }}
        >
          <div className="panel px-6 py-7">
            <div className="flex items-baseline justify-between border-b border-rule-soft pb-3">
              <span className="metadata text-cyan">RECEIPT_001</span>
              <span
                className="metadata flex items-center gap-2"
                style={{
                  color: paid ? "var(--magenta)" : "var(--fg-soft)",
                }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full blink"
                  style={{ background: paid ? "var(--magenta)" : "var(--fg-soft)" }}
                />
                {status.toUpperCase()}
              </span>
            </div>

            <dl className="pt-5 flex flex-col gap-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="metadata text-fg-faded">PLAN</dt>
                <dd className="text-fg-soft mono text-xs">FOUNDING_NODE</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="metadata text-fg-faded">AMOUNT</dt>
                <dd
                  className="mono text-sm"
                  style={{ color: "var(--cyan)" }}
                >
                  {formatAmount(amount, currency)}
                </dd>
              </div>
              <div className="flex justify-between gap-4 items-center">
                <dt className="metadata text-fg-faded">EMAIL</dt>
                <dd className="text-fg-soft min-w-0">
                  {email ? (
                    <CopyField value={email} />
                  ) : (
                    <span>—</span>
                  )}
                </dd>
              </div>
              <div className="flex justify-between gap-4 items-center">
                <dt className="metadata text-fg-faded">REF</dt>
                <dd className="text-fg-soft min-w-0">
                  {session_id ? (
                    <CopyField value={session_id} mono />
                  ) : (
                    <span>—</span>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <div className="signal-line" />

      <footer className="px-6 sm:px-10 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <p className="metadata text-fg-faded">
          <span className="text-cyan">▸</span> POWERED_BY_STRIPE · TEST_MODE
        </p>
        <p className="metadata text-fg-faded">© FOLLOWPACK.SYS · MMXXVI</p>
      </footer>
    </div>
  );
}
