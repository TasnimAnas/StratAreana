export default function FeatureStrip({ features }) {
  return (
    <section className="px-4 py-10 md:px-8" aria-label="Core capabilities">
      <div className="mx-auto grid w-full max-w-7xl gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {features.map((feature) => (
          <article key={feature.title} className="feature-card">
            <span className="text-2xl" aria-hidden="true">
              {feature.icon}
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold text-slate-900">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
