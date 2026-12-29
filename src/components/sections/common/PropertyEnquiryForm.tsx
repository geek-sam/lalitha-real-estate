import { useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { properties } from "../../../data/dataConfig";

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

interface PropertyEnquiryFormProps {
  idPrefix?: string;
}

const PropertyEnquiryForm = ({
  idPrefix = "interest",
}: PropertyEnquiryFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    property: properties[0]?.name ?? "",
    message: "",
    botcheck: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus(null);
    setStatusMessage("");

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      setStatusMessage(
        "The enquiry form is not configured yet. Please reach out via email directly.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Property Interest — ${formData.property || "General Enquiry"}`,
        from_name: "LSI Property Interest Form",
        ...formData,
      };

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setStatusMessage(
          "Thank you for your interest. Our team will be in touch shortly.",
        );
        setFormData({
          name: "",
          email: "",
          phone: "",
          property: properties[0]?.name ?? "",
          message: "",
          botcheck: "",
        });
      } else {
        throw new Error(result.message || "Unable to submit your enquiry.");
      }
    } catch (error) {
      setStatus("error");
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        rounded-[var(--radius-xl)]
        bg-[var(--color-bg-card)]/95
        p-7 shadow-[var(--shadow-lg)]
        backdrop-blur-sm
        sm:p-9 md:p-10
      "
    >
      <div className="mb-7 flex items-center justify-between border-b border-[var(--color-border)] pb-4">
        <p className="font-[var(--font-body)] text-xs font-[var(--weight-semibold)] uppercase tracking-[0.16em] text-[var(--color-text-primary)]">
          Property Enquiry
        </p>
        <span className="font-[var(--font-body)] text-xs text-[var(--color-text-muted)]">
          * Required
        </span>
      </div>

      <div className="grid grid-cols-1 gap-x-7 gap-y-6 sm:grid-cols-2">
        <div className="form-field">
          <label htmlFor={`${idPrefix}-name`}>Full name *</label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </div>

        <div className="form-field">
          <label htmlFor={`${idPrefix}-email`}>Email address *</label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </div>

        <div className="form-field">
          <label htmlFor={`${idPrefix}-phone`}>Phone number *</label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
          />
        </div>

        <div className="form-field">
          <label htmlFor={`${idPrefix}-property`}>Property</label>
          <select
            id={`${idPrefix}-property`}
            name="property"
            value={formData.property}
            onChange={handleChange}
          >
            {properties.map((property) => (
              <option key={property.id} value={property.name}>
                {property.name}
              </option>
            ))}
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>
      </div>

      <div className="form-field mt-6">
        <label htmlFor={`${idPrefix}-message`}>Message</label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          placeholder="Preferred viewing time or any questions..."
          className="!min-h-[84px]"
        />
      </div>

      {/* HONEYPOT */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-botcheck`}>Leave this field empty</label>
        <input
          id={`${idPrefix}-botcheck`}
          type="checkbox"
          name="botcheck"
          checked={Boolean(formData.botcheck)}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              botcheck: e.target.checked ? "true" : "",
            }))
          }
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* FEEDBACK */}
      {status && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-6 flex items-start gap-3 text-sm ${
            status === "success"
              ? "text-[var(--color-success)]"
              : "text-[var(--color-error)]"
          }`}
        >
          {status === "success" ? (
            <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
          ) : (
            <AlertCircle size={17} className="mt-0.5 shrink-0" />
          )}
          <p>{statusMessage}</p>
        </div>
      )}

      {/* SUBMIT */}
      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[210px] font-[var(--font-body)] text-[11px] leading-relaxed text-[var(--color-text-muted)]">
          Your details will only be used to respond to your enquiry.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="
            group inline-flex min-w-[190px] items-center
            justify-between gap-8
            bg-[var(--color-primary)]
            px-6 py-4
            font-[var(--font-body)]
            text-xs font-[var(--weight-medium)]
            uppercase tracking-[0.14em]
            text-[var(--color-text-inverse)]
            transition-colors duration-300
            hover:bg-[var(--color-primary-dark)]
            disabled:cursor-not-allowed disabled:opacity-60
          "
        >
          <span>{isSubmitting ? "Submitting..." : "Submit Interest"}</span>
          {!isSubmitting && (
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          )}
        </button>
      </div>
    </form>
  );
};

export default PropertyEnquiryForm;
