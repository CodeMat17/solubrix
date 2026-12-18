"use client";

import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Loader2 } from "lucide-react";
import { submitQuote } from "@/app/actions/contact";
import { buttonStyles, Arrow } from "@/components/site/button-link";
import { plans } from "@/content/pricing";
import { getSolution } from "@/content/solutions";
import { budgetOptions, contactOptions, quoteSchema, sectorOptions, type QuoteInput } from "@/lib/validations";
import { visitSummary } from "@/lib/visit";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const field =
  "w-full rounded-lg border border-border-strong bg-card px-4 text-base text-foreground transition-[border-color,box-shadow] placeholder:text-muted-foreground/70 hover:border-foreground/30 focus:border-ring focus:ring-4 focus:ring-ring/15 focus:outline-none aria-invalid:border-destructive aria-invalid:ring-destructive/15";

const solutionToSector: Record<string, (typeof sectorOptions)[number]> = {
  schools: "School or training centre",
  clinics: "Clinic, hospital or pharmacy",
  "law-firms": "Law firm or chambers",
  government: "Government MDA or agency",
  custom: "Association or cooperative",
  websites: "Business / SME",
  "ai-agents": "Business / SME",
  automation: "Business / SME",
  "mobile-apps": "Business / SME",
};

const planToBudget: Record<string, (typeof budgetOptions)[number]> = {
  "get-online": "₦80k–₦180k",
  "run-smarter": "₦180k–₦250k",
  "work-247": "₦250k+",
  custom: "₦250k+",
};

export function QuoteForm() {
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<{ ok: boolean; message?: string } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { preferred: "WhatsApp" },
  });

  // Prefill from ?plan= / ?solution= / ?intent= without making the page dynamic.
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const plan = p.get("plan");
    const solution = p.get("solution");
    const intent = p.get("intent");
    const notes: string[] = [];
    if (solution && solutionToSector[solution]) setValue("sector", solutionToSector[solution]);
    if (plan && planToBudget[plan]) setValue("budget", planToBudget[plan]);
    const planName = plans.find((x) => x.id === plan)?.name;
    if (planName) notes.push(`Plan: ${planName}`);
    const sol = solution ? getSolution(solution) : undefined;
    if (sol) notes.push(`Solution: ${sol.name}`);
    if (intent === "demo") notes.push("Wants a live demo");
    if (notes.length) setValue("context", notes.join(" · "));
  }, [setValue]);

  const onSubmit = (values: QuoteInput) => {
    setStatus(null);
    startTransition(async () => {
      // Source line for the email: how they found the site, the last page read, then any plan/solution notes.
      const context = [visitSummary(), values.context].filter(Boolean).join(" · ").slice(0, 300);
      const res = await submitQuote({ ...values, context });
      if (res.ok) {
        setStatus({ ok: true });
        return;
      }
      if (res.fieldErrors) {
        for (const [k, msg] of Object.entries(res.fieldErrors)) setError(k as keyof QuoteInput, { message: msg });
      }
      setStatus({ ok: false, message: res.error });
    });
  };

  if (status?.ok) {
    return (
      <div role="status" className="surface-card flex flex-col items-start p-8 sm:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-7" strokeWidth={2.8} />
        </span>
        <h2 className="text-h2 mt-8">Thank you. Your first brick is laid.</h2>
        <p className="text-lead mt-4 text-muted-foreground">
          We&apos;ll reply within one working day with questions and next steps. If it&apos;s urgent, message us on
          WhatsApp and mention your organisation&apos;s name.
        </p>
        <a href={whatsappHref("Hello Solubrix, I just sent a quote request.")} className={cn(buttonStyles({ size: "lg" }), "mt-8")}>
          Chat on WhatsApp <Arrow />
        </a>
      </div>
    );
  }

  const err = (k: keyof QuoteInput) =>
    errors[k]?.message ? (
      <p id={`${k}-error`} className="mt-2 text-sm font-bold text-destructive">
        {errors[k]?.message}
      </p>
    ) : null;
  const a11y = (k: keyof QuoteInput) => ({
    "aria-invalid": !!errors[k] || undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="surface-card p-6 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block font-extrabold">
            Your name
          </label>
          <input id="name" autoComplete="name" className={cn(field, "h-12")} {...register("name")} {...a11y("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="organisation" className="mb-2 block font-extrabold">
            Organisation
          </label>
          <input
            id="organisation"
            autoComplete="organization"
            className={cn(field, "h-12")}
            {...register("organisation")}
            {...a11y("organisation")}
          />
          {err("organisation")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="sector" className="mb-2 block font-extrabold">
            Sector
          </label>
          <select id="sector" defaultValue="" className={cn(field, "h-12 appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10")} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='m4 6 4 4 4-4' fill='none' stroke='%23889a90' stroke-width='2' stroke-linecap='round'/%3E%3C/svg%3E\")" }} {...register("sector")} {...a11y("sector")}>
            <option value="" disabled>
              Choose one
            </option>
            {sectorOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {err("sector")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="pain" className="mb-2 block font-extrabold">
            What&apos;s hurting most right now?
          </label>
          <textarea
            id="pain"
            rows={5}
            placeholder="e.g. Results take us a week every term, and we retype every payment from the bank app into a spreadsheet."
            className={cn(field, "resize-y py-3 leading-relaxed")}
            {...register("pain")}
            {...a11y("pain")}
          />
          {err("pain")}
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="mb-3 font-extrabold">Budget range</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {budgetOptions.map((b) => (
              <label
                key={b}
                className="flex min-h-12 cursor-pointer items-center justify-center rounded-lg border border-border-strong px-3 text-center text-sm font-extrabold transition-colors hover:border-foreground/30 has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-4 has-focus-visible:ring-ring/30"
              >
                <input type="radio" value={b} className="sr-only" {...register("budget")} />
                {b}
              </label>
            ))}
          </div>
          {err("budget")}
        </fieldset>

        <fieldset>
          <legend className="mb-3 font-extrabold">Best way to reach you</legend>
          <div className="grid grid-cols-3 gap-2">
            {contactOptions.map((c) => (
              <label
                key={c}
                className="flex min-h-12 cursor-pointer items-center justify-center rounded-lg border border-border-strong text-sm font-extrabold transition-colors hover:border-foreground/30 has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-4 has-focus-visible:ring-ring/30"
              >
                <input type="radio" value={c} className="sr-only" {...register("preferred")} />
                {c}
              </label>
            ))}
          </div>
          {err("preferred")}
        </fieldset>
        <div>
          <label htmlFor="reach" className="mb-3 block font-extrabold">
            Phone or email
          </label>
          <input
            id="reach"
            autoComplete="tel"
            inputMode="text"
            placeholder="0803 000 0000"
            className={cn(field, "h-12")}
            {...register("reach")}
            {...a11y("reach")}
          />
          {err("reach")}
        </div>

        {/* Honeypot */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="website">Leave this empty</label>
          <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>
        <input type="hidden" {...register("context")} />
      </div>

      {status && !status.ok && (
        <p role="alert" className="mt-6 rounded-lg bg-destructive/10 px-4 py-3 font-bold text-destructive">
          {status.message}
        </p>
      )}

      <div className="mt-8 flex flex-col gap-4 border-t pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">We reply within one working day. No spam, ever.</p>
        <button type="submit" disabled={pending} className={buttonStyles({ size: "lg" })}>
          {pending ? (
            <>
              <Loader2 className="animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send my request <Arrow />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
