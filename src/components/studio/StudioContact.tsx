"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { toast } from "sonner";
import { Calendar, Check, Copy, Mail, Send, MessageSquare, ExternalLink } from "lucide-react";
import { studioData } from "@/data/studio";
import { studioTranslations } from "@/data/translations";
import { useLocale } from "@/lib/i18n/LocaleContext";

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  brief?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function StudioContact() {
  const { locale } = useLocale();
  const t = studioTranslations[locale].contact;
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(t.serviceOptions[0]);
  const [brief, setBrief] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = t.errors.name;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = t.errors.email;
    }
    if (!service.trim()) {
      nextErrors.service = t.errors.service;
    }
    if (brief.trim().length < 15) {
      nextErrors.brief = t.errors.brief;
    }
    return nextErrors;
  };

  const submitWithChannel = (channel: "gmail" | "mailto") => {
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error(t.errors.toastTitle, {
        description: t.errors.toastDesc,
      });
      return;
    }

    const subject = `[PromptToProd] ${service} — ${name.trim()}`;
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\nService: ${service}\n\nProject Brief:\n${brief.trim()}`;

    toast.success(t.successToast, {
      description: `${t.successDesc} ${studioData.brand.email}.`,
      duration: 4500,
    });

    if (typeof window !== "undefined") {
      if (channel === "gmail") {
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
          studioData.brand.email
        )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(gmailUrl, "_blank", "noopener,noreferrer");
      } else {
        const mailtoUrl = `mailto:${studioData.brand.email}?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;
        window.location.href = mailtoUrl;
      }
    }

    setName("");
    setEmail("");
    setService(t.serviceOptions[0]);
    setBrief("");
    setErrors({});
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitWithChannel("gmail");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(studioData.brand.email);
      setCopied(true);
      toast.success(t.copySuccess, {
        description: studioData.brand.email,
        duration: 3000,
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error(t.copyError);
    }
  };

  const handleCalClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (studioData.brand.calLink.startsWith("[")) {
      e.preventDefault();
      toast.info("Cal.com booking link placeholder", {
        description: `Replace ${studioData.brand.calLink} in src/data/studio.ts with your live Cal.com URL.`,
        duration: 4000,
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto border-t border-border/50 scroll-mt-24"
    >
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        className="p-6 sm:p-10 md:p-12 rounded-3xl bg-surface border border-border"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left column: Pitch & direct actions */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background border border-border text-xs font-mono text-muted mb-5">
                <MessageSquare className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                <span>{t.eyebrow}</span>
              </div>

              <h2
                id="contact-heading"
                className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4"
              >
                {t.heading}
              </h2>

              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {t.subtitle}
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {/* Secondary 15-min call CTA */}
              <a
                href={studioData.brand.calLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCalClick}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-background hover:bg-surface-hover border border-border hover:border-border-hover text-sm font-medium text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Calendar className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>{t.bookCall}</span>
              </a>

              {/* Copy email button */}
              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-background border border-border">
                <div className="flex items-center gap-2 px-2 text-xs sm:text-sm font-mono text-muted truncate">
                  <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span className="truncate select-all">{studioData.brand.email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy studio contact email to clipboard"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-hover border border-border text-xs font-medium text-foreground transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      <span className="text-accent">{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.copy}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right column: 4-field form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="studio-name" className="text-xs font-mono text-foreground">
                  {t.nameLabel}
                </label>
                <input
                  id="studio-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder={t.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "studio-name-error" : undefined}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
                {errors.name && (
                  <p id="studio-name-error" className="text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="studio-email" className="text-xs font-mono text-foreground">
                  {t.emailLabel}
                </label>
                <input
                  id="studio-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder={t.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "studio-email-error" : undefined}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                />
                {errors.email && (
                  <p id="studio-email-error" className="text-xs text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Service selector */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="studio-service" className="text-xs font-mono text-foreground">
                {t.serviceLabel}
              </label>
              <select
                id="studio-service"
                name="service"
                value={service}
                onChange={(e) => {
                  setService(e.target.value);
                  if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                }}
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "studio-service-error" : undefined}
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {t.serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.service && (
                <p id="studio-service-error" className="text-xs text-red-400">
                  {errors.service}
                </p>
              )}
            </div>

            {/* Project brief */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="studio-brief" className="text-xs font-mono text-foreground">
                {t.briefLabel}
              </label>
              <textarea
                id="studio-brief"
                name="brief"
                rows={4}
                required
                value={brief}
                onChange={(e) => {
                  setBrief(e.target.value);
                  if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                }}
                placeholder={t.briefPlaceholder}
                aria-invalid={Boolean(errors.brief)}
                aria-describedby={errors.brief ? "studio-brief-error" : undefined}
                className="w-full px-4 py-3 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-muted-dark resize-y focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              />
              {errors.brief && (
                <p id="studio-brief-error" className="text-xs text-red-400">
                  {errors.brief}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent text-background text-sm font-semibold hover:bg-accent/90 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>{t.submitBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => submitWithChannel("mailto")}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-background hover:bg-surface-hover border border-border hover:border-border-hover text-foreground text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Send className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>{t.submitMailAppBtn}</span>
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
