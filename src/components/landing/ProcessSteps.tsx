const steps = [
  { title: "Design & planning", body: "Drawings, programme and budget from your requirements." },
  { title: "Execution", body: "Our site teams, equipment and fabrication deliver the works." },
  { title: "Monitoring", body: "Progress, quality and safety checked against the contract." },
  { title: "Handover", body: "We complete, hand over and close out the project with you." },
];

/** Editorial list: sticky heading beside large ruled rows. */
export function ProcessSteps() {
  return (
    <section aria-labelledby="process-heading" className="container-site py-20 lg:px-24 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-24">
        <div className="self-start lg:sticky lg:top-40">
          <h2 data-aos="fade-up" id="process-heading" className="text-5xl leading-[1.02] font-bold uppercase lg:text-7xl">
            How we
            <span className="block text-brand">deliver</span>
          </h2>
          <p className="mt-6 max-w-xs leading-relaxed text-muted">
            One accountable team, from the first drawing to the final handover.
          </p>
        </div>

        <ol className="border-t-2 border-ink">
          {steps.map((s, i) => (
            <li
              key={s.title}
              data-aos="fade-up"
              className="group relative grid grid-cols-[auto_1fr] items-baseline gap-x-6 border-b border-ink/15 py-8 sm:gap-x-12 lg:py-11"
            >
              {/* Red rule that draws across the row on hover. */}
              <span aria-hidden="true" className="absolute -bottom-px left-0 h-0.5 w-0 bg-brand transition-all duration-500 group-hover:w-full" />
              <span aria-hidden="true" className="w-16 text-5xl leading-none font-light tabular-nums text-ink/25 transition-colors duration-300 group-hover:text-brand sm:w-24 sm:text-7xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="grid items-baseline gap-2 md:grid-cols-2 md:gap-8">
                <h3 className="text-2xl font-bold lg:text-3xl">{s.title}</h3>
                <p className="leading-relaxed text-muted">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
