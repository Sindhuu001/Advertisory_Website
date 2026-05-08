import { FormEvent, useState } from "react";
import { MailCheck } from "lucide-react";

import { Button } from "@/components/shared/Button";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    setMessage("You are subscribed to Aurora Heights updates.");
    setEmail("");
  };

  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="section-shell">
        <div className="overflow-hidden rounded-[2rem] border border-white/45 bg-[linear-gradient(135deg,rgba(9,35,72,0.98),rgba(23,78,166,0.92),rgba(75,182,230,0.78))] px-6 py-10 text-white shadow-glow sm:px-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/80 backdrop-blur-xl">
                <MailCheck className="h-4 w-4 text-[var(--accent-gold)]" />
                Newsletter
              </div>
              <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl">
                Stay close to announcements, events, and admissions milestones.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/75">
                Receive curated school updates, leadership insights, and campus
                event invitations directly in your inbox.
              </p>
            </div>

            <form
              className="grid gap-4 rounded-[1.5rem] border border-white/15 bg-white/10 p-4 backdrop-blur-xl sm:grid-cols-[1fr_auto]"
              onSubmit={handleSubmit}
            >
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                className="min-h-14 rounded-full border border-white/15 bg-white/10 px-5 text-sm text-white outline-none placeholder:text-white/55 focus:border-[var(--accent-gold)]"
                id="newsletter-email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email address"
                type="email"
                value={email}
              />
              <Button className="min-h-14" type="submit">
                Subscribe
              </Button>
              {message ? (
                <p className="sm:col-span-2 text-sm text-white/80">{message}</p>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
