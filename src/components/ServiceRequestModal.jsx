import emailjs from "@emailjs/browser";
import { useState } from "react";
import { validateForm } from "../utils/validateForm";

export default function ServiceRequestModal({ open, service, onClose }) {
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const sendEmail = async (e) => {
    e.preventDefault();
    if (!validateForm(e.currentTarget)) return;

    setLoading(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          service,
          name: e.target.elements.name.value.trim(),
          email: e.target.email.value,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      alert("Email sent! You’ll hear from us shortly.");
      onClose();
    } catch (error) {
      console.error(error);
      alert("Failed to send email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <form className="service-modal" onSubmit={sendEmail} noValidate>
        <h2 className="service-modal-title">{service}</h2>

        <div className="service-modal-fields">
          <input
            name="name"
            placeholder="Your name"
            data-error="Please enter your name."
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Your email"
            data-error="Please enter a valid email address."
            required
          />
        </div>

        <div className="service-modal-actions">
          <button
            type="button"
            className="modal-back"
            onClick={onClose}
          >
            ← Back
          </button>

          <button type="submit" className="modal-submit" disabled={loading}>
            {loading ? "Sending..." : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}
