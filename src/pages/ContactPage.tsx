import { FormEvent, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { contactCards, socialLinks } from "@/data/siteData";
import { usePageMeta } from "@/hooks/usePageMeta";

const cardIcons = [MapPin, Phone, Mail];

export function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  usePageMeta(
    "Contact",
    "Connect with the Aurora Heights admissions team, locate the campus, and send your inquiry online."
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formState.name || !formState.email || !formState.message) {
      setStatus("Please complete all fields before sending.");
      return;
    }

    setStatus("Your message has been sent to admissions.");
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s begin the conversation about your child’s next chapter."
        description="Reach our admissions team, plan a campus visit, or send us your questions."
        image="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1400&q=80"
        primaryCta={{ label: "Book a Visit", href: "/contact#contact-form" }}
        secondaryCta={{ label: "Open Admissions", href: "/admissions" }}
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Get In Touch"
            title="A responsive admissions team ready to support your family."
            description="Use the form below or connect through your preferred channel."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {contactCards.map((card, index) => {
              const Icon = cardIcons[index] ?? Mail;

              return (
                <Reveal delay={index * 0.08} key={card.title}>
                  <div className="glass-panel rounded-[1.8rem] p-6">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--brand-deep),var(--accent-sky))] text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-3xl text-[var(--ink)]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                      {card.detail}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <form
              className="glass-panel rounded-[2rem] p-7"
              id="contact-form"
              onSubmit={handleSubmit}
            >
              <h2 className="font-display text-4xl text-[var(--ink)]">
                Contact Form
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Send an inquiry and our team will respond within one working day.
              </p>
              <div className="mt-8 space-y-4">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-[var(--ink)]">
                    Full Name
                  </span>
                  <input
                    className="input-field"
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    placeholder="Enter your name"
                    type="text"
                    value={formState.name}
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-[var(--ink)]">
                    Email Address
                  </span>
                  <input
                    className="input-field"
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    placeholder="Enter your email"
                    type="email"
                    value={formState.email}
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-[var(--ink)]">
                    Message
                  </span>
                  <textarea
                    className="input-field min-h-36 resize-none"
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        message: event.target.value,
                      }))
                    }
                    placeholder="Tell us how we can help"
                    value={formState.message}
                  />
                </label>
              </div>
              <button
                className="mt-8 inline-flex rounded-full bg-[var(--accent-gold)] px-6 py-3 text-sm font-semibold text-slate-950 hover:-translate-y-0.5 hover:bg-[#e4c57b]"
                type="submit"
              >
                Send Message
              </button>
              {status ? (
                <p className="mt-4 text-sm text-[var(--muted)]">{status}</p>
              ) : null}
            </form>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--surface-soft)] p-4">
              <div className="aspect-[4/5] overflow-hidden rounded-[1.5rem] lg:aspect-auto lg:h-full">
                <iframe
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=Bengaluru%20Knowledge%20District&z=14&output=embed"
                  title="Aurora Heights campus map"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-10 pt-12 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Social Connections"
            title="Stay connected with our school community online."
            description="Follow along for campus stories, event highlights, and school news."
          />
          <div className="mt-10 flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <a
                className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-soft)] px-5 py-3 text-sm font-medium text-[var(--ink)] hover:-translate-y-0.5 hover:border-[var(--accent-sky)]"
                href={link.href}
                key={link.label}
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
