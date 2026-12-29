import { useState } from "react";
import Eyebrow from "../../Eyebrow";

const faqs = [
  {
    question: "What types of properties do you develop and offer?",
    answer:
      "We focus on signature private residences, bespoke villas, and select commercial developments — each shaped with thoughtful architecture, enduring materials, and attention to proportion and natural light.",
  },
  {
    question: "How can I register interest or schedule a private viewing?",
    answer:
      "You can submit your details through the Register Interest form on our homepage or reach out via our contact page. Our advisory team will follow up directly to share availability and arrange a private walkthrough.",
  },
  {
    question: "Can I request floor plans, specifications, and pricing details?",
    answer:
      "Yes. Floor plans, material specifications, current availability, and pricing details are shared upon enquiry so our team can provide accurate information tailored to the residence you are considering.",
  },
  {
    question: "Are residences delivered fully finished and move-in ready?",
    answer:
      "Finish levels and handover inclusions vary by property and stage of development. Through our integrated contracting and in-house manufacturing capabilities, every residence is built to a cohesive standard — full specifications are provided during your consultation.",
  },
  {
    question: "Can interiors or finishes be customized before handover?",
    answer:
      "Depending on the construction stage, select finishes, joinery, and material palettes may be tailored to suit your preferences. Our team will walk you through available options before finalization.",
  },
  {
    question: "Do you handle both residential and commercial real estate?",
    answer:
      "Yes. Alongside private residences and luxury villas, we work across commercial spaces, turnkey contracting, and in-house manufacturing — bringing design, execution, and craftsmanship under one roof.",
  },
  {
    question: "How do I begin the enquiry or acquisition process?",
    answer:
      "Simply share your contact details and preferred property through our enquiry form. An advisor will connect with you to discuss your requirements, arrange a consultation or viewing, and guide you through the next steps.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="bg-[var(--color-bg-primary)] py-[var(--section-space-lg)]"
    >
      <div className="mx-auto max-w-[var(--container-width)] px-[var(--page-gutter)]">
        {/* EYEBROW */}
        <Eyebrow text="FAQ" variant="common" />
        {/* Section heading */}
        <div className="border-b border-[var(--color-border)] pb-7 md:pb-8">
          <h2 className="font-[var(--font-display)] text-[clamp(3rem,5.5vw,4.5rem)] leading-[1.05] tracking-[-0.04em] text-[var(--color-text-primary)]">
            Questions{" "}
            <span
              className="
                text-[var(--color-primary)]
              "
            >
              worth asking
            </span>
          </h2>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 gap-12 pt-10 lg:grid-cols-[0.9fr_1.6fr] lg:gap-20 lg:pt-12">
          {/* Contact card */}
          <div className="flex h-fit min-h-[350px] flex-col items-start rounded-[var(--radius-xl)] bg-[var(--color-bg-secondary)] p-7 md:p-9">
            <img
              src="/images/team/miryam-goel.png"
              alt="Property advisory consultant"
              className="mb-8 h-14 w-14 rounded-[var(--radius-md)] object-cover"
            />

            <h3 className="max-w-sm font-[var(--font-body)] text-xl font-medium leading-snug text-[var(--color-text-primary)] md:text-2xl">
              Can't find what you're looking for?
            </h3>

            <p className="mt-4 max-w-sm font-[var(--font-body)] text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              We're just a message away — real answers from real people, no
              bots, no waiting.
            </p>

            <a
              href="/contact"
              className="group mt-auto inline-flex items-center gap-5 border border-[var(--color-border-dark)] px-4 py-3 font-[var(--font-body)] text-sm text-[var(--color-text-primary)] transition-all duration-300 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-text-inverse)]"
            >
              Let's talk
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          </div>

          {/* FAQ accordion */}
          <div className="w-full">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;
              const answerId = `faq-answer-${index}`;

              return (
                <div
                  key={faq.question}
                  className="border-b border-[var(--color-border)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setActiveIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
                  >
                    <span className="font-[var(--font-body)] text-base font-medium leading-snug text-[var(--color-text-primary)] transition-colors duration-300 group-hover:text-[var(--color-primary)] md:text-lg">
                      {faq.question}
                    </span>

                    <span
                      className={`relative flex h-6 w-6 shrink-0 items-center justify-center text-[var(--color-text-primary)] transition-transform duration-500 ${
                        isOpen ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      <span className="absolute h-px w-4 bg-current" />
                      <span
                        className={`absolute h-4 w-px bg-current transition-transform duration-300 ${
                          isOpen ? "scale-y-0" : "scale-y-100"
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    id={answerId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-smooth)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-7 pr-10 font-[var(--font-body)] text-sm leading-[1.8] text-[var(--color-text-secondary)] md:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
