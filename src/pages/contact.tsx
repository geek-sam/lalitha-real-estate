// import Eyebrow from "../components/Eyebrow";
import PropertyEnquiryForm from "../components/sections/common/PropertyEnquiryForm";

const Contact = () => {
  return (
    <main className="bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
      {/* HERO */}
      <section className="pt-36 md:pt-44 ">
        <div className="max-w-[var(--container-width)] mx-auto px-[var(--page-gutter)]">
          <div className="max-w-4xl">
            {/* <Eyebrow text="Contact Lalitha Developers" variant="work" /> */}

            <h1 className="font-[var(--font-display)] text-4xl md:text-5xl lg:text-6xl leading-[0.98] tracking-tight mt-7">
              Every exceptional residence begins with a conversation.
            </h1>

            <p className="text-sm md:text-base leading-[1.9] text-[var(--color-text-secondary)] max-w-lg mt-8">
              Whether you are enquiring about a private residence, scheduling a
              viewing, or exploring a commercial development, our advisory team
              is here to assist.
            </p>
          </div>

          <div className="mt-16 md:mt-20 aspect-[16/8] md:aspect-[16/6] overflow-hidden rounded-[var(--radius-xl)]">
            <img
              src="/images/project-11.png"
              alt="Grand exterior facade of a luxury residence by Lalitha Developers"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="py-24 md:py-32">
        <div className="max-w-[var(--container-width)] mx-auto px-[var(--page-gutter)] grid lg:grid-cols-12 gap-14 lg:gap-20">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Register interest
            </p>

            <h2 className="font-[var(--font-display)] text-4xl md:text-5xl leading-tight mt-5">
              Speak with our advisory team.
            </h2>

            <p className="text-sm leading-[1.9] text-[var(--color-text-secondary)] mt-6 max-w-sm">
              Share the property you are interested in along with any questions
              or preferred viewing times. Our team will respond personally with
              availability, floor plans, and next steps.
            </p>

            <div className="mt-12 pt-8 border-t border-[var(--color-border)]">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                Private consultations
              </p>

              <p className="font-[var(--font-display)] text-2xl mt-4">
                Tailored guidance from enquiry to handover.
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="lg:col-span-7 lg:col-start-6">
            <PropertyEnquiryForm idPrefix="contact" />
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="bg-[var(--color-bg-secondary)] py-20 md:py-24 ">
        <div className="max-w-[var(--container-width)] mx-auto px-[var(--page-gutter)]">
          <div className="mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-primary)]">
              Get in touch
            </p>
            <h2 className="font-[var(--font-display)] text-4xl md:text-5xl mt-5">
              We would be pleased to assist you.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10 border-t border-[var(--color-border)] pt-9">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                Visit us
              </p>
              <p className="font-[var(--font-display)] text-2xl mt-4">
                Our Office
              </p>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] mt-3">
                Jubilee Hills, Hyderabad,
                <br />
                Telangana, India
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                Email
              </p>
              <p className="font-[var(--font-display)] text-2xl mt-4">
                Write to us
              </p>
              <a
                href="mailto:info@lalithadevelopers.com"
                className="mt-3 inline-block text-sm text-[var(--color-text-secondary)] transition-colors duration-300 hover:text-[var(--color-primary)]"
              >
                info@lalithadevelopers.com
              </a>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                Consultations
              </p>
              <p className="font-[var(--font-display)] text-2xl mt-4">
                Book a viewing
              </p>
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)] mt-3">
                Request a private callback or site visit through the enquiry
                form above.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
