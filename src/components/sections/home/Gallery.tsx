import Eyebrow from "../../Eyebrow";

interface GalleryItem {
  number: string;
  label: string;
  image: string;
  alt: string;
}

const galleryItems: GalleryItem[] = [
  {
    number: "01",
    label: "Poolside Pavilion",
    image: "/images/project-12.png",
    alt: "Poolside pavilion and landscaped exterior of Lalitha Residence",
  },
  {
    number: "02",
    label: "Landscaped Courtyard",
    image: "/images/project-13.png",
    alt: "Private landscaped courtyard with stone walkway and seating",
  },
  {
    number: "03",
    label: "Private Garage Gallery",
    image: "/images/project-14.png",
    alt: "Illuminated private luxury garage gallery with stone accent walls",
  },
  {
    number: "04",
    label: "Formal Dining",
    image: "/images/project-16.png",
    alt: "Wood-paneled formal dining room with sculptural chandelier",
  },
  {
    number: "05",
    label: "Living Lounge",
    image: "/images/project-17.png",
    alt: "Grand living lounge featuring dark marble wall and neutral seating",
  },
  {
    number: "06",
    label: "Master Suite",
    image: "/images/project-18.png",
    alt: "Master bedroom suite with backlit stone feature wall and lounge",
  },
];

const Gallery = () => {
  return (
    <section
      id="gallery"
      className="
        bg-[var(--color-bg-primary)]
        py-[var(--section-space-md)]
        md:py-[var(--section-space-lg)]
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
            mb-12 flex flex-col justify-between gap-8
            md:mb-14 lg:flex-row lg:items-end
          "
        >
          <div className="max-w-2xl">
            <Eyebrow text="Gallery" variant="common" />

            <h2
              className="
                font-[var(--font-display)]
                text-[clamp(2.75rem,5vw,4.5rem)]
                font-[var(--weight-regular)]
                leading-[var(--leading-tight)]
                tracking-[var(--tracking-tight)]
                text-[var(--color-text-primary)]
              "
            >
              Inside the{" "}
              <span className="text-[var(--color-primary)]">residence.</span>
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
            A closer look at the architectural spaces, landscaped courtyards,
            and refined interiors that define the property.
          </p>
        </div>

        {/* 3x2 GALLERY GRID */}
        <div
          className="
            grid grid-cols-1 gap-6
            sm:grid-cols-2
            lg:grid-cols-3 lg:gap-7
          "
        >
          {galleryItems.map((item) => (
            <figure
              key={item.number}
              className="
                group relative m-0 aspect-[4/3]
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

              {/* BOTTOM GRADIENT OVERLAY */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute inset-0
                  bg-gradient-to-t from-black/70 via-black/15 to-transparent
                  opacity-85 transition-opacity duration-[var(--duration-normal)]
                  group-hover:opacity-95
                "
              />

              {/* LABEL */}
              <figcaption
                className="
                  absolute inset-x-0 bottom-0
                  flex items-end justify-between gap-4
                  p-5 md:p-6
                "
              >
                <span
                  className="
                    font-[var(--font-display)]
                    text-lg font-[var(--weight-medium)]
                    leading-tight
                    text-[var(--color-text-inverse)]
                    md:text-xl
                  "
                >
                  {item.label}
                </span>

                <span
                  className="
                    shrink-0 font-[var(--font-body)]
                    text-[11px] font-[var(--weight-medium)]
                    tracking-[var(--tracking-widest)]
                    text-[var(--color-accent-light)]
                  "
                >
                  {item.number}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
