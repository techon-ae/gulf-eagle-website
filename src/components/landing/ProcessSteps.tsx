const steps = [
  { title: "Design & planning", body: "Drawings, programme and budget from your requirements.", height: "lg:h-64" },
  { title: "Execution", body: "Our site teams, equipment and fabrication deliver the works.", height: "lg:h-80" },
  { title: "Monitoring", body: "Progress, quality and safety checked against the contract.", height: "lg:h-96" },
  { title: "Handover", body: "We complete, hand over and close out the project with you.", height: "lg:h-[28rem]" },
];

/** The four stages as blocks that step up, like a building going up floor by floor. */
export function ProcessSteps() {
  return (
    <section aria-labelledby="process-heading" className="bg-white">
      <div className="container-site py-20 lg:py-28">
        {/* On wide screens the heading sits in the space above the lower steps. */}
        <div data-aos="fade-up" className="lg:relative lg:z-10 lg:-mb-32 lg:max-w-md">
          <h2 id="process-heading" className="text-4xl leading-[1.05] font-bold uppercase sm:text-5xl lg:text-6xl">
            How we <span className="text-brand lg:block">deliver</span>
          </h2>
          <p className="mt-5 max-w-xs leading-relaxed text-muted">One accountable team, from the first drawing to the final handover.</p>
        </div>

        <ol className="mt-12 grid gap-1 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4 lg:items-end">
          {steps.map((s, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={s.title} data-aos="fade-up" data-aos-delay={i * 120} className="flex">
                <div
                  className={`group flex w-full flex-col justify-between gap-10 border-t-4 p-6 transition-colors duration-300 ${s.height} ${
                    last ? "border-ink bg-brand-dark text-white" : "border-brand bg-surface"
                  }`}
                >
                  <div>
                    <h3 className="text-xl leading-tight font-bold xl:text-2xl">{s.title}</h3>
                    <p className={`mt-3 text-[0.9375rem] leading-relaxed ${last ? "text-white" : "text-muted"}`}>{s.body}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`text-6xl leading-none font-bold tabular-nums transition-colors duration-300 lg:text-7xl ${
                      last ? "text-white" : "text-ink/15 group-hover:text-brand"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
