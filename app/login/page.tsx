import Link from "next/link";
import { Mark } from "@/components/Mark";

export const metadata = {
  title: "Sign in · NewCo",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const params = await searchParams;
  const hasError = params.error === "1";
  const next = params.next ?? "/";

  return (
    <main className="min-h-screen bg-mint flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-[440px]">
        <div className="flex items-center gap-3 mb-8">
          <Mark />
          <div>
            <div className="font-heading text-[1.35rem] font-bold text-ink leading-none">
              Davis Handler
            </div>
            <div className="eyebrow mt-1">Prepared for Liv · Confidential</div>
          </div>
        </div>

        <div className="bg-card rounded-[22px] shadow-md border border-line p-8">
          <h1 className="font-heading text-[1.7rem] font-bold text-ink mb-2">
            A technical point of view
          </h1>
          <p className="text-[0.98rem] text-ink-soft mb-6">
            This portal is private. Enter the password shared with you to continue.
          </p>

          <form method="POST" action="/api/login" className="space-y-4">
            <input type="hidden" name="next" value={next} />
            <div>
              <label
                htmlFor="password"
                className="block eyebrow mb-2"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoFocus
                required
                className="w-full rounded-[12px] border border-line-strong bg-paper px-4 py-3 text-ink outline-none focus:border-ink transition-colors"
                placeholder="••••••••"
              />
            </div>

            {hasError && (
              <p className="text-[0.85rem] text-risk font-medium">
                That password wasn&rsquo;t right. Try again.
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-[999px] bg-ink text-white font-semibold py-3 hover:opacity-90 transition-opacity"
            >
              Enter
            </button>
          </form>
        </div>

        <p className="text-center text-[0.8rem] text-muted mt-6">
          Davis Handler ·{" "}
          <Link href="https://marginwise.ai" className="underline hover:text-ink">
            marginwise.ai
          </Link>
        </p>
      </div>
    </main>
  );
}
