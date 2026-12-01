import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Info } from "lucide-react";
import { CATEGORIES, PACKAGES, validateBooking, type BookingErrors, type BookingInput } from "@/lib/booking";

const EMPTY: BookingInput = { fullName: "", email: "", phone: "", category: "", date: "", location: "", package: "", message: "" };

const PKG_CATEGORY: Record<string, string> = {
  "Portrait Session": "Portraits",
  "Event Coverage": "Events",
  "Graduation Session": "Graduations",
};

const inputCls =
  "mt-2 block w-full rounded-sm border bg-card px-4 py-3 text-base text-foreground placeholder:text-muted-foreground transition-colors focus:border-accent focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring/40";

export function BookingForm({ selected, nonce }: { selected: string; nonce: number }) {
  const [values, setValues] = useState<BookingInput>(EMPTY);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selected) return;
    setDone(false);
    setValues((v) => ({ ...v, package: selected, category: PKG_CATEGORY[selected] ?? v.category }));
    setErrors((e) => { const n = { ...e }; delete n.package; delete n.category; return n; });
  }, [selected, nonce]);

  useEffect(() => {
    if (done) successRef.current?.focus();
  }, [done]);

  const set = (k: keyof BookingInput) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [k]: value }));
    if (errors[k]) setErrors((er) => { const n = { ...er }; delete n[k]; return n; });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateBooking(values);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setDone(true);
    setValues(EMPTY);
  };

  const today = new Date().toISOString().slice(0, 10);

  const field = (k: keyof BookingInput, label: string, required: boolean, control: (p: Record<string, unknown>) => React.ReactNode) => {
    const err = errors[k];
    return (
      <div>
        <label htmlFor={`f-${k}`} className="text-sm font-medium text-foreground">
          {label} {required ? <span className="text-gold-deep" aria-hidden="true">*</span> : <span className="text-muted-foreground">(optional)</span>}
        </label>
        {control({
          id: `f-${k}`,
          name: k,
          value: values[k],
          onChange: set(k),
          "aria-invalid": err ? true : undefined,
          "aria-describedby": err ? `e-${k}` : undefined,
          "aria-required": required || undefined,
          className: `${inputCls} ${err ? "border-destructive" : "border-input"}`,
        })}
        {err && (
          <p id={`e-${k}`} className="mt-1.5 text-sm text-destructive">
            {err}
          </p>
        )}
      </div>
    );
  };

  return (
    <section id="booking" className="bg-secondary py-20 md:py-28" aria-labelledby="booking-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold-deep">Booking inquiry</p>
          <h2 id="booking-title" className="mt-3 text-4xl md:text-5xl">Let's plan your session</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Share a few details about what you have in mind, and we can shape the session around you — the place, the
            people and the feeling you want to keep.
          </p>
          <div className="mt-8 flex gap-3 rounded-sm border border-accent/40 bg-background p-4 text-sm text-foreground">
            <Info className="mt-0.5 size-5 shrink-0 text-gold-deep" aria-hidden="true" />
            <p>
              <strong className="font-semibold">Demo form:</strong> this is a prototype. Information you submit is not
              sent or stored anywhere.
            </p>
          </div>
        </div>

        {done ? (
          <div ref={successRef} tabIndex={-1} role="status" className="flex flex-col items-start justify-center rounded-sm border border-border bg-background p-8 md:p-12">
            <CheckCircle2 className="size-10 text-gold-deep" aria-hidden="true" />
            <h3 className="mt-4 text-3xl">Thank you — your inquiry is ready!</h3>
            <p className="mt-3 text-muted-foreground">
              Your details passed all checks. As this is a demo, nothing was sent or saved. In a live version, you would
              hear back by email.
            </p>
            <button type="button" onClick={() => setDone(false)} className="mt-8 rounded-sm border border-primary px-6 py-3 text-sm font-medium transition hover:bg-primary hover:text-primary-foreground">
              Send another inquiry
            </button>
          </div>
        ) : (
          <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-6 rounded-sm border border-border bg-background p-6 sm:grid-cols-2 md:p-10">
            {field("fullName", "Full Name", true, (p) => <input type="text" autoComplete="name" {...p} />)}
            {field("email", "Email", true, (p) => <input type="email" autoComplete="email" placeholder="name@example.com" {...p} />)}
            {field("phone", "Phone", false, (p) => <input type="tel" autoComplete="tel" placeholder="+20 ..." {...p} />)}
            {field("category", "Photography Category", true, (p) => (
              <select {...p}>
                <option value="">Choose a category</option>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            ))}
            {field("date", "Preferred Date", true, (p) => <input type="date" min={today} {...p} />)}
            {field("location", "Location", true, (p) => <input type="text" placeholder="e.g. Zamalek, Cairo" {...p} />)}
            <div className="sm:col-span-2">
              {field("package", "Selected Package", true, (p) => (
                <select {...p}>
                  <option value="">Choose a package</option>
                  {PACKAGES.map((c) => <option key={c}>{c}</option>)}
                </select>
              ))}
            </div>
            <div className="sm:col-span-2">
              {field("message", "Additional Message", false, (p) => <textarea rows={5} placeholder="Tell me about the occasion, people involved, or any ideas…" {...p} />)}
            </div>
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">* Required fields</p>
              <button type="submit" className="rounded-sm bg-primary px-8 py-3.5 text-sm font-medium tracking-wide text-primary-foreground transition hover:bg-primary/90">
                Send Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
