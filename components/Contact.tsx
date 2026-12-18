"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowRight,
  FiGithub,
  FiLinkedin,
  FiGlobe,
} from "react-icons/fi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Alert, CloseButton } from "@heroui/react";

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const Contact: React.FC = () => {
  const [status, setStatus] = React.useState<{
    type: "success" | "error" | "warning";
    message: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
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
      reset();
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
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center space-y-4 mb-12"
      >
        <div className="space-y-2">
          <h2 className="text-2xl md:text-4xl font-medium text-foreground">
            Contact
          </h2>
          <div className="w-16 h-1 bg-primary/40 mx-auto rounded-full" />
        </div>
      </motion.div>

      <AnimatePresence>
        {status && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 20 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-20 z-[110] w-full max-w-xs px-4"
          >
            <Alert
              color="secondary"
              className="shadow-lg bg-black/10 glass backdrop-blur-2xl"
            >
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title className="">
                  {status.message}
                </Alert.Title>
              </Alert.Content>
              <CloseButton
                aria-label="Close notification"
                onClick={() => setStatus(null)}
                className={"bg-red-900/10 glass text-foreground"}
              />
            </Alert>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-4xl w-full">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-3 glass p-6 md:p-7 rounded-3xl space-y-5"
        >
          <div className="space-y-2 mb-6">
            <h3 className="text-xl font-medium tracking-tight">Send Message</h3>
            <p className="text-muted-foreground font-light text-xs">
              I&apos;ll reply soon.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                  type="text"
                  autoComplete="name"
                  {...register("name")}
                  placeholder="Your name"
                  className="w-full bg-[var(--bg-input)] border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-foreground/40 text-sm"
                />
                {errors.name && (
                  <p className="text-xs text-red-500 ml-1">
                    {errors.name.message}
                  </p>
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
                  type="email"
                  autoComplete="email"
                  {...register("email")}
                  placeholder="your@example.com"
                  className="w-full bg-[var(--bg-input)] border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-foreground/40 text-sm"
                />
                {errors.email && (
                  <p className="text-xs text-red-500 ml-1">
                    {errors.email.message}
                  </p>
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
                {...register("message")}
                placeholder="Your message..."
                rows={7}
                className="w-full bg-[var(--bg-input)] border border-border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none placeholder:text-foreground/40 text-sm"
              />
              {errors.message && (
                <p className="text-xs text-red-500 ml-1">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-full text-[11px] font-medium transition-all shadow-lg shadow-primary/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer w-full md:w-auto justify-center"
            >
              <FiArrowRight
                size={13}
                className={isSubmitting ? "animate-pulse" : ""}
              />
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </motion.div>

        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-3xl space-y-6"
          >
            <h3 className="text-xl font-medium tracking-tight">
              Contact Information
            </h3>

            <div className="space-y-5">
              <div className="flex items-center gap-4 group">
                <div className="p-3 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 shadow-inner shrink-0 cursor-pointer">
                  <FiMail size={16} />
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
                  <FiPhone size={16} />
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
                  <FiMapPin size={16} />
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass p-8 rounded-3xl space-y-6"
          >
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
                <FiGithub size={16} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-rachman-7b61b3276/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-500 border border-border shadow-xl"
              >
                <FiLinkedin size={16} aria-hidden="true" />
              </a>
              <a
                href="https://rohman-profile.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Portfolio Website"
                className="p-3 bg-card hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-500 border border-border shadow-xl"
              >
                <FiGlobe size={16} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
