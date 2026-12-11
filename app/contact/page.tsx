import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project or book a call with ${site.name}.`,
};

export default function ContactPage() {
  const callLink = site.bookingUrl || `mailto:${site.email}?subject=${encodeURIComponent("Call request")}`;

  return (
    <>
      <PageHeader title="Contact" intro="Send a few lines about what you need, or ask for a call." />

      <div id="book" className="container-page grid scroll-mt-24 gap-10 py-16 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-8">
          <div className="slab bg-marigold p-7">
            <h2 className="text-3xl font-bold">Book a call</h2>
            <p className="mt-3 leading-relaxed">
              {site.bookingUrl
                ? "Pick a time that suits you on my calendar."
                : "Email me two or three times that suit you, with your time zone."}
            </p>
            <Button href={callLink} variant="dark" arrow className="mt-6">
              {site.bookingUrl ? "Choose a time" : "Ask for a call"}
            </Button>
          </div>

          <div className="slab bg-white p-7">
            <h2 className="text-3xl font-bold">Email</h2>
            <p className="mt-3 break-all text-lg font-semibold">{site.email}</p>
            <CopyEmailButton email={site.email} className="mt-5" />
          </div>
        </div>

        <ContactForm />
      </div>
    </>
  );
}
