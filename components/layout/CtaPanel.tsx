"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

/** Closing call to action. Hidden on the contact page, which already has it. */
export function CtaPanel() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <section className="container-page py-20">
      <Reveal>
        <div className="slab iso-grid grid gap-10 overflow-hidden rounded-[2rem] bg-cobalt p-7 text-white sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <h2 className="text-[clamp(2.4rem,5.4vw,4.5rem)] font-extrabold leading-[0.98]">
            Have something that needs building?
          </h2>

          <div>
            <p className="max-w-md text-lg text-white/90">Tell me what you need and what it is for. I reply by email.</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-3 pl-5 text-ink">
              <a href={`mailto:${site.email}`} className="min-w-0 break-all font-semibold hover:underline">
                {site.email}
              </a>
              <CopyEmailButton email={site.email} />
            </div>
            <Button href="/contact#book" arrow className="mt-6">
              Start a project
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
