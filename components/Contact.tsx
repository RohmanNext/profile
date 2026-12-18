"use client";

import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Github,
  Linkedin,
  Globe,
} from "lucide-react";
import StatusAlert from "./StatusAlert";

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateContact = (values: {
  name: string;
  email: string;
  message: string;
}): ContactErrors => {
  const nextErrors: ContactErrors = {};
  if (values.name.trim().length < 2) {
    nextErrors.name = "Name is required";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    nextErrors.email = "Invalid email address";
  }
  if (values.message.trim().length < 10) {
    nextErrors.message = "Message must be at least 10 characters";
  }
  return nextErrors;
};

const Contact: React.FC = () => {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [errors, setErrors] = React.useState<ContactErrors>({});
  const [status, setStatus] = React.useState<{
    type: "success" | "error" | "warning";
    message: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateContact({ name, email, message });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (result?.error === "Owner email missing") {
          setStatus({ type: "error", message: "Error, owner email missing" });
        } else {
          setStatus({
            type: "error",
            message: result?.error || "Failed to send message",
          });
        }
        return;
      }

      setStatus({ type: "success", message: "Success, message sent" });
      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
    } catch {
      setStatus({
        type: "error",
        message: "Failed to send message",
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section className="section-padding min-h-screen flex flex-col items-center justify-center relative">
      <div className="text-center space-y-4 mb-12">
        <div className="space-y-2">
          <h2 className="text-2xl md:text-4xl font-medium text-foreground">
            Contact
          </h2>
          <div className="w-16 h-1 bg-primary/40 mx-auto rounded-full" />
        </div>
      </div>

      {status && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[110] w-full max-w-xs px-4">
          <StatusAlert
            message={status.message}
            onClose={() => setStatus(null)}
            className="bg-black/10 backdrop-blur-2xl"
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-4xl w-full">
        {/* Contact Form */}
        <div className="lg:col-span-3 glass p-6 md:p-7 rounded-3xl space-y-5">
          <div className="space-y-2 mb-6">
            <h3 className="text-xl font-medium tracking-tight">Send Message</h3>
            <p className="text-muted-foreground font-light text-xs">
              I&apos;ll reply soon.
            </p>
          </div>

          <form onSubmit={onSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-[9px] font-medium uppercase tracking-[0.2em] text-foreground/80 ml-1 mb-1"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    const nextValue = e.target.value;
                    setName(nextValue);
                    if (errors.name && nextValue.trim().length >= 2) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  placeholder="Your name"
                  className="w-full bg-[var(--bg-input)] border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-foreground/40 text-sm"
                />
                {errors.name && (
                  <p className="text-xs text-red-500 ml-1">{errors.name}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-email"
                  className="block text-[9px] font-medium uppercase tracking-[0.2em] text-foreground/80 ml-1 mb-1"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    const nextValue = e.target.value;
                    setEmail(nextValue);
                    if (errors.email && EMAIL_PATTERN.test(nextValue.trim())) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="your@example.com"
                  className="w-full bg-[var(--bg-input)] border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-foreground/40 text-sm"
                />
                {errors.email && (
                  <p className="text-xs text-red-500 ml-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-[9px] font-medium uppercase tracking-[0.2em] text-foreground/80 ml-1 mb-1"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={message}
                onChange={(e) => {
                  const nextValue = e.target.value;
                  setMessage(nextValue);
                  if (errors.message && nextValue.trim().length >= 10) {
                    setErrors((prev) => ({ ...prev, message: undefined }));
                  }
                }}
                placeholder="Your message..."
                rows={7}
                className="w-full bg-[var(--bg-input)] border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none placeholder:text-foreground/40 text-sm"
              />
              {errors.message && (
                <p className="text-xs text-red-500 ml-1">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-full text-[11px] font-medium transition-all shadow-lg shadow-primary/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer w-full md:w-auto justify-center"
            >
              <ArrowRight
                size={13}
                aria-hidden="true"
                className={isSubmitting ? "animate-pulse" : ""}
              />
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-medium tracking-tight">
              Contact Information
            </h3>

            <div className="space-y-5">
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-inner shrink-0 cursor-pointer">
                  <Mail size={16} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-medium uppercase tracking-widest text-muted-foreground mb-0.5">
                    Email
                  </p>
                  <p className="font-medium text-sm break-all">
                    blurkraken9999@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-inner shrink-0 cursor-pointer">
                  <Phone size={16} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-medium uppercase tracking-widest text-muted-foreground mb-0.5">
                    Phone
                  </p>
                  <p className="font-medium text-sm break-words">
                    085646831030
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-inner shrink-0 cursor-pointer">
                  <MapPin size={16} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-medium uppercase tracking-widest text-muted-foreground mb-0.5">
                    Location
                  </p>
                  <p className="font-medium text-sm break-words">
                    Kaltim, Samarinda Kota
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-medium tracking-tight">
              Connect With Me
            </h3>

            <div className="flex gap-3">
              <a
                href="https://github.com/RohmanNext"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-500 border border-border shadow-xl"
              >
                <Github size={16} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-rachman-7b61b3276/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-500 border border-border shadow-xl"
              >
                <Linkedin size={16} aria-hidden="true" />
              </a>
              <a
                href="https://rohman-profile.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Portfolio Website"
                className="p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-500 border border-border shadow-xl"
              >
                <Globe size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
