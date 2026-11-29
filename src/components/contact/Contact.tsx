import { ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/lib/projects";
import { Eyebrow } from "@/components/ui-bits/Eyebrow";

/**
 * 09 — Contact + statement.
 * Large statement + EMAIL ME mailto CTA with invert-fill hover.
 * No contact form initially (Section 9-12).
 */
export function Contact() {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="bg-void hairline-t"
    >
      <div className="px-6 py-24 text-center md:px-10 md:py-36">
        <div className="flex justify-center">
          <Eyebrow index="09" label="Contact" />
        </div>
        <h2 className="mx-auto mt-10 max-w-[14ch] font-display text-[clamp(44px,8vw,130px)] font-semibold uppercase leading-[0.95] text-white">
          Have a project in mind? Let’s build something.
        </h2>
        <a
          href={`mailto:${CONTACT.email}`}
          className="invert-fill mt-14 border border-hairline px-8 py-4 label-caps"
        >
          Email Me
          <ArrowUpRight
            size={14}
            strokeWidth={1.5}
            aria-hidden
            className="arrow-badge"
          />
        </a>
        <p className="label-caps mt-8 text-dim">{CONTACT.email}</p>
      </div>
    </section>
  );
}
