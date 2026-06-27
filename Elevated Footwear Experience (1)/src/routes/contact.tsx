import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Service — Maison Atelier" },
      { name: "description", content: "Speak with our client service team. Sizing, shipping, returns, and bespoke enquiries." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <SiteShell>
      <section className="container-x pt-16 pb-12 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-2"><div className="eyebrow">Service</div></div>
        <h1 className="lg:col-span-10 display text-5xl md:text-7xl">A house, not a hotline.</h1>
      </section>

      <section className="container-x pb-24 grid lg:grid-cols-12 gap-12">
        <form className="lg:col-span-7 grid grid-cols-2 gap-5" onSubmit={(e) => e.preventDefault()}>
          <Field label="First name" />
          <Field label="Last name" />
          <Field label="Email" type="email" full />
          <Field label="Order number (optional)" full />
          <label className="col-span-2">
            <div className="eyebrow">Message</div>
            <textarea rows={6} className="mt-2 w-full bg-transparent border-b border-ink/40 py-3 outline-none focus:border-ink" />
          </label>
          <button className="col-span-2 justify-self-start bg-ink text-paper px-8 py-4 text-sm tracking-[0.22em] uppercase hover:bg-accent transition-colors">
            Send message →
          </button>
        </form>

        <aside className="lg:col-span-4 lg:col-start-9 space-y-10 text-sm leading-relaxed">
          <Info title="Client service" lines={["service@maison-atelier.com", "Mon–Fri · 9h–18h CET"]} />
          <Info title="Atelier — Marche" lines={["Via dei Crociati 14", "62012 Civitanova Marche, Italy"]} />
          <Info title="Studio — Paris" lines={["7 rue de Turenne", "75004 Paris, France", "By appointment"]} />
        </aside>
      </section>
    </SiteShell>
  );
}

function Field({ label, type = "text", full = false }: { label: string; type?: string; full?: boolean }) {
  return (
    <label className={full ? "col-span-2" : ""}>
      <div className="eyebrow">{label}</div>
      <input type={type} className="mt-2 w-full bg-transparent border-b border-ink/40 py-3 outline-none focus:border-ink" />
    </label>
  );
}

function Info({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="border-t border-line pt-4">
      <div className="eyebrow">{title}</div>
      {lines.map((l) => <div key={l} className="mt-1.5 text-ink">{l}</div>)}
    </div>
  );
}
