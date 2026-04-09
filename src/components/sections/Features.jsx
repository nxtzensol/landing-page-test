'use client';

export default function Features({ features = [] }) {
  const defaultFeatures = [
    {
      id: 1,
      title: 'Feature One',
      description: 'This is an amazing feature that helps you accomplish your goals quickly and efficiently.',
      icon: '🚀',
    },
    {
      id: 2,
      title: 'Feature Two',
      description: 'Experience seamless integration with our powerful tools designed for modern workflows.',
      icon: '⚡',
    },
    {
      id: 3,
      title: 'Feature Three',
      description: 'Get dedicated support from our team to ensure your success every step of the way.',
      icon: '💎',
    },
  ];

  const items = features.length > 0 ? features : defaultFeatures;

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">
            Product Capabilities
          </p>
          <h2 className="text-4xl font-semibold tracking-[-0.03em] text-slate-950 md:text-5xl">
          Our Features
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Built for teams that want dependable analytics, cleaner decisions, and infrastructure that scales without friction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((feature) => (
            <div
              key={feature.id}
              className="group rounded-3xl border border-slate-200/80 bg-white/90 p-7 shadow-[0_18px_60px_rgba(15,23,42,0.07)] backdrop-blur hover:-translate-y-1 hover:border-teal-200 hover:shadow-[0_24px_80px_rgba(15,118,110,0.14)]"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#ccfbf1_0%,#99f6e4_100%)] text-3xl shadow-inner shadow-teal-100">
                {feature.icon}
              </div>
              
              <h3 className="mb-3 text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                {feature.title}
              </h3>
              
              <p className="leading-8 text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
