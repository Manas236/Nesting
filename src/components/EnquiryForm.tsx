import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface Option {
  value: string;
  label: string;
}
interface Props {
  projects?: Option[];
  /** Pre-select a project (used on project detail pages). */
  defaultProject?: string;
}

interface Errors {
  name?: string;
  phone?: string;
  email?: string;
}

const fieldBase =
  "mt-1.5 w-full rounded-xl border border-ink-900/15 bg-cream-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-600/60 transition-colors focus:border-pine-700 focus:outline-none focus:ring-2 focus:ring-pine-700/25";

export default function EnquiryForm({ projects = [], defaultProject = "" }: Props) {
  const reduce = useReducedMotion();
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [project, setProject] = useState(defaultProject);

  // Allow deep-linking a pre-selected project via ?project=<slug> (e.g. the
  // "Enquire about X" buttons on project pages). Read after mount to avoid a
  // hydration mismatch with the server-rendered empty select.
  useEffect(() => {
    if (!defaultProject && typeof window !== "undefined") {
      const q = new URLSearchParams(window.location.search).get("project");
      if (q) setProject(q);
    }
  }, [defaultProject]);

  function validate(form: HTMLFormElement): Errors {
    const next: Errors = {};
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem("email") as HTMLInputElement).value.trim();

    if (name.length < 2) next.name = "Please enter your name.";
    if (!/^[+\d][\d\s-]{8,}$/.test(phone)) next.phone = "Enter a valid phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address.";
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      // Focus the first field with an error for keyboard/AT users.
      const firstKey = Object.keys(next)[0];
      (form.elements.namedItem(firstKey) as HTMLElement | null)?.focus();
      return;
    }
    // TODO: wire submission to a Cloudflare Pages Function or form service.
    // No network call happens in this prototype.
    setSubmitted(true);
    form.reset();
  }

  if (submitted) {
    return (
      <motion.div
        role="status"
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-card bg-sand-100 p-8 text-center ring-1 ring-stone-200"
      >
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-pine-700 text-cream-50">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading text-xl font-semibold text-ink-900">Thank you!</h3>
        <p className="mt-2 text-sm text-ink-600">
          Your enquiry has been received (prototype — not yet sent). Our team will be
          in touch soon.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 rounded-pill bg-pine-700 px-5 py-2.5 text-sm font-semibold text-cream-50 transition-colors hover:bg-pine-600"
        >
          Send another enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-ink-900">
            Name <span className="text-[#b23a2e]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={fieldBase}
            placeholder="Your full name"
          />
          <FieldError id="name-error" message={errors.name} reduce={reduce} />
        </div>

        <div>
          <label htmlFor="phone" className="text-sm font-medium text-ink-900">
            Phone <span className="text-[#b23a2e]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={fieldBase}
            placeholder="10-digit mobile number"
          />
          <FieldError id="phone-error" message={errors.phone} reduce={reduce} />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-medium text-ink-900">
          Email <span className="text-[#b23a2e]">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={fieldBase}
          placeholder="you@example.com"
        />
        <FieldError id="email-error" message={errors.email} reduce={reduce} />
      </div>

      {projects.length > 0 && (
        <div>
          <label htmlFor="project" className="text-sm font-medium text-ink-900">
            Project of interest
          </label>
          <select
            id="project"
            name="project"
            value={project}
            onChange={(e) => setProject(e.target.value)}
            className={fieldBase}
          >
            <option value="">General enquiry</option>
            {projects.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor="message" className="text-sm font-medium text-ink-900">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className={fieldBase}
          placeholder="Tell us what you're looking for…"
        />
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-pill bg-pine-700 px-6 py-3 text-sm font-semibold text-cream-50 shadow-soft transition-colors hover:bg-pine-600"
      >
        Send enquiry
      </button>
      <p className="text-xs text-ink-600">
        We'll only use your details to respond to this enquiry.
      </p>
    </form>
  );
}

function FieldError({
  id,
  message,
  reduce,
}: {
  id: string;
  message?: string;
  reduce: boolean | null;
}) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={reduce ? false : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={reduce ? undefined : { opacity: 0, height: 0 }}
          className="mt-1.5 text-xs font-medium text-[#b23a2e]"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
