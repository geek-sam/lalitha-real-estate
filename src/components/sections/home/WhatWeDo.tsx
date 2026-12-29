// import Eyebrow from "../../Eyebrow";

interface Discipline {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const disciplines: Discipline[] = [
  {
    number: "01",
    title: "Commercial",
    description:
      "Bespoke workplaces, hospitality venues, and destination interiors shaped for presence and lasting performance.",
    image: "/images/service-design1.png",
    alt: "Commercial interior design studio with material samples and architectural drawings",
  },
  {
    number: "02",
    title: "Contracting",
    description:
      "Turnkey execution, engineering coordination, and disciplined site management from planning through handover.",
    image: "/images/process-02.png",
    alt: "Project team reviewing architectural blueprints and contracting plans",
  },
  {
    number: "03",
    title: "Manufacturing",
    description:
      "In-house joinery, custom millwork, and precision stone fabrication crafted to architectural specifications.",
    image: "/images/process-03.png",
    alt: "Artisans crafting bespoke marble and architectural elements in a manufacturing workshop",
  },
];

const WhatWeDo = () => {
  return (
    <section
      id="what-we-do"
      className="
        relative overflow-hidden
        bg-[var(--color-bg-secondary)]
        py-[var(--section-space-lg)]
      "
    >
      <div
        className="
          mx-auto w-full max-w-[var(--container-width)]
          px-[var(--page-gutter)]
        "
      >
        {/* SECTION HEADER */}
        <div
          className="
            mb-14 flex flex-col justify-between gap-8
            md:mb-16 lg:flex-row lg:items-end
          "
        >
          <div className="max-w-2xl">
            {/* <Eyebrow text="Our Expertise" variant="services" /> */}

            <h2
              className="
                font-[var(--font-display)]
                text-[clamp(3rem,5.5vw,4.5rem)]
                font-[var(--weight-regular)]
                leading-[var(--leading-tight)]
                tracking-[var(--tracking-tight)]
                text-[var(--color-text-primary)]
              "
            >
              What We <span className="text-[var(--color-primary)]">Do</span>
            </h2>
          </div>

          <p
            className="
              max-w-md
              font-[var(--font-body)]
              text-sm leading-[var(--leading-relaxed)]
              text-[var(--color-text-secondary)]
              sm:text-base lg:mb-2
            "
          >
            From flagship commercial environments to turnkey contracting and
            in-house manufacturing, every discipline works in harmony under one
            roof.
          </p>
        </div>

        {/* CARDS GRID */}
        <div
          className="
            grid grid-cols-1 gap-8
            md:grid-cols-3 md:gap-6 lg:gap-7
          "
        >
          {disciplines.map((item) => (
            <article key={item.number} className="group flex flex-col">
              {/* IMAGE BANNER */}
              <div
                className="
                  relative aspect-[4/3] w-full
                  overflow-hidden rounded-[var(--radius-xl)]
                  bg-[var(--color-bg-tertiary)]
                "
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="
                    h-full w-full object-cover object-center
                    transition-transform duration-[var(--duration-reveal)]
                    ease-[var(--ease-luxury)]
                    group-hover:scale-[1.045]
                  "
                />

                {/* SUBTLE GRADIENT OVERLAY */}
                <div
                  className="
                    pointer-events-none absolute inset-0
                    bg-gradient-to-t from-black/45 via-black/10 to-transparent
                    opacity-70 transition-opacity duration-[var(--duration-normal)]
                    group-hover:opacity-50
                  "
                />

                {/* INDEX NUMBER */}
                <span
                  className="
                    absolute bottom-4 left-5
                    font-[var(--font-body)]
                    text-xs font-[var(--weight-medium)]
                    tracking-[var(--tracking-widest)]
                    text-[var(--color-text-inverse)]
                  "
                >
                  {item.number}
                </span>
              </div>

              {/* CARD CONTENT */}
              <div
                className="
                  flex flex-1 flex-col
                  border-b border-[var(--color-border)]
                  pb-6 pt-6
                "
              >
                <span
                  className="
                    font-[var(--font-body)]
                    text-[10px] font-[var(--weight-medium)]
                    uppercase tracking-[var(--tracking-widest)]
                    text-[var(--color-primary)]
                  "
                >
                  Discipline / {item.number}
                </span>

                <h3
                  className="
                    mt-3
                    font-[var(--font-display)]
                    text-2xl font-[var(--weight-regular)]
                    leading-tight
                    text-[var(--color-text-primary)]
                    transition-colors duration-300
                    group-hover:text-[var(--color-primary)]
                    md:text-3xl
                  "
                >
                  {item.title}
                </h3>

                {/* <p
                  className="
                    mt-3
                    font-[var(--font-body)]
                    text-sm leading-[var(--leading-relaxed)]
                    text-[var(--color-text-secondary)]
                  "
                >
                  {item.description}
                </p> */}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
