import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site/SiteShell";

export const Route = createFileRoute("/account")({
  head: () => ({ meta: [{ title: "Account — Maison Atelier" }] }),
  component: () => (
    <SiteShell>
      <section className="container-x py-24 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="eyebrow">Account</div>
          <h1 className="display text-5xl mt-3">Welcome back.</h1>
          <p className="mt-4 text-mute max-w-md">Sign in to view your orders, wishlist, and editions held in reserve.</p>
          <form className="mt-10 space-y-5 max-w-md" onSubmit={(e) => e.preventDefault()}>
            <label className="block">
              <div className="eyebrow">Email</div>
              <input type="email" className="mt-2 w-full bg-transparent border-b border-ink/40 py-3 outline-none focus:border-ink" />
            </label>
            <label className="block">
              <div className="eyebrow">Password</div>
              <input type="password" className="mt-2 w-full bg-transparent border-b border-ink/40 py-3 outline-none focus:border-ink" />
            </label>
            <button className="bg-ink text-paper px-8 py-4 text-sm tracking-[0.22em] uppercase hover:bg-accent transition-colors">Sign in →</button>
          </form>
        </div>
        <aside className="lg:col-span-5 lg:col-start-8 bg-bone p-10">
          <div className="eyebrow">New here?</div>
          <h2 className="display text-3xl mt-2">Create an account.</h2>
          <p className="mt-3 text-mute">Reserve editions, save your size, and access private releases.</p>
          <Link to="/account" className="inline-block mt-6 border-b border-ink pb-1 text-sm uppercase tracking-[0.22em]">Create account →</Link>
        </aside>
      </section>
    </SiteShell>
  ),
});
