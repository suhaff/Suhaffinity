import { useState } from "react";
import emailjs from "@emailjs/browser";
import { validateForm } from "../utils/validateForm";

export default function CustomDemandModal({
  open,
  onClose,
  description,
  budget,
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    if (!validateForm(e.currentTarget)) return;

    setLoading(true);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: name.trim(),
          email,
          // Same address under the old name, in case the EmailJS template
          // still uses {{contact}}. Remove once the template uses {{email}}.
          contact: email,
          description: description.trim(),
          budget,
          service: "Custom Demand",
        },
        PUBLIC_KEY
      );

      alert("We will contact you shortly regarding your request.");

      setName("");
      setEmail("");
      onClose();
    } catch (err) {
      console.error("EmailJS error:", err);
      alert("Failed to send request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card amber-glow">
        <h2 className="modal-title">Custom Demand</h2>

        <form onSubmit={handleSubmit} className="modal-form" noValidate>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            data-error="Please enter your name."
            required
          />

          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            data-error="Please enter a valid email address."
            required
          />

          {/* ✅ Read-only confirmation */}
          <div className="readonly-block">
            <label>Project Description</label>
            <p>{description}</p>
          </div>

          <div className="readonly-block">
            <label>Expected Budget</label>
            <p>{budget}</p>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-back"
              onClick={onClose}
              disabled={loading}
            >
              ← Back
            </button>

            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
