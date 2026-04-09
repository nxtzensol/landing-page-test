'use client';

export default function Pricing({ plans = [] }) {
  const defaultPlans = [
    {
      id: 1,
      name: 'Starter',
      price: '$29',
      features: [
        '5 Projects',
        'Basic Analytics',
        'Email Support',
        '1GB Storage',
      ],
      buttonText: 'Get Started',
      featured: false,
    },
    {
      id: 2,
      name: 'Professional',
      price: '$79',
      features: [
        'Unlimited Projects',
        'Advanced Analytics',
        'Priority Support',
        '10GB Storage',
        'Custom Domain',
      ],
      buttonText: 'Get Started',
      featured: true,
    },
    {
      id: 3,
      name: 'Enterprise',
      price: '$149',
      features: [
        'Unlimited Everything',
        'Real-time Analytics',
        '24/7 Phone Support',
        'Unlimited Storage',
        'Custom Integrations',
        'Dedicated Manager',
      ],
      buttonText: 'Contact Us',
      featured: false,
    },
  ];

  const items = plans.length > 0 ? plans : defaultPlans;

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">
            Flexible Pricing
          </p>
          <h2 className="mb-4 text-4xl font-semibold tracking-[-0.03em] text-slate-950 md:text-5xl">
            Pricing Plans
          </h2>
          <p className="mx-auto max-w-2xl text-xl leading-8 text-slate-600">
            Choose the perfect plan for your needs. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
          {items.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col overflow-hidden rounded-[2rem] p-8 ${
                plan.featured
                  ? 'scale-[1.02] border border-teal-400/30 bg-[linear-gradient(160deg,#0f172a_0%,#0f3b42_100%)] text-white shadow-[0_28px_90px_rgba(15,23,42,0.28)]'
                  : 'border border-slate-200/80 bg-white/95 shadow-[0_18px_60px_rgba(15,23,42,0.08)]'
              }`}
            >
              {plan.featured && (
                <div className="mb-6 inline-flex w-fit rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-teal-100">
                  Most Popular
                </div>
              )}

              <h3
                className={`mb-4 text-2xl font-semibold tracking-[-0.03em] ${
                  plan.featured ? 'text-white' : 'text-slate-950'
                }`}
              >
                {plan.name}
              </h3>

              <div className="mb-6">
                <span
                  className={`text-5xl font-semibold ${
                    plan.featured ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {plan.price}
                </span>
                <span className={`text-lg ${plan.featured ? 'text-teal-100' : 'text-slate-500'}`}>
                  /month
                </span>
              </div>

              <ul className="mb-8 flex-grow">
                {plan.features.map((feature, index) => (
                  <li key={index} className="mb-3 flex items-center gap-3">
                    <div
                      className={`flex h-6 w-6 items-center justify-center rounded-full ${
                        plan.featured ? 'bg-white/12 text-teal-100' : 'bg-teal-50 text-teal-700'
                      }`}
                    >
                      <span className="text-xs">✓</span>
                    </div>
                    <span className={plan.featured ? 'text-slate-100' : 'text-slate-600'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`mt-auto w-full rounded-full px-6 py-3.5 font-semibold ${
                  plan.featured
                    ? 'bg-teal-300 text-slate-950 hover:bg-teal-200'
                    : 'bg-slate-950 text-white hover:bg-slate-800'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
