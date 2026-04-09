'use client';

export default function CTA({
  title = 'Ready to Get Started?',
  description = 'Join thousands of satisfied customers who have transformed their business with our solutions.',
  buttonText = 'Subscribe',
  placeholder = 'Enter your email',
}) {
  return (
    <section className="px-4 pb-8 pt-20">
      <div className="mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200/70 bg-[linear-gradient(135deg,#071922_0%,#103242_55%,#115e59_100%)] px-6 py-10 shadow-[0_30px_100px_rgba(15,23,42,0.2)] md:px-10 md:py-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-teal-200">
                Start With Confidence
              </p>
              <h2 className="max-w-2xl text-4xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
                {title}
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
                {description}
              </p>
            </div>

            <div className="rounded-[1.6rem] border border-white/10 bg-white/8 p-4 backdrop-blur">
              <form
                className="flex flex-col gap-4 sm:flex-row"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder={placeholder}
                  className="min-h-14 flex-1 rounded-full border border-white/10 bg-white px-5 text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-teal-300"
                  required
                />
                <button
                  type="submit"
                  className="min-h-14 rounded-full bg-teal-300 px-7 font-semibold text-slate-950 hover:bg-teal-200"
                >
                  {buttonText}
                </button>
              </form>
              <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-200">
                <span>No credit card required</span>
                <span>14-day trial</span>
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
