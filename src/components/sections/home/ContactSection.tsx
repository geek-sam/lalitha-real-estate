import Eyebrow from "../../Eyebrow";
import PropertyEnquiryForm from "../common/PropertyEnquiryForm";

const ContactSection = () => {
  return (
    <section
      id="register-interest"
      className="
        relative isolate overflow-hidden
        bg-[var(--color-bg-dark)]
        py-[var(--section-space-lg)]
      "
    >
      {/* BACKGROUND IMAGE */}
      <img
        src="/images/project-12.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="
          absolute inset-0 -z-20
          h-full w-full object-cover object-center
        "
      />

      {/* SUBTLE GRADIENT OVERLAYS */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[linear-gradient(95deg,rgba(0,13,30,0.9)_0%,rgba(0,21,47,0.74)_52%,rgba(0,13,30,0.6)_100%)]
        "
      />
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[linear-gradient(0deg,rgba(0,13,30,0.55)_0%,transparent_45%,rgba(0,13,30,0.35)_100%)]
        "
      />
      {/* Add a gradient that blend the brand color to the edge so the sharp edge of the image is not visible */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[linear-gradient(0deg,var(--color-bg-dark)_0%,rgba(0,13,30,0.65)_15%,transparent_100%)]
        "
      />

      {/* CONTENT */}
      <div
        className="
          mx-auto w-full max-w-[var(--container-width)]
          px-[var(--page-gutter)]
        "
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: CONTENT */}
          <div className="lg:col-span-6">
            <Eyebrow text="Register Interest" variant="hero" />

            <h2
              className="
                font-[var(--font-display)]
                text-[clamp(2.6rem,5vw,4.25rem)]
                font-[var(--weight-regular)]
                leading-[1.02]
                tracking-[var(--tracking-tight)]
                text-[var(--color-text-inverse)]
              "
            >
              Experience{" "}
              <span className="text-[var(--color-accent-light)]">
                this property
              </span>{" "}
              in person.
            </h2>

            <p
              className="
                mt-6 max-w-lg
                font-[var(--font-body)]
                text-sm leading-[var(--leading-relaxed)]
                text-[var(--color-champagne)]
                sm:text-base
              "
            >
              Submit your details to request floor plans, availability, or a
              private viewing. Our advisory team will respond personally to
              guide you through every detail.
            </p>

            {/* DIRECT CONTACT DETAILS */}
            <div
              className="
                mt-10 grid max-w-md grid-cols-1 gap-6
                border-t border-[var(--color-text-inverse)]/20
                pt-7 sm:grid-cols-2
              "
            >
              <div>
                <p
                  className="
                    font-[var(--font-body)]
                    text-[10px] font-[var(--weight-medium)]
                    uppercase tracking-[var(--tracking-widest)]
                    text-[var(--color-accent-light)]
                  "
                >
                  Location
                </p>
                <p
                  className="
                    mt-2 font-[var(--font-body)]
                    text-sm text-[var(--color-text-inverse)]
                  "
                >
                  Dubai, UAE
                </p>
              </div>

              <div>
                <p
                  className="
                    font-[var(--font-body)]
                    text-[10px] font-[var(--weight-medium)]
                    uppercase tracking-[var(--tracking-widest)]
                    text-[var(--color-accent-light)]
                  "
                >
                  Direct Email
                </p>
                <a
                  href="mailto:info@lalithabuilders.com"
                  className="
                    mt-2 inline-block font-[var(--font-body)]
                    text-sm text-[var(--color-text-inverse)]
                    transition-colors duration-300
                    hover:text-[var(--color-accent-light)]
                  "
                >
                  info@lalithabuilders.com
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: FORM */}
          <div className="lg:col-span-6 lg:pl-6">
            <PropertyEnquiryForm idPrefix="interest" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
