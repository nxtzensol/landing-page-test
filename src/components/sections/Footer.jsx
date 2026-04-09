export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-4 pb-10 pt-6">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-slate-200/80 bg-slate-950 px-6 py-10 text-slate-200 shadow-[0_24px_80px_rgba(15,23,42,0.24)] md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr]">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-teal-200">
              <span className="h-2 w-2 rounded-full bg-teal-300" />
              InsightFlow
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Professional analytics infrastructure for ambitious SaaS teams. Build faster, measure clearly, and make better decisions with confidence.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white">
              Product
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>Features</li>
              <li>Pricing</li>
              <li>Security</li>
              <li>Integrations</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white">
              Company
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>About</li>
              <li>Customers</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-white">
              Reach Us
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>hello@insightflow.ai</li>
              <li>+1 (800) 555-0148</li>
              <li>San Francisco, CA</li>
              <li>Mon-Fri, 9am-6pm PST</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {year} InsightFlow. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
