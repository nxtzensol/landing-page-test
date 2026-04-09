'use client';

export default function Testimonials({ testimonials = [] }) {
  const defaultTestimonials = [
    {
      id: 1,
      quote: "This service has completely transformed our business. The results speak for themselves - we've seen a 200% increase in productivity since partnering with them.",
      author: "Sarah Johnson",
      role: "CEO, TechCorp",
      avatar: null,
    },
    {
      id: 2,
      quote: "Exceptional quality and outstanding support. The team went above and beyond to ensure our project was completed on time and exceeded our expectations.",
      author: "Michael Chen",
      role: "Founder, StartupXYZ",
      avatar: null,
    },
    {
      id: 3,
      quote: "We've worked with many agencies, but this experience was different. The attention to detail and commitment to excellence is truly remarkable.",
      author: "Emily Rodriguez",
      role: "Marketing Director, GrowthCo",
      avatar: null,
    },
  ];

  const items = testimonials.length > 0 ? testimonials : defaultTestimonials;

  const getAvatar = (index) => {
    const avatars = ['👤', '👩', '👨', '🧑'];
    return avatars[index % avatars.length];
  };

  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">
            Customer Stories
          </p>
          <h2 className="text-4xl font-semibold tracking-[-0.03em] text-slate-950 md:text-5xl">
            What Our Clients Say
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Trusted by product, operations, and growth teams who need reliable analytics without enterprise complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="rounded-[2rem] border border-slate-200/80 bg-white/90 p-8 shadow-[0_18px_60px_rgba(15,23,42,0.08)]"
            >
              <div className="mb-5 text-6xl text-teal-600/20">
                &ldquo;
              </div>
              
              <p className="mb-8 text-lg leading-8 text-slate-700">
                {testimonial.quote}
              </p>
              
              <div className="flex items-center gap-4">
                {testimonial.avatar ? (
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author || 'Testimonial author'}
                    className="h-16 w-16 rounded-full object-cover ring-4 ring-teal-50"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(135deg,#14b8a6_0%,#0f766e_100%)] text-2xl text-white">
                    {getAvatar(index)}
                  </div>
                )}
                
                <div>
                  <p className="font-semibold text-slate-950">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-slate-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
