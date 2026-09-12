"use client";

import { Check, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { contactDetails } from "@/data/portfolio";
import { copyToClipboard } from "@/lib/copyToClipboard";

type ContactCtaButtonProps = {
  kind: "phone" | "email";
  label: string;
  compact?: boolean;
  dataTestId?: string;
};

export default function ContactCtaButton({ kind, label, compact = false, dataTestId }: ContactCtaButtonProps) {
  const [copied, setCopied] = useState(false);
  const { copy } = useLanguage();
  const detail = { value: contactDetails[kind], copiedLabel: kind === "phone" ? copy.nav.phoneCopied : copy.nav.emailCopied, ariaLabel: kind === "phone" ? copy.nav.phone : copy.nav.email };
  const Icon = kind === "phone" ? Phone : Mail;

  async function copyContact() {
    try {
      await copyToClipboard(detail.value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      className={`button button--ghost contact-cta${compact ? " contact-cta--compact" : ""}`}
      type="button"
      onClick={copyContact}
      aria-label={detail.ariaLabel}
      data-testid={dataTestId}
    >
      {copied ? <Check size={15} aria-hidden="true" /> : <Icon size={15} aria-hidden="true" />}
      <span>{copied ? detail.copiedLabel : label}</span>
    </button>
  );
}
