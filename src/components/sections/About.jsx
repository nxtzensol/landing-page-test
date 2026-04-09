'use client';

export default function About({
  title = 'About Us',
  content = '',
  imageUrl = null,
}) {
  const defaultContent = `
    <p class="mb-4">
      We are dedicated to providing exceptional services that help our clients achieve their goals.
      With years of experience and a passionate team, we strive to deliver outstanding results
      on every project we undertake.
    </p>
    <p class="mb-4">
      Our approach combines innovation with proven methodologies to ensure we stay ahead of the curve.
      We believe in building long-term relationships with our clients based on trust, transparency,
      and measurable results.
    </p>
    <p>
      Whether you're looking for web development, design, or strategic consulting, we have the
      expertise to bring your vision to life.
    </p>
  `;

  const contentHtml = content || defaultContent;

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="order-2 lg:order-1">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">
              About The Company
            </p>
            <h2 className="mb-6 text-4xl font-semibold tracking-[-0.03em] text-slate-950 md:text-5xl">
              {title}
            </h2>
            <div
              className="max-w-2xl text-lg leading-8 text-slate-600 [&_p]:mb-5 [&_strong]:font-semibold [&_strong]:text-slate-900"
              dangerouslySetInnerHTML={{ __html: contentHtml }}
            />
          </div>

          <div className="order-1 lg:order-2">
            {imageUrl ? (
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white p-3 shadow-[0_24px_80px_rgba(15,23,42,0.1)]">
                <div className="absolute inset-x-12 top-0 h-28 rounded-full bg-teal-200/40 blur-3xl" />
                <img
                  src={imageUrl}
                  alt={title}
                  className="relative aspect-[4/4.4] w-full rounded-[1.4rem] object-cover"
                />
              </div>
            ) : (
              <div className="flex aspect-square w-full items-center justify-center rounded-[2rem] border border-slate-200 bg-[linear-gradient(135deg,#effcf8_0%,#d9f4ee_100%)]">
                <span className="text-6xl">🏢</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
