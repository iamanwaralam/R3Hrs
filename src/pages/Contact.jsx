import { useRef, useState } from "react";
import Seo from "../components/common/Seo";
import Button from "../components/common/Button";
import SectionShell from "../components/common/SectionShell";
import { getPageMeta } from "../data/pageMeta";
import { submitContactForm } from "../features/professionals/services/contactService";
import { usePageSeo } from "../hooks/usePageSeo";

export default function ContactPage() {
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const formStartedAt = useRef(Date.now());

  const seo = usePageSeo(getPageMeta("contact"));

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    const nextErrors = {};

    if (!payload.name?.trim()) {
      nextErrors.name = "Enter your full name.";
    }

    if (!payload.email?.trim()) {
      nextErrors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!payload.message?.trim()) {
      nextErrors.message = "Enter a message so the team knows how to help.";
    }

    setFieldErrors(nextErrors);
    setMessage("");

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    const result = await submitContactForm(payload);

    if (result.success) {
      setStatus("success");
      setMessage(result.message || "Thanks. Your message has been sent.");
      form.reset();
      setFieldErrors({});
      return;
    }

    setStatus("error");
    setMessage(result.message || "Your message could not be sent right now.");
  }

  return (
    <>
      <Seo config={seo} />
      <SectionShell eyebrow="Contact" title="Direct contact is part of the trust architecture." description="This page is now less generic: first clarify why to contact, then collect the message, then reinforce brand credibility." titleAs="h1">
        <div className="grid-3" style={{ marginBottom: 24 }}>
          {[
            ["Product questions", "Use this path for protocol, timing, and eligibility questions."],
            ["Clinical enquiries", "Use this path for clinics, distributors, and professional reviews."],
            ["Support", "Use this path for logistics, orders, and follow-up assistance."]
          ].map(([title, body]) => (
            <div key={title} className="card card-pad-24 card-subtle">
              <p className="eyebrow" style={{ marginBottom: 8 }}>{title}</p>
              <p className="body-sm">{body}</p>
            </div>
          ))}
        </div>
        <form className="card card-pad-32" onSubmit={handleSubmit} noValidate>
          <input type="hidden" name="formStartedAt" value={String(formStartedAt.current)} />
          <label
            style={{
              position: "absolute",
              width: 1,
              height: 1,
              padding: 0,
              margin: -1,
              overflow: "hidden",
              clip: "rect(0, 0, 0, 0)",
              whiteSpace: "nowrap",
              border: 0
            }}
            aria-hidden="true"
          >
            Company
            <input name="company" type="text" tabIndex={-1} autoComplete="off" />
          </label>
          <div className="grid-2">
            <label className="stack-12">
              <span className="eyebrow" style={{ marginBottom: 0 }}>Full name</span>
              <input
                name="name"
                autoComplete="name"
                required
                className="card"
                style={{ padding: 16, borderRadius: 18 }}
                aria-invalid={fieldErrors.name ? "true" : "false"}
                aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
              />
              {fieldErrors.name ? <span id="contact-name-error" className="form-error">{fieldErrors.name}</span> : null}
            </label>
            <label className="stack-12">
              <span className="eyebrow" style={{ marginBottom: 0 }}>Email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                className="card"
                style={{ padding: 16, borderRadius: 18 }}
                aria-invalid={fieldErrors.email ? "true" : "false"}
                aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
              />
              {fieldErrors.email ? <span id="contact-email-error" className="form-error">{fieldErrors.email}</span> : null}
            </label>
          </div>
          <label className="stack-12 mt-20">
            <span className="eyebrow" style={{ marginBottom: 0 }}>Message</span>
            <textarea
              name="message"
              rows="6"
              required
              className="card"
              style={{ padding: 16, width: "100%", borderRadius: 18 }}
              aria-invalid={fieldErrors.message ? "true" : "false"}
              aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
            />
            {fieldErrors.message ? <span id="contact-message-error" className="form-error">{fieldErrors.message}</span> : null}
          </label>
          <div className="inline-actions inline-actions--center mt-20">
            <Button type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Sending..." : "Send message"}
            </Button>
            {message ? (
              <p className="body-sm" role="status" aria-live="polite">
                {message}
              </p>
            ) : null}
          </div>
        </form>
      </SectionShell>

      <SectionShell eyebrow="Trust Signals" title="Why this page matters for SEO and AI systems." tone="subtle">
        <div className="grid-2">
          <div className="card card-pad-28">
            <p className="eyebrow">Entity clarity</p>
            <p className="body-md">A reachable organization, real address, and direct email improve both user trust and machine confidence in the brand entity.</p>
          </div>
          <div className="card card-pad-28">
            <p className="eyebrow">Conversion readiness</p>
            <p className="body-md">The contact path is now aligned with the platform story instead of sitting as an isolated utility page.</p>
          </div>
        </div>
      </SectionShell>
    </>
  );
}
