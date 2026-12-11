import type { Metadata } from "next";
import { ContactCta } from "@/components/contact/ContactCta";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactHero } from "@/components/contact/ContactHero";
import { Faq } from "@/components/contact/Faq";
import { NextSteps } from "@/components/contact/NextSteps";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell Mohsin Raza about your website, web app, SEO or AI project. Send your details through the form: no account or login needed.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <section aria-label="Send a project enquiry" className="bg-panel py-section">
        <div className="wrap grid items-start gap-5 desk:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] desk:gap-6">
          <ContactForm />
          <NextSteps />
        </div>
      </section>

      <Faq />
      <ContactCta />
    </>
  );
}
