import { FormEvent, useState } from "react";
import { CheckCircle2, FileText, ShieldCheck } from "lucide-react";

import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  admissionSteps,
  eligibility,
  faqItems,
  fees,
} from "@/data/siteData";
import { usePageMeta } from "@/hooks/usePageMeta";

export function AdmissionsPage() {
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState({
    parentName: "",
    studentName: "",
    email: "",
    grade: "",
  });

  usePageMeta(
    "Admissions",
    "View the admission process, fee structure, FAQs, and inquiry form for Aurora Heights."
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formState.parentName || !formState.studentName || !formState.email) {
      setMessage("Please complete the required fields.");
      return;
    }

    setMessage("Application inquiry submitted successfully.");
    setFormState({
      parentName: "",
      studentName: "",
      email: "",
      grade: "",
    });
  };

  return (
    <>
      <PageHero
        eyebrow="Admissions"
        title="Admissions designed to feel clear, personal, and trustworthy."
        description="A welcoming, guided admissions experience with clear milestones, transparent fee information, and responsive support."
        image="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1400&q=80"
        primaryCta={{ label: "Start Application", href: "/admissions#application-form" }}
        secondaryCta={{ label: "Talk to Admissions", href: "/contact" }}
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Admission Process"
            title="A polished step-by-step path into the Aurora Heights community."
            description="A streamlined journey that keeps families informed and supported from first inquiry to enrollment."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-4">
            {admissionSteps.map((step, index) => (
              <Reveal delay={index * 0.08} key={step.title}>
                <div className="glass-panel h-full rounded-[1.9rem] p-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-soft)] text-lg font-semibold text-[var(--accent-sky)]">
                    {index + 1}
                  </div>
                  <h3 className="mt-5 font-display text-3xl text-[var(--ink)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {step.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="section-shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="glass-panel rounded-[2rem] p-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--brand-deep),var(--accent-sky))] text-white">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="mt-6 font-display text-4xl text-[var(--ink)]">
                Eligibility Criteria
              </h2>
              <div className="mt-6 space-y-4">
                {eligibility.map((criterion) => (
                  <div className="flex gap-3" key={criterion}>
                    <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-[var(--accent-gold)]" />
                    <p className="text-sm leading-7 text-[var(--muted)]">
                      {criterion}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              className="glass-panel rounded-[2rem] p-7"
              id="application-form"
              onSubmit={handleSubmit}
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-soft)] text-[var(--accent-sky)]">
                <FileText className="h-5 w-5" />
              </div>
              <h2 className="mt-6 font-display text-4xl text-[var(--ink)]">
                Online Application Form
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Submit your initial details and our team will guide you through
                the next steps.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-[var(--ink)]">
                    Parent Name
                  </span>
                  <input
                    className="input-field"
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        parentName: event.target.value,
                      }))
                    }
                    placeholder="Enter parent name"
                    type="text"
                    value={formState.parentName}
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-[var(--ink)]">
                    Student Name
                  </span>
                  <input
                    className="input-field"
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        studentName: event.target.value,
                      }))
                    }
                    placeholder="Enter student name"
                    type="text"
                    value={formState.studentName}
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
                    placeholder="Enter email address"
                    type="email"
                    value={formState.email}
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-[var(--ink)]">
                    Preferred Grade
                  </span>
                  <select
                    className="input-field"
                    onChange={(event) =>
                      setFormState((current) => ({
                        ...current,
                        grade: event.target.value,
                      }))
                    }
                    value={formState.grade}
                  >
                    <option value="">Select grade</option>
                    <option value="Early Years">Early Years</option>
                    <option value="Primary">Primary</option>
                    <option value="Middle School">Middle School</option>
                    <option value="Senior School">Senior School</option>
                  </select>
                </label>
              </div>
              <button
                className="mt-8 inline-flex rounded-full bg-[var(--accent-gold)] px-6 py-3 text-sm font-semibold text-slate-950 hover:-translate-y-0.5 hover:bg-[#e4c57b]"
                type="submit"
              >
                Submit Inquiry
              </button>
              {message ? (
                <p className="mt-4 text-sm text-[var(--muted)]">{message}</p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Fee Structure"
            title="Transparent tuition guidance across each stage of the school."
            description="Clear sample fee information designed to help families plan with confidence."
          />
          <Reveal className="mt-12 overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-[var(--surface-soft)]">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left">
                <thead className="border-b border-[var(--border-strong)] bg-white/35 dark:bg-white/5">
                  <tr>
                    {["Level", "Tuition", "Registration", "Notes"].map((heading) => (
                      <th
                        className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.28em] text-[var(--muted)]"
                        key={heading}
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fees.map((row) => (
                    <tr
                      className="border-b border-[var(--border-strong)] last:border-b-0"
                      key={row.level}
                    >
                      <td className="px-6 py-5 text-base font-semibold text-[var(--ink)]">
                        {row.level}
                      </td>
                      <td className="px-6 py-5 text-sm text-[var(--muted)]">
                        {row.tuition}
                      </td>
                      <td className="px-6 py-5 text-sm text-[var(--muted)]">
                        {row.registration}
                      </td>
                      <td className="px-6 py-5 text-sm text-[var(--muted)]">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 pb-10 pt-4 sm:px-6 lg:px-8">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Everything families usually ask before joining us."
            description="Helpful answers to the most common questions from prospective families."
          />
          <div className="mt-12">
            <Reveal>
              <FAQAccordion items={faqItems} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
